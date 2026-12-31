<template>
  <div class="sheet-overlay" @click.self="emit('close')">
    <div class="sheet form-sheet">
      <div class="sheet-header">
        <div>
          <div class="sheet-title">导入训练计划</div>
          <div class="sheet-sub">选择新计划开始生效的日期</div>
        </div>
        <button class="sheet-close" aria-label="关闭" @click="emit('close')">
          <AppIcon name="close" :size="16" />
        </button>
      </div>

      <div class="sheet-body form-body">
        <p class="summary">
          将导入 {{ parsed.slots.length }} 个计划动作
          <template v-if="parsed.skipped">（跳过 {{ parsed.skipped }} 个本机没有的动作）</template>
        </p>
        <p v-if="parsed.cycleChanged" class="line">
          训练周期与本机不同，将更新周期并重置顺延记录
        </p>

        <label class="field">
          <span class="field-label">生效日期 <i class="req">*</i></span>
          <input v-model="effDate" type="date" class="input" :min="minDate">
        </label>
        <p v-if="err" class="form-err">{{ err }}</p>

        <!-- 分界预览：三段语义（冻结 / 间隔休 / 新周期）都即时演算给用户看 -->
        <p class="line">
          {{ lastRecordDate ? `${lastRecordDate} 及以前：保持原计划不变` : '生效日前：按原周期执行（无训练记录）' }}
        </p>
        <p v-if="gapDays > 0" class="line">
          {{ lastRecordDate }} 至生效日前：<b class="rest">休息 {{ gapDays }} 天</b>（过渡期）
        </p>
        <p class="line">生效当天：<b class="accent">{{ firstDayLabel }}</b>（新周期第 1 天）</p>
        <p class="line today-line">今天：{{ todayPreview }}</p>
      </div>

      <div class="sheet-actions">
        <button class="btn sheet-cancel" @click="emit('close')">取消</button>
        <button class="btn btn-primary" :disabled="!!err" @click="emit('confirm', effDate)">确认导入</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { todayStr } from '../database'
import AppIcon from './AppIcon.vue'

/**
 * 计划导入确认面板（v2.0.0 生效日期）：替代此场景下的原生 confirm。
 * 语义三段——≤最后训练日冻结、间隔置休、生效日起新周期（E = 新周期第 1 天）。
 * 约束：生效日期 ≥ max(今天, 最后训练日+1)——E 落在过去会让新计划的漏练标记
 * 追溯到用户根本没打算练的已过去日子，所以比口述的「> 最后训练日」更严。
 */
const props = defineProps({
  parsed: { type: Object, required: true },       // parsePlanImport 的返回值（带 fileCycle 才会弹本面板）
  lastRecordDate: { type: String, default: null } // 最后一天有训练记录（done=1），null = 无记录
})
const emit = defineEmits(['close', 'confirm'])

const CYCLE_FIRST_LABEL = {
  push: 'Push 推日', pull: 'Pull 拉日', legs: 'Legs 腿核日',
  shoulder: 'Shoulder 肩日', rest: '休息日'
}

/** 'YYYY-MM-DD' ± n 天（本地构造，避开 new Date('YYYY-MM-DD') 时区坑） */
function shift(dateStr, n) {
  const [y, m, d] = dateStr.split('-').map(Number)
  const dt = new Date(y, m - 1, d + n)
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`
}
function daysBetween(a, b) {
  const [y1, m1, d1] = a.split('-').map(Number)
  const [y2, m2, d2] = b.split('-').map(Number)
  return Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 86400000)
}
function maxDate(a, b) { return a > b ? a : b }

// min = max(今天, 最后训练日+1)：既守用户口述的「> 最后训练日」，也堵 E 落在过去
const minDate = computed(() => maxDate(todayStr(), props.lastRecordDate ? shift(props.lastRecordDate, 1) : todayStr()))
const effDate = ref(minDate.value)

const err = computed(() => {
  if (!effDate.value) return '请选择生效日期'
  if (effDate.value < minDate.value) return `生效日期不能早于 ${minDate.value}`
  return ''
})

// 间隔天数 = (最后训练日, 生效日) 之间的天数；无训练记录时冻结到 E-1、没有间隔段
const gapDays = computed(() => {
  if (!props.lastRecordDate) return 0
  return Math.max(0, daysBetween(props.lastRecordDate, effDate.value) - 1)
})

const firstDayLabel = computed(() => {
  const first = props.parsed.fileCycle?.[0]
  return CYCLE_FIRST_LABEL[first] || first || ''
})

const todayPreview = computed(() => {
  const today = todayStr()
  // 脚本内引用别的 computed 必须 .value（模板才自动解包——漏了会渲染成 [object Object]）
  if (effDate.value && effDate.value <= today) return `新计划生效（${firstDayLabel.value}）`
  if (props.lastRecordDate && today > props.lastRecordDate) return '休息（过渡期）'
  return '按原计划执行'
})
</script>

<style scoped>
/* sheet 骨架与 AerobicEditSheet 同范式（v1.7.0 毛玻璃配方，-webkit 前缀必须带） */
.sheet-overlay {
  position: fixed;
  inset: 0;
  background: var(--scrim);
  backdrop-filter: blur(var(--blur-overlay));
  -webkit-backdrop-filter: blur(var(--blur-overlay));
  display: flex;
  align-items: flex-end;
  z-index: 920; /* 高于普通编辑面板，导入确认是更顶层的决策 */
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
  gap: 10px;
}
.summary {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}
.line {
  margin: 0;
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
}
.line b.accent {
  color: var(--accent-strong);
  font-weight: 600;
}
.line b.rest {
  color: var(--type-pull);
  font-weight: 600;
}
.today-line {
  padding-top: 4px;
  border-top: 1px dashed var(--border);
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
.req {
  color: var(--danger, #ef4444);
  font-style: normal;
}
.input {
  background: var(--field);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  padding: 10px 12px;
  font-size: 15px;
  font-family: inherit;
  width: 100%;
  box-sizing: border-box;
}
.input:focus {
  outline: none;
  border-color: var(--accent);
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
</style>
