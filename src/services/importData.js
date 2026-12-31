import { runInTransaction, withTransaction, genId, todayStr, query } from '../database'
import { TIMED_EXERCISE_IDS, SEED_WORKOUT_PLAN, SEED_ID_SET, SEED_EXERCISES, getDayTypeForDate, getCycleIndex, SCHEDULE_CYCLE, isValidScheduleCycle } from '../database/seed'

const DAY_TYPES = ['push', 'pull', 'legs', 'shoulder']

// 预置计划的 exerciseId -> restSeconds（导入 workout_day_exercises 补 rest_seconds 用）
const REST_BY_EXERCISE = {}
for (const day of SEED_WORKOUT_PLAN) {
  for (const ex of day.exercises) REST_BY_EXERCISE[ex.exerciseId] = ex.restSeconds
}

/**
 * 导入训练数据（覆盖式恢复快照）
 * 解析导出 JSON，清空训练数据表与自定义动作表后按结构逐项写回。
 * 清空 + 写回在同一事务内：任一步失败整体回滚，不会留下"旧数据已删、新数据半写"的损坏状态。
 * 保留 app_meta 里的计划偏移/漏练起始日、AI 会话等与训练数据无关的键。
 * @param {string} jsonText 导出文件内容
 * @returns {Promise<{plan:number, training:number, body:number, aerobic:number, defaults:number, custom:number, cycleChanged:number}>}
 */
