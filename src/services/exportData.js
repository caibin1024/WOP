import { Capacitor } from '@capacitor/core'
import { Share } from '@capacitor/share'
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem'
import { query, todayStr } from '../database'
import { PLAN_LABELS, TIMED_EXERCISE_IDS, SEED_EXERCISES, mapExerciseRow, SCHEDULE_CYCLE, isValidScheduleCycle } from '../database/seed'
import { MUSCLE_GROUP_LABELS } from '../models'
import { useProfileStore } from '../stores/profile'
import { APP_VERSION } from '../version'

const isNative = Capacitor.isNativePlatform()

/**
 * JSON 落盘（导出共享）：原生写缓存文件并调起系统分享，Web 端 blob 下载。
 * 必须显式传 encoding:'utf8'，否则插件默认按 base64 解码 data，
 * 普通 JSON 文本会被 Base64.decode 判为非法参数（"input parameters aren't valid"）。
 */
async function writeJsonFile(json, filename, shareTitle, shareText) {
  if (isNative) {
    await Filesystem.writeFile({
      path: filename,
      data: json,
      directory: Directory.Cache,
      encoding: Encoding.UTF8
    })
    const uri = await Filesystem.getUri({ path: filename, directory: Directory.Cache })
    await Share.share({
      title: shareTitle,
      text: shareText,
      url: uri.uri,
      dialogTitle: shareTitle
    })
  } else {
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }
}

/**
 * 导出训练数据为 JSON
 * 生成完整数据文件，供用户上传给 AI 分析
 */
export async function exportAllData() {
  const exportDate = new Date().toISOString()
  const profile = useProfileStore()
  if (!profile.loaded) await profile.load()

  const [trainingLogs, bodyRecords, aerobicLogs, exerciseDefaults, planRows, customRows, cycleRows] = await Promise.all([
    query('SELECT * FROM training_logs ORDER BY date, set_number'),
    query('SELECT * FROM body_records ORDER BY date'),
    query('SELECT * FROM aerobic_logs ORDER BY date'),
    query('SELECT * FROM exercise_defaults ORDER BY exercise_id'),
    query('SELECT * FROM workout_day_exercises ORDER BY day_type, sort_order'),
    query('SELECT * FROM exercises ORDER BY name'),
    // 周期配置直接读库不依赖 store（导出只依赖 profile store 的既有约定，避免引入未初始化状态）
    query("SELECT value FROM app_meta WHERE key = 'schedule_cycle'")
  ])

  // 训练周期：读不到/非法 → 默认 4 槽（与 store 的读默认值语义一致；旧导出文件没有此键，导入侧兼容）
  let scheduleCycle = SCHEDULE_CYCLE
  if (cycleRows.length) {
    try {
      const parsed = JSON.parse(cycleRows[0].value)
      if (isValidScheduleCycle(parsed)) scheduleCycle = parsed
    } catch (e) { /* 解析失败按默认周期导出 */ }
  }

  // 汇总训练记录
  const logsByDate = {}
  const nameByExercise = {}
  const dayTypeByDate = {}
  for (const r of trainingLogs) {
    nameByExercise[r.exercise_id] = r.exercise_name
    dayTypeByDate[r.date] = r.day_type
    if (!logsByDate[r.date]) logsByDate[r.date] = {}
    if (!logsByDate[r.date][r.exercise_id]) logsByDate[r.date][r.exercise_id] = []
    if (TIMED_EXERCISE_IDS.has(r.exercise_id)) {
      logsByDate[r.date][r.exercise_id].push({
        setNum: r.set_number,
        seconds: r.reps, // 计时动作按秒记录
        done: !!r.done
      })
    } else {
      logsByDate[r.date][r.exercise_id].push({
        setNum: r.set_number,
        weightKg: r.weight_kg,
        reps: r.reps,
        done: !!r.done
      })
    }
  }

  const trainingSessions = Object.keys(logsByDate).sort().map(date => {
    const exercises = Object.keys(logsByDate[date]).map(exId => {
      const sets = logsByDate[date][exId]
      return {
        exerciseId: exId,
        exerciseName: nameByExercise[exId] || exId,
        sets: sets
      }
    })
    return { date, dayType: dayTypeByDate[date] || null, exercises }
  })

  // 最新体重：body_records 时间正序，末条即最新
  const latestWeightKg = bodyRecords.length > 0
    ? bodyRecords[bodyRecords.length - 1].weight_kg
    : null

  // 自定义计划：读 workout_day_exercises 表（反映设置页的换/增删/排序），标签静态
  const DAY_ORDER = ['push', 'pull', 'legs', 'shoulder']
  const planByDay = { push: [], pull: [], legs: [], shoulder: [] }
  for (const r of planRows) {
    if (!planByDay[r.day_type]) continue
    planByDay[r.day_type].push({
      exerciseId: r.exercise_id,
      targetSets: r.target_sets,
      targetRepsMin: r.target_reps_min,
      targetRepsMax: r.target_reps_max
    })
  }
  const workoutPlan = DAY_ORDER.map(dt => ({
    dayType: dt,
    label: PLAN_LABELS[dt]?.label || dt,
    description: PLAN_LABELS[dt]?.description || '',
    exercises: planByDay[dt]
  }))

  const exportData = {
    exportDate,
    appVersion: APP_VERSION,
    userProfile: {
      heightCm: profile.heightCm,
      weightKg: latestWeightKg,
      age: profile.age,
      gender: profile.gender,
      goal: profile.goal,
      priority: profile.priority
    },
    workoutPlan,
    trainingSessions,
    bodyRecords: bodyRecords.map(r => ({
      date: r.date,
      weightKg: r.weight_kg,
      bmi: r.bmi,
      bodyFat: r.body_fat,
      notes: r.notes
    })),
    aerobicLogs: aerobicLogs.map(r => ({
      type: r.type || 'swim',
      date: r.date,
      distanceM: r.distance_m,
      floors: r.floors,
      distanceKm: r.distance_km,
      durationMin: r.duration_min,
      afterStrength: !!r.after_strength,
      notes: r.notes
    })),
    exerciseDefaults: exerciseDefaults.map(r => ({
      exerciseId: r.exercise_id,
      weightKg: r.weight_kg,
      reps: r.reps,
      seconds: r.seconds,
      targetSets: r.target_sets
    })),
    // 自定义动作（v1.3.0 起带此段；旧文件导入时按"无自定义动作"兼容处理）
    customExercises: customRows.map(mapExerciseRow),
    // 训练周期（v1.3.0 起带此段；旧文件导入时保留本机周期）
    scheduleCycle
  }

  const json = JSON.stringify(exportData, null, 2)
  const filename = `fitness_export_${todayStr()}.json`
  await writeJsonFile(json, filename, '训练数据导出', `训练记录导出 ${todayStr()}`)
  return { filename, size: json.length }
}

