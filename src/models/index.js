/**
 * 动作分类与肌群标签
 * 供动作库 / 选动作面板 / 动作详情页使用。
 *
 * v1.9.0 细分：胸拆 上胸/中胸/下胸，肩拆 前束/中束/后束——选动作时按目标区域筛选
 * 比整块「胸/肩」更贴合使用场景（想练上胸就直接筛上胸）。
 * 旧库/旧导出文件里的粗分类 chest/shoulder 不做数据迁移，读侧在 mapExerciseRow 归一。
 */

// 动作分类
export const EXERCISE_CATEGORIES = {
  CHEST_UPPER: 'chest-upper',        // 上胸
  CHEST_MID: 'chest-mid',            // 中胸（平板/整体类）
  CHEST_LOWER: 'chest-lower',        // 下胸
  SHOULDER_FRONT: 'shoulder-front',  // 肩前束
  SHOULDER_SIDE: 'shoulder-side',    // 肩中束
  SHOULDER_REAR: 'shoulder-rear',    // 肩后束
  BACK: 'back',                      // 背
  TRICEPS: 'triceps',                // 三头
  BICEPS: 'biceps',                  // 二头
  LEGS: 'legs',                      // 腿
  CORE: 'core',                      // 核心
  WARMUP: 'warmup'                   // 热身
}

export const MUSCLE_GROUP_LABELS = {
  [EXERCISE_CATEGORIES.CHEST_UPPER]: '上胸',
  [EXERCISE_CATEGORIES.CHEST_MID]: '中胸',
  [EXERCISE_CATEGORIES.CHEST_LOWER]: '下胸',
  [EXERCISE_CATEGORIES.SHOULDER_FRONT]: '肩前束',
  [EXERCISE_CATEGORIES.SHOULDER_SIDE]: '肩中束',
  [EXERCISE_CATEGORIES.SHOULDER_REAR]: '肩后束',
  [EXERCISE_CATEGORIES.BACK]: '背',
  [EXERCISE_CATEGORIES.TRICEPS]: '三头',
  [EXERCISE_CATEGORIES.BICEPS]: '二头',
  [EXERCISE_CATEGORIES.LEGS]: '腿',
  [EXERCISE_CATEGORIES.CORE]: '核心',
  [EXERCISE_CATEGORIES.WARMUP]: '热身'
}

// 展示顺序（动作库筛选条、选动作面板分组共用；宏顺序沿用旧版 肩→胸→背→二头→三头→腿→核心→热身）。
// 单一来源：两处硬编码列表历史上已漂移过一次（筛选条与面板顺序不一致），别再各自写死
export const CATEGORY_ORDER = [
  EXERCISE_CATEGORIES.SHOULDER_FRONT,
  EXERCISE_CATEGORIES.SHOULDER_SIDE,
  EXERCISE_CATEGORIES.SHOULDER_REAR,
  EXERCISE_CATEGORIES.CHEST_UPPER,
  EXERCISE_CATEGORIES.CHEST_MID,
  EXERCISE_CATEGORIES.CHEST_LOWER,
  EXERCISE_CATEGORIES.BACK,
  EXERCISE_CATEGORIES.BICEPS,
  EXERCISE_CATEGORIES.TRICEPS,
  EXERCISE_CATEGORIES.LEGS,
  EXERCISE_CATEGORIES.CORE,
  EXERCISE_CATEGORIES.WARMUP
]