export async function importAllData(jsonText) {
  let data
  try {
    data = JSON.parse(jsonText)
  } catch (e) {
    throw new Error('文件不是有效的 JSON，请选择导出的 .json 文件')
  }
  if (!data || typeof data !== 'object') throw new Error('文件内容无法识别')

  const hasAny = [data.userProfile, data.workoutPlan, data.trainingSessions, data.bodyRecords, data.aerobicLogs, data.exerciseDefaults]
    .some(v => v != null)
  if (!hasAny) throw new Error('文件中没有可导入的训练数据')

  // 导出计划里的动作 → 日型映射，用于推断训练记录的 day_type
  // 每个日型都要有桶：inferDayType 按 DAY_TYPES 遍历直读 planIdsByDay[dt]，
  // 缺桶会 TypeError；肩日计划行也靠这里参与日型推断
  const planIdsByDay = { push: new Set(), pull: new Set(), legs: new Set(), shoulder: new Set() }
  for (const day of data.workoutPlan || []) {
    if (!planIdsByDay[day.dayType]) continue
    for (const ex of day.exercises || []) {
      if (ex?.exerciseId) planIdsByDay[day.dayType].add(ex.exerciseId)
    }
  }

  // 自定义动作（v1.3.0 起导出格式带此段，旧文件没有 → 按"无自定义动作"兼容，即恢复后自定义动作库为空）。
  // 逐行校验：id 缺失 / 与内置冲突 / 文件内重复 → 跳过（伪造内置 id 会顶替动作库数据）。
  const fileCustom = Array.isArray(data.customExercises) ? data.customExercises : []
  const acceptedCustom = []
  const seenIds = new Set()
  for (const e of fileCustom) {
    if (!e?.id || !e?.name || SEED_ID_SET.has(e.id) || seenIds.has(e.id)) continue
    seenIds.add(e.id)
    acceptedCustom.push(e)
  }

  // 计时判定用「全局集合 ∪ 文件内计时动作」的本地并集：
  // 不能在事务里动全局 TIMED_EXERCISE_IDS（回滚会让集合残留已删动作的幽灵 id），
  // 全局同步交给导入成功后 SettingsView 调 loadCustomExercises（内含 syncTimedExerciseIds）。
  const timedIds = new Set(TIMED_EXERCISE_IDS)
  for (const e of acceptedCustom) {
    if (e.special === 'seconds') timedIds.add(e.id)
    else if (Math.round(Number(e.recommendedSeconds) || 0) > 0) timedIds.add(e.id)
  }

  // 训练周期：文件非法/缺失 → 视为"无周期信息"，导入后保留本机周期与顺延（旧导出文件兼容）。
  // 文件周期与本机不同 → 事务内写入新周期并清空顺延时间线与撤销栈（与改周期重置的语义一致，
  // 否则旧 change point 建立在旧周期相位上，会产生"时间旅行"错乱）。
  const fileCycle = isValidScheduleCycle(data.scheduleCycle) ? [...data.scheduleCycle] : null
  let currentCycle = SCHEDULE_CYCLE
  try {
    const rows = await query("SELECT value FROM app_meta WHERE key = 'schedule_cycle'")
    if (rows.length) {
      const parsed = JSON.parse(rows[0].value)
      if (isValidScheduleCycle(parsed)) currentCycle = parsed
    }
  } catch (e) { /* 读不到按默认周期 */ }
  const cycleChanged = !!fileCycle && JSON.stringify(fileCycle) !== JSON.stringify(currentCycle)
  const dayCycle = fileCycle || currentCycle

  const counts = { plan: 0, training: 0, body: 0, aerobic: 0, defaults: 0, custom: 0, cycleChanged: 0 }

  // 覆盖式恢复：清空旧训练数据 + 写回新数据必须在同一事务里。
  // 若不用事务，中途失败（字段非法/磁盘满）会停在"旧数据已删、新数据只写了一半"的损坏状态。
  // 注意：事务体内一律用 runInTransaction（run 自带事务，嵌套会把外层一起回滚）。
  await withTransaction(async () => {
    await runInTransaction('DELETE FROM workout_day_exercises')
    await runInTransaction('DELETE FROM training_logs')
    await runInTransaction('DELETE FROM body_records')
    await runInTransaction('DELETE FROM aerobic_logs')
    await runInTransaction('DELETE FROM exercise_defaults')
    await runInTransaction('DELETE FROM exercises')

    // 1. 个人资料（体重不入库，以 body_records 最新记录为准）
    if (data.userProfile) {
      const p = data.userProfile
      const kv = [
        ['profile_height_cm', String(Math.round(Number(p.heightCm)) || 172)],
        ['profile_age', String(Math.round(Number(p.age)) || 28)],
        ['profile_gender', p.gender === 'female' ? 'female' : 'male'],
        ['profile_goal', p.goal || '综合增肌减脂'],
        ['profile_priority', p.priority || '肩>胸>背>腹']
      ]
      for (const [k, v] of kv) {
        await runInTransaction(
          'INSERT INTO app_meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
          [k, v]
        )
      }
    }

    // 1.4 训练周期（app_meta 键，与顺序无关）：仅当文件带合法周期且与本机不同时写入，
    // 顺带清空顺延时间线与撤销栈。三键同一事务：防止"周期已换、时间线还挂在旧相位"的中间态。
    if (cycleChanged) {
      await runInTransaction(
        'INSERT INTO app_meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
        ['schedule_cycle', JSON.stringify(fileCycle)]
      )
      await runInTransaction(
        'INSERT INTO app_meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
        ['schedule_changes', '[]']
      )
      await runInTransaction(
        'INSERT INTO app_meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
        ['schedule_changes_undo', '[]']
      )
      counts.cycleChanged = 1
    }
    // 排期纪元无条件作废：era 的冻结分界绑定的是「本机旧历史」，全量恢复换了历史就必须扔，
    // 否则旧 frozenUntil/effectiveFrom 套在新日志上会解析出错乱日型。
    // 与 baseline/changes 本就不导出同一哲学：全量恢复后按文件周期全局生效（不保生效分界）
    await runInTransaction("DELETE FROM app_meta WHERE key = 'schedule_era'", [])

    // 1.5 自定义动作 → exercises（必须先于计划写回：loadPlan 靠 allExercises join，缺动作会丢槽位）
    for (const e of acceptedCustom) {
      const seconds = Math.round(Number(e.recommendedSeconds) || 0)
      const special = seconds > 0 ? 'seconds' : null
      let weight = null
      if (!special && e.recommendedWeightKg != null && e.recommendedWeightKg !== '') {
        const n = Number(e.recommendedWeightKg)
        if (Number.isFinite(n) && n >= 0) weight = n
      }
      await runInTransaction(
        `INSERT INTO exercises (id, name, category, is_machine, target_muscle, instructions, video_url, image_asset_path, common_mistakes, tips, recommended_weight_kg, recommended_seconds, special)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [e.id, String(e.name), String(e.category || 'chest-mid'), e.isMachine ? 1 : 0,
         e.targetMuscle || '', e.instructions || '', e.videoUrl || '', e.imageAssetPath || '',
         e.commonMistakes || '', e.tips || '', weight, special ? seconds : null, special]
      )
      counts.custom++
    }

    // 2. 训练计划 → workout_day_exercises（sort_order 按数组顺序）
    for (const day of data.workoutPlan || []) {
      if (!DAY_TYPES.includes(day.dayType)) continue
      const exercises = day.exercises || []
      for (let i = 0; i < exercises.length; i++) {
        const ex = exercises[i]
        if (!ex?.exerciseId) continue
        await runInTransaction(
          `INSERT INTO workout_day_exercises (id, day_type, exercise_id, target_sets, target_reps_min, target_reps_max, rest_seconds, sort_order)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [genId(), day.dayType, ex.exerciseId, ex.targetSets ?? 4, ex.targetRepsMin ?? 10, ex.targetRepsMax ?? 12, REST_BY_EXERCISE[ex.exerciseId] ?? 90, i]
        )
        counts.plan++
      }
    }

    // 3. 训练记录 → training_logs（day_type 推断：优先导出字段 > 计划动作匹配 > 锚点推算）
    const heightCm = Math.round(Number(data.userProfile?.heightCm)) || 172
    for (const session of data.trainingSessions || []) {
      const date = session?.date
      if (!date) continue
      const exerciseIds = (session.exercises || []).map(e => e.exerciseId)
      const dayType = inferDayType(session, exerciseIds, date, planIdsByDay, dayCycle)
      for (const ex of session.exercises || []) {
        const isTimed = timedIds.has(ex.exerciseId)
        for (const s of ex.sets || []) {
          const reps = isTimed ? (s.seconds ?? 0) : (s.reps ?? 0)
          const weight = isTimed ? 0 : (s.weightKg ?? 0)
          await runInTransaction(
            `INSERT INTO training_logs (id, date, day_type, exercise_id, exercise_name, set_number, weight_kg, reps, done)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [genId(), date, dayType, ex.exerciseId, ex.exerciseName || ex.exerciseId, s.setNum ?? 1, weight, reps, s.done ? 1 : 0]
          )
          counts.training++
        }
      }
    }

    // 4. 身体记录 → body_records（bmi 缺失时按身高重算）
    for (const r of data.bodyRecords || []) {
      if (!r?.date) continue
      const weight = Number(r.weightKg)
      if (!Number.isFinite(weight)) continue
      let bmi = Number(r.bmi)
      if (!Number.isFinite(bmi) || bmi <= 0) {
        const h = heightCm / 100
        bmi = Math.round((weight / (h * h)) * 10) / 10
      }
      await runInTransaction(
        'INSERT INTO body_records (id, date, weight_kg, bmi, body_fat, notes) VALUES (?, ?, ?, ?, ?, ?)',
        [genId(), r.date, weight, bmi, r.bodyFat ?? null, r.notes || '']
      )
      counts.body++
    }

    // 5. 有氧记录 → aerobic_logs
    for (const l of data.aerobicLogs || []) {
      if (!l?.date) continue
      const type = ['swim', 'stair', 'treadmill', 'bike'].includes(l.type) ? l.type : 'swim'
      await runInTransaction(
        'INSERT INTO aerobic_logs (id, type, date, distance_m, floors, distance_km, duration_min, after_strength, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [genId(), type, l.date, l.distanceM ?? 0, l.floors ?? 0, l.distanceKm ?? 0, l.durationMin ?? 0, l.afterStrength ? 1 : 0, l.notes || '']
      )
      counts.aerobic++
    }

    // 6. 动作默认值 → exercise_defaults（UPSERT）
    for (const d of data.exerciseDefaults || []) {
      if (!d?.exerciseId) continue
      await runInTransaction(
        `INSERT INTO exercise_defaults (exercise_id, weight_kg, reps, seconds, target_sets, updated_at)
         VALUES (?, ?, ?, ?, ?, ?)
         ON CONFLICT(exercise_id) DO UPDATE SET
           weight_kg = excluded.weight_kg,
           reps = excluded.reps,
           seconds = excluded.seconds,
           target_sets = excluded.target_sets,
           updated_at = excluded.updated_at`,
        [d.exerciseId, d.weightKg ?? null, d.reps ?? null, d.seconds ?? null, d.targetSets ?? null, todayStr()]
      )
      counts.defaults++
    }
  })

  return counts
}

/**
 * 推断某次训练记录的 day_type：
 * 1. 导出文件自带 dayType 直接用；
 * 2. 用该次动作命中导出计划的哪个日型最多；
 * 3. 兜底按周期锚点（偏移 1）推算——用导入目标周期而非本机当前周期，
 *    否则恢复到新周期的设备上会把历史记录推成错的日型。
 */
function inferDayType(session, exerciseIds, date, planIdsByDay, cycle) {
  if (session.dayType && DAY_TYPES.includes(session.dayType)) return session.dayType

  let best = null
  let bestScore = 0
  for (const dt of DAY_TYPES) {
    let score = 0
    for (const id of exerciseIds) if (planIdsByDay[dt].has(id)) score++
    if (score > bestScore) { bestScore = score; best = dt }
  }
  if (best && bestScore > 0) return best

  return getDayTypeForDate(date, 1, cycle)
}

// 计划导入的数值兜底：非正整数/缺失一律用默认值（外部手编文件常见 null、0、字符串数字）
function planNum(v, d) {
  const n = Math.round(Number(v))
  return Number.isFinite(n) && n >= 1 ? n : d
}

/**
 * 解析计划导入文件（v1.9.0）——只校验不写库，供设置页在 confirm 里展示
 * 「导入多少动作 / 周期是否重置 / 保存后今天变什么」再让用户拍板。
 * 接受两种文件：计划专用导出（type='wop-plan'）与完整数据导出（带 workoutPlan 即可）。
 * @returns {Promise<{fileCycle: string[]|null, cycleChanged: boolean, slots: Array, skipped: number}>}
 *   slots: [{dayType, exerciseId, targetSets, targetRepsMin, targetRepsMax, restSeconds}]
 *   skipped: 按 id 和名字都匹配不上本机动作库而丢弃的槽数（外部改写常出现）
 */
export async function parsePlanImport(jsonText) {
  let data
  try {
    data = JSON.parse(jsonText)
  } catch (e) {
    throw new Error('文件不是有效的 JSON，请选择导出的 .json 文件')
  }
  if (!data || typeof data !== 'object') throw new Error('文件内容无法识别')
  if (data.type !== 'wop-plan' && !Array.isArray(data.workoutPlan)) {
    throw new Error('文件里没有计划数据（需为「导出计划」文件或完整数据导出文件）')
  }

  // 周期：文件没带 → null（保留本机周期）；带了但非法 → 直接报错，
  // 不能静默忽略——用户手编周期写错时，静默按本机周期导入会以为改成功了
  let fileCycle = null
  if (data.scheduleCycle != null) {
    if (!isValidScheduleCycle(data.scheduleCycle)) {
      throw new Error('文件里的训练周期不合法：长度 2-14 天，只含推/拉/腿/休，且至少 1 个休日与 1 个训练日')
    }
    fileCycle = [...data.scheduleCycle]
  }

  // 本机动作索引：id 优先，名字兜底——外部工具/AI 改写后的文件常按名字换动作，
  // 只认 id 会让这类文件全军覆没
  const idByName = new Map()
  const localIds = new Set()
  for (const e of SEED_EXERCISES) {
    localIds.add(e.id)
    idByName.set(e.name, e.id)
  }
  for (const r of await query('SELECT id, name FROM exercises')) {
    localIds.add(r.id)
    idByName.set(r.name, r.id) // 自定义重名会后写覆盖先写，单用户场景可接受
  }

  const slots = []
  let skipped = 0
  for (const day of data.workoutPlan || []) {
    if (!DAY_TYPES.includes(day?.dayType)) continue
    for (const ex of day.exercises || []) {
      if (!ex || typeof ex !== 'object') { skipped++; continue }
      let id = typeof ex.exerciseId === 'string' && localIds.has(ex.exerciseId) ? ex.exerciseId : null
      if (!id && typeof ex.name === 'string') id = idByName.get(ex.name) || null
      if (!id) { skipped++; continue }
      const targetRepsMin = planNum(ex.targetRepsMin, 10)
      slots.push({
        dayType: day.dayType,
        exerciseId: id,
        targetSets: planNum(ex.targetSets, 4),
        targetRepsMin,
        targetRepsMax: Math.max(targetRepsMin, planNum(ex.targetRepsMax, 12)),
        restSeconds: planNum(ex.restSeconds, REST_BY_EXERCISE[id] ?? 90)
      })
    }
  }
  if (!slots.length) throw new Error('文件里的计划动作一个都没匹配上本机动作库，请检查文件内容')

  // 本机当前周期 + 是否会触发重置（confirm 文案与 apply 共用同一判定，别两处各算一遍）
  let currentCycle = SCHEDULE_CYCLE
  try {
    const rows = await query("SELECT value FROM app_meta WHERE key = 'schedule_cycle'")
    if (rows.length) {
      const parsed = JSON.parse(rows[0].value)
      if (isValidScheduleCycle(parsed)) currentCycle = parsed
    }
  } catch (e) { /* 读不到按默认周期 */ }
  const cycleChanged = !!fileCycle && JSON.stringify(fileCycle) !== JSON.stringify(currentCycle)

  return { fileCycle, cycleChanged, slots, skipped }
}

/**
 * 应用计划导入：周期三键（若变）+ 计划槽位整体替换，同一事务。
 * 语义对齐 setScheduleCycle / importAllData——周期变了必须清顺延时间线与撤销栈，
 * 否则旧 change point 挂在旧周期相位上会「时间旅行」；周期没变则保留顺延。
 * 事务体内一律 runInTransaction（run 自带事务，嵌套会把外层一起回滚）。
 * @param {Awaited<ReturnType<typeof parsePlanImport>>} parsed parsePlanImport 的返回值
 */
/** app_meta upsert（只在事务体内用 runInTransaction 调——run 自带事务，嵌套会回滚外层） */
async function upsertMeta(key, value) {
  await runInTransaction(
    'INSERT INTO app_meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
    [key, value]
  )
}

/** 'YYYY-MM-DD' 减一天（本地时间构造，避开 new Date('YYYY-MM-DD') 的时区坑） */
function dayBefore(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number)
  const dt = new Date(y, m - 1, d - 1)
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`
}

/**
 * 应用计划导入。
 * @param {Awaited<ReturnType<typeof parsePlanImport>>} parsed parsePlanImport 的返回值
 * @param {string|null} effectiveDate 生效日期（YYYY-MM-DD）。带它 = 生效日期路径：
 *   写排期纪元（冻结过去 / 间隔置休）+ 换周期 + 基线锚到「E = 新周期第 1 天」+ 清 live 时间线，同一事务。
 *   不带 = 旧路径（仅当文件周期与本机不同时才动周期三键）。
 */
export async function applyPlanImport(parsed, effectiveDate = null) {
  const { fileCycle, cycleChanged, slots, skipped } = parsed
  // sort_order 按文件数组顺序回写（导出端不带 sort_order，数组顺序即计划顺序）
  const orderByDay = { push: 0, pull: 0, legs: 0, shoulder: 0 }
  const useEra = !!(effectiveDate && fileCycle) // UI 保证带日期时文件必有周期
  const counts = { plan: slots.length, cycleChanged: (useEra || cycleChanged) ? 1 : 0, skipped }

  // —— 纪元快照（事务外读，纯读）：把「导入前的排期」整体搬进去 ——
  let eraJson = null
  let newBaseline = null
  if (useEra) {
    let prevCycle = SCHEDULE_CYCLE
    try {
      const r = await query("SELECT value FROM app_meta WHERE key = 'schedule_cycle'", [])
      if (r.length) {
        const p = JSON.parse(r[0].value)
        if (isValidScheduleCycle(p)) prevCycle = p
      }
    } catch (e) { /* 读不到按默认周期 */ }
    let prevOffset = 1
    try {
      const r = await query("SELECT value FROM app_meta WHERE key = 'schedule_offset_days'", [])
      if (r.length) {
        const n = Number(r[0].value)
        if (Number.isFinite(n)) prevOffset = n
      }
    } catch (e) { /* 读不到按默认基线 */ }
    let prevChanges = []
    try {
      const r = await query("SELECT value FROM app_meta WHERE key = 'schedule_changes'", [])
      if (r.length) {
        const arr = JSON.parse(r[0].value)
        if (Array.isArray(arr)) {
          // 规整成 effectiveOffsetFor 认的形状（有效字段 + 按日期有序，与 parseChanges 同口径）
          prevChanges = arr
            .filter(c => c && typeof c.date === 'string' && Number.isFinite(Number(c.offset)))
            .map(c => ({ date: c.date, offset: Number(c.offset) }))
            .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0))
        }
      }
    } catch (e) { /* 无时间线按空 */ }
    // L = 最后一天有训练记录；没有记录则冻结到 E-1（过去全部维持导入前解释，无间隔段）
    const rec = await query('SELECT MAX(date) AS d FROM training_logs WHERE done = 1', [])
    const lastRec = rec[0]?.d || null
    eraJson = JSON.stringify({
      prevCycle,
      prevOffset,
      prevChanges,
      frozenUntil: lastRec || dayBefore(effectiveDate),
      effectiveFrom: effectiveDate
    })
    // E 锚定：让 (diff(E) - baseline) % n = 0 → 生效日恰好是新周期第 1 天（推日）
    newBaseline = getCycleIndex(effectiveDate, 0, fileCycle)
  }

  await withTransaction(async () => {
    if (useEra) {
      await upsertMeta('schedule_era', eraJson)
      await upsertMeta('schedule_cycle', JSON.stringify(fileCycle))
      await upsertMeta('schedule_offset_days', String(newBaseline))
      await upsertMeta('schedule_changes', '[]')
      await upsertMeta('schedule_changes_undo', '[]')
    } else if (cycleChanged) {
      await upsertMeta('schedule_cycle', JSON.stringify(fileCycle))
      await upsertMeta('schedule_changes', '[]')
      await upsertMeta('schedule_changes_undo', '[]')
    }
    await runInTransaction('DELETE FROM workout_day_exercises')
    for (const s of slots) {
      await runInTransaction(
        `INSERT INTO workout_day_exercises (id, day_type, exercise_id, target_sets, target_reps_min, target_reps_max, rest_seconds, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [genId(), s.dayType, s.exerciseId, s.targetSets, s.targetRepsMin, s.targetRepsMax, s.restSeconds, orderByDay[s.dayType]++]
      )
    }
  })
  return counts
}