/**
 * 导出训练计划（v1.9.0，计划专用轻量导出）：只含训练周期 + 三日计划动作，
 * 供外部分析调整策略后再导入回写。不带训练记录/身体数据/自定义动作（分析计划不需要，
 * 文件也小几个数量级），不含任何 AI Key / 会话信息。
 *
 * 字段设计偏「给人/AI 读」：带动作名与肌群标签（外部改写时可按名字换动作，
 * 导入侧名字兜底匹配），数组顺序即计划顺序（不导 sort_order，导入按数组下标回写）。
 */
export async function exportPlan() {
  const exportDate = new Date().toISOString()
  const [planRows, customRows, cycleRows] = await Promise.all([
    query('SELECT * FROM workout_day_exercises ORDER BY day_type, sort_order'),
    query('SELECT * FROM exercises ORDER BY name'),
    query("SELECT value FROM app_meta WHERE key = 'schedule_cycle'")
  ])

  // 训练周期：读不到/非法 → 默认 4 槽（与全量导出同一语义）
  let scheduleCycle = SCHEDULE_CYCLE
  if (cycleRows.length) {
    try {
      const parsed = JSON.parse(cycleRows[0].value)
      if (isValidScheduleCycle(parsed)) scheduleCycle = parsed
    } catch (e) { /* 解析失败按默认周期导出 */ }
  }

  // 动作信息索引（内置 + 自定义，走 mapExerciseRow 归一旧分类）：给导出补名字与肌群标签
  const exById = new Map()
  for (const e of SEED_EXERCISES) exById.set(e.id, e)
  for (const r of customRows) {
    const e = mapExerciseRow(r)
    exById.set(e.id, e)
  }

  const DAY_ORDER = ['push', 'pull', 'legs', 'shoulder']
  const planByDay = { push: [], pull: [], legs: [], shoulder: [] }
  for (const r of planRows) {
    if (!planByDay[r.day_type]) continue
    const e = exById.get(r.exercise_id)
    planByDay[r.day_type].push({
      exerciseId: r.exercise_id,
      name: e?.name || r.exercise_id, // 兜底写 id：本机引用悬空时至少可辨认
      muscle: e ? (MUSCLE_GROUP_LABELS[e.category] || '') : '',
      targetSets: r.target_sets,
      targetRepsMin: r.target_reps_min,
      targetRepsMax: r.target_reps_max,
      restSeconds: r.rest_seconds
    })
  }
  const workoutPlan = DAY_ORDER.map(dt => ({
    dayType: dt,
    label: PLAN_LABELS[dt]?.label || dt,
    description: PLAN_LABELS[dt]?.description || '',
    exercises: planByDay[dt]
  }))

  // 周期的人类可读串（推 → 拉 → 腿 → 休），外部分析直接看，不必猜 push/pull 语义
  const CYCLE_TXT = { push: '推', pull: '拉', legs: '腿', shoulder: '肩', rest: '休' }
  const planData = {
    type: 'wop-plan',
    planVersion: 1,
    exportDate,
    appVersion: APP_VERSION,
    scheduleCycle,
    scheduleCycleText: scheduleCycle.map(t => CYCLE_TXT[t] || t).join(' → '),
    workoutPlan
  }

  const json = JSON.stringify(planData, null, 2)
  const filename = `wop_plan_${todayStr()}.json`
  await writeJsonFile(json, filename, '训练计划导出', `训练计划与周期 ${todayStr()}`)
  return { filename, size: json.length }
}
