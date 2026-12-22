<template>
  <div class="sheet-overlay" @click.self="emit('close')">
    <div class="sheet form-sheet">
      <div class="sheet-header">
        <div>
          <div class="sheet-title">编辑有氧记录</div>
          <div class="sheet-sub">修改后时间线与累计统计自动更新</div>
        </div>
        <button class="sheet-close" aria-label="关闭" @click="emit('close')">
          <AppIcon name="close" :size="16" />
        </button>
      </div>

      <div class="sheet-body form-body">
        <!-- 类型可改：录错页签不用删了重录（改类型后距离单位跟着切换） -->
        <div class="field">
          <span class="field-label">类型</span>
          <div class="seg">
            <button v-for="t in TYPE_OPTIONS" :key="t.key" type="button"
                    :class="{ active: form.type === t.key }" @click="form.type = t.key">
              {{ t.label }}
            </button>
          </div>
        </div>

        <label class="field">
          <span class="field-label">日期</span>
          <input v-model="form.date" type="date" class="input">
        </label>

        <label class="field">
          <span class="field-label">{{ isSwim ? '距离(米)' : '距离(km)' }}</span>
          <input v-if="isSwim" v-model.number="form.distanceM" type="number" inputmode="numeric"
                 min="1" placeholder="如 1000" class="input">
          <input v-else v-model.number="form.distanceKm" type="number" inputmode="decimal"
                 min="0.1" step="0.1" placeholder="如 3.5" class="input">
        </label>

        <label class="field">
          <span class="field-label">时长(分钟)</span>
          <input v-model.number="form.durationMin" type="number" inputmode="numeric"
                 min="1" placeholder="如 30" class="input">
        </label>

        <div class="field">
          <span class="field-label">{{ isSwim ? '力量后游？' : '力量后练？' }}</span>
          <label class="switch">
            <input v-model="form.afterStrength" type="checkbox">
            <span class="switch-slider"></span>
          </label>
        </div>

        <p v-if="err" class="form-err">{{ err }}</p>
      </div>

      <div class="sheet-actions">
        <button class="btn sheet-cancel" :disabled="saving" @click="emit('close')">取消</button>
        <button class="btn btn-primary" :disabled="saving" @click="save">保存修改</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useAerobicStore } from '../stores/aerobic'
import AppIcon from './AppIcon.vue'

/**
 * 有氧记录编辑面板（记录页时间线入口）。
 * 字段与 AerobicView 录入表单同构；距离按类型分字段（游泳=米，其余=km），
 * 切类型只切换输入绑定，两个距离列各自保留原值（统计按 type 过滤，互不污染）。
 */
const props = defineProps({
  log: { type: Object, required: true }
})
const emit = defineEmits(['close', 'saved'])

const aerobic = useAerobicStore()

const TYPE_OPTIONS = [
  { key: 'swim', label: '游泳' },
  { key: 'stair', label: '爬楼机' },
  { key: 'treadmill', label: '跑步机' },
  { key: 'bike', label: '动感单车' }
]

const form = reactive({
  type: props.log.type,
  date: props.log.date,
  distanceM: props.log.distanceM ?? null,
  distanceKm: props.log.distanceKm ?? null,
  durationMin: props.log.durationMin ?? null,
  afterStrength: !!props.log.afterStrength
})

const isSwim = computed(() => form.type === 'swim')
const saving = ref(false)
const err = ref('')

async function save() {
  err.value = ''
  const dist = isSwim.value ? Number(form.distanceM) : Number(form.distanceKm)
  if (!dist || dist <= 0) {
    err.value = isSwim.value ? '请填写距离（米）' : '请填写距离（km）'
    return
  }
  if (!form.date) {
    err.value = '请选择日期'
    return
  }
  saving.value = true
  try {
    const fields = {
      type: form.type,
      date: form.date,
      afterStrength: form.afterStrength
    }
    if (isSwim.value) fields.distanceM = dist
    else fields.distanceKm = dist
    // 时长留空 = 不改（保持原值），避免把时长清成 0 显示成「分」
    if (form.durationMin != null && form.durationMin !== '') {
      fields.durationMin = Number(form.durationMin)
    }
    await aerobic.updateLog(props.log.id, fields)
    emit('saved')
  } catch (e) {
    err.value = e?.message || '保存失败，请重试'
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
/* sheet 骨架与 ExerciseFormSheet 同范式（.sheet-* 是 CalendarCard 局部样式，需自带一份）；
   v1.7.0 毛玻璃配方，-webkit 前缀必须带 */
.sheet-overlay {
  position: fixed;
  inset: 0;
  background: var(--scrim);
  backdrop-filter: blur(var(--blur-overlay));
  -webkit-backdrop-filter: blur(var(--blur-overlay));
  display: flex;
  align-items: flex-end;
  z-index: 910;
}
.sheet {
  background: var(--sheet-bg);
  backdrop-filter: blur(var(--blur-xl));
  -webkit-backdrop-filter: blur(var(--blur-xl));
  box-shadow: 0 -8px 32px rgba(0, 0, 0, 0.25);
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  width: 100%;
  padding: 20px 20px calc(24px + var(--safe-bottom-real, env(safe-area-inset-bottom)));
  border-top: 1px solid var(--border-strong);
}
.sheet-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}
.sheet-title {
  font-size: 18px;
  font-weight: 700;
}
.sheet-sub {
  font-size: 13px;
  color: var(--accent);
  margin-top: 2px;
}
.sheet-close {
  background: var(--surface-hover);
  border: none;
  color: var(--text-secondary);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.form-sheet {
  max-height: 88vh;
  display: flex;
  flex-direction: column;
}
.form-body {
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.field-label {
  font-size: 13px;
  color: var(--text-secondary);
}
.input {
  background: var(--field);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  padding: 10px 12px;
  font-size: 14px;
  font-family: inherit;
  width: 100%;
  box-sizing: border-box;
}
.input:focus {
  outline: none;
  border-color: var(--accent);
}
.seg {
  display: flex;
  gap: 6px;
}
.seg button {
  flex: 1;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  border-radius: var(--radius-sm);
  padding: 10px 0;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s var(--easing);
}
.seg button.active {
  background: var(--accent-dim);
  border-color: var(--accent);
  color: var(--accent-strong);
  font-weight: 600;
}
.form-err {
  margin: 0;
  font-size: 13px;
  color: var(--danger, #ef4444);
}
.sheet-actions {
  display: flex;
  gap: 12px;
  margin-top: 18px;
}
.sheet-actions .btn {
  flex: 1;
}
.sheet-cancel {
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text-primary);
}
/* 开关：与 AerobicView 录入表单同款（各组件 scoped 自带一份） */
.switch {
  position: relative;
  width: 46px;
  height: 28px;
  display: inline-block;
}
.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}
.switch-slider {
  position: absolute;
  inset: 0;
  background: var(--surface-hover);
  border: 1px solid var(--border);
  border-radius: 14px;
  transition: all 0.2s var(--easing);
  cursor: pointer;
}
.switch-slider::before {
  content: '';
  position: absolute;
  width: 20px;
  height: 20px;
  left: 3px;
  top: 3px;
  background: var(--text-secondary);
  border-radius: 50%;
  transition: all 0.2s var(--easing);
}
.switch input:checked + .switch-slider {
  background: var(--accent-dim);
  border-color: var(--accent);
}
.switch input:checked + .switch-slider::before {
  transform: translateX(18px);
  background: var(--accent);
}
</style>
