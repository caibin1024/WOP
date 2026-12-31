/**
 * 预置数据：训练计划 + 动作教学
 * 每个动作都有完整的文字教学（步骤/常见错误/小贴士）
 * 图片和视频用本地 asset 路径或空（文字兜底）
 */

export const SEED_EXERCISES = [
  // ============ Push Day ============
  {
    id: 'dumbbell-shoulder-press',
    recommendedWeightKg: 6, // 单边（建议起始）
    name: '哑铃肩推（坐姿）',
    category: 'shoulder-front',
    isMachine: false,
    targetMuscle: '三角肌前束、中束、三头',
    instructions: '1. 坐姿，背靠椅背，双脚踩实地面\n2. 双手各持哑铃举至肩两侧，掌心朝前，手肘约90度\n3. 呼气，将哑铃向上推起至手臂接近伸直（手肘微曲不锁死）\n4. 顶端稍作停顿，吸气缓慢下放回起始位置\n5. 全程核心收紧，腰部不要过度反弓',
    commonMistakes: '1. 手肘过度外张，导致肩部压力大\n2. 腰部反弓借力\n3. 下降过低，肩部过度拉伸\n4. 耸肩，三角肌受力减弱',
    tips: '哑铃比杠铃活动范围更大，肩部舒适优先。若肩关节弹响，可用中立握（掌心相对）代替'
  },
  {
    id: 'machine-chest-press',
    recommendedWeightKg: 20, // 配重（建议起始）
    name: '坐姿器械推胸',
    category: 'chest-mid',
    isMachine: true,
    targetMuscle: '胸大肌、三头、三角肌前束',
    instructions: '1. 调节座椅高度，手柄约在胸口高度\n2. 背靠垫板，双脚踩实，挺胸收肩胛\n3. 呼气，将手柄向前推出至手臂接近伸直\n4. 吸气，缓慢还原至胸肌有拉伸感，手肘略低于肩\n5. 全程胸肌持续发力，不要耸肩',
    commonMistakes: '1. 行程太短，没有推到手臂伸直\n2. 肩胛骨翘起，耸肩借力\n3. 快速下放，失去离心控制\n4. 座椅太低导致发力方向错误',
    tips: '固定器械对你来说已经熟悉，重点放在"挺胸+夹紧肩胛"的动作质量上，可以尝试递增重量'
  },
  {
    id: 'cable-lateral-raise',
    recommendedWeightKg: 5, // 配重（建议起始）
    name: '绳索侧平举',
    category: 'shoulder-side',
    isMachine: true,
    targetMuscle: '三角肌中束',
    instructions: '1. 单手持绳索把手，身体微微向对侧倾斜，另一手扶固定物\n2. 手肘微曲固定，向身体侧上方抬起至与肩齐平\n3. 顶端稍作停顿，控制缓慢下放\n4. 用三角肌发力，不要靠惯性甩动\n5. 每组做完换边',
    commonMistakes: '1. 用爆发力甩起，惯性借力\n2. 抬得过高超过肩部，斜方肌代偿\n3. 耸肩\n4. 手臂完全伸直，肘关节压力大',
    tips: '绳索比哑铃的优势是全程阻力恒定。重量宁轻勿重，感受三角肌的灼烧感'
  },
  {
    id: 'machine-fly',
    recommendedWeightKg: 15, // 配重（建议起始）
    name: '器械飞鸟（蝴蝶机）',
    category: 'chest-mid',
    isMachine: true,
    targetMuscle: '胸大肌中缝',
    instructions: '1. 调整座椅，手肘约90度，掌心相对\n2. 挺胸收腹，胸肌发力带动手臂向前合拢\n3. 顶峰收缩1秒，感受胸部夹紧\n4. 缓慢张开还原，胸肌有拉伸感\n5. 全程手肘角度固定',
    commonMistakes: '1. 用手臂发力代替胸肌\n2. 展开太快，离心失去控制\n3. 含胸驼背\n4. 手肘角度变化，变成推举',
    tips: '这个动作的关键是"夹胸"而非"推"，顶峰停顿很重要。重量不宜过大'
  },
  {
    id: 'dumbbell-fly',
    recommendedWeightKg: 5, // 单边（建议起始，前期中束偏弱从轻起步）
    name: '哑铃飞鸟（仰卧）',
    category: 'chest-mid',
    isMachine: false,
    targetMuscle: '胸大肌中缝',
    instructions: '1. 仰卧在平凳上，双脚踩实地面，双手各持哑铃举于胸部正上方\n2. 手肘微曲固定（约150度），掌心相对\n3. 吸气，控制哑铃沿弧线向身体两侧张开，感受胸部拉伸\n4. 呼气，用胸肌力量将哑铃沿弧线夹回胸前\n5. 全程手肘角度保持不变，不要做成推举',
    commonMistakes: '1. 手肘弯曲过多，变成哑铃卧推\n2. 下放过低，肩部过度拉伸，肩关节压力大\n3. 含胸，肩胛骨离开凳面\n4. 用惯性甩动，失去控制',
    tips: '这个动作的关键是"夹胸"而非重量。单边重量通常比卧推轻很多，用8kg左右起步找感觉，宁轻勿重'
  },
  {
    id: 'cable-triceps-pushdown',
    recommendedWeightKg: 12, // 配重（建议起始）
    name: '绳索三头下压',
    category: 'triceps',
    isMachine: true,
    targetMuscle: '肱三头肌',
    instructions: '1. 面对绳索机站立，双手握住直杠或绳索把手\n2. 上臂贴紧身体两侧，肘部固定不动\n3. 呼气，用三头力量将把手向下压至手臂伸直\n4. 稍作停顿，吸气缓慢还原至手肘约90度\n5. 身体不要前后晃动借力',
    commonMistakes: '1. 手肘向外张开\n2. 身体前倾用体重下压\n3. 肩部晃动\n4. 还原太高，肩部压力大',
    tips: '上臂全程夹紧是核心要点。想刺激内侧头可用绳索做"V字分开"下压'
  },

  // ============ Pull Day ============
  {
    id: 'wide-lat-pulldown',
    recommendedWeightKg: 25, // 配重（建议起始）
    name: '宽距高位下拉',
    category: 'back',
    isMachine: true,
    targetMuscle: '背阔肌、大圆肌',
    instructions: '1. 双手宽握横杆，握距约为肩宽1.5倍\n2. 挺胸坐稳，大腿固定，身体略后倾\n3. 呼气，背阔肌发力将横杆拉向锁骨下方\n4. 顶端收缩1秒，吸气缓慢还原至手臂伸直\n5. 感受"把肘往下压"而不是"用手拉"',
    commonMistakes: '1. 身体过度后仰借力\n2. 拉到脖子后面（压力大、效果差）\n3. 用手臂代偿，背没发力\n4. 还原时完全放松，失去张力',
    tips: '你已经在练这个动作。升级要点：想象肘尖朝下向后拉，下巴微收，胸口尽量靠近横杆'
  },
  {
    id: 'close-lat-pulldown',
    recommendedWeightKg: 20, // 配重（建议起始）
    name: '窄距高位下拉',
    category: 'back',
    isMachine: true,
    targetMuscle: '背阔肌下部、二头',
    instructions: '1. 双手反握或对握窄距横杆/V字把手\n2. 挺胸，身体直立微后倾\n3. 呼气，将把手拉至胸部上方\n4. 顶端收缩，缓慢还原\n5. 下背和下胸部有拉伸感',
    commonMistakes: '1. 反握时手腕压力大\n2. 拉到肚子位置（行程过大伤肩）\n3. 身体晃动\n4. 二头代偿过多',
    tips: '窄握更侧重背阔肌下部，让背显得更厚更倒三角'
  },
  {
    id: 'seated-cable-row',
    recommendedWeightKg: 25, // 配重（建议起始）
    name: '坐姿绳索划船',
    category: 'back',
    isMachine: true,
    targetMuscle: '背阔肌、斜方肌中下、菱形肌',
    instructions: '1. 坐于划船机，双脚踩稳踏板，膝盖微曲\n2. 双手握V字把手，挺胸直背\n3. 呼气，将把手拉向腹部，肩胛骨后收\n4. 顶峰收缩1秒，吸气缓慢还原\n5. 保持身体稳定，不要用腰借力',
    commonMistakes: '1. 身体前后摇摆借力\n2. 耸肩，斜方肌上部过度发力\n3. 含胸弓背\n4. 拉得太高（拉到胸口而非腹部）',
    tips: '这是增加背部厚度的核心动作。拉到底时把肩胛骨往中间夹，想象两个肩胛骨之间能夹住一支笔'
  },
  {
    id: 'machine-row',
    recommendedWeightKg: 30, // 配重（建议起始）
    name: '器械划船',
    category: 'back',
    isMachine: true,
    targetMuscle: '背阔肌、斜方肌中下、菱形肌',
    instructions: '1. 坐入划船机，胸口贴紧胸托垫，双脚踩实踏板，膝盖微曲\n2. 双手握把手，挺胸直背，肩胛骨自然前送\n3. 呼气，将把手拉向腹部，肩胛骨后收夹紧\n4. 顶峰收缩1秒，吸气缓慢还原至背部有拉伸感\n5. 全程胸口贴住胸托，不要用腰或惯性借力',
    commonMistakes: '1. 胸口离开胸托，身体后仰借力\n2. 耸肩，斜方肌上部代偿\n3. 拉得太高（拉到胸口而非腹部）\n4. 还原时完全放松，背肌失去张力',
    tips: '器械轨迹固定、重心稳，比绳索更容易孤立背部，适合堆重量。要点和坐姿绳索划船一样是顶峰夹紧肩胛骨，两个动作互补练'
  },
  {
    id: 'face-pull',
    recommendedWeightKg: 8, // 配重（建议起始）
    name: '面拉',
    category: 'shoulder-rear',
    isMachine: true,
    targetMuscle: '三角肌后束、肩袖肌群、斜方肌中下',
    instructions: '1. 绳索调至面部高度，双手各握绳索一端\n2. 后退一步，让绳索有张力\n3. 呼气，将绳索拉向眉心，双手向两侧分开成"W"形\n4. 顶峰收缩1秒，缓慢还原\n5. 肩胛骨向后收紧',
    commonMistakes: '1. 拉的太靠近身体\n2. 用手臂发力而不是肩后束\n3. 耸肩\n4. 重量过大导致动作变形',
    tips: '这是对肩关节最友好的动作之一，对你的肩部弹响有很好的保护和强化作用，坚持练'
  },
  {
    id: 'dumbbell-curl',
    recommendedWeightKg: 6, // 单边（建议起始）
    name: '哑铃弯举',
    category: 'biceps',
    isMachine: false,
    targetMuscle: '肱二头肌',
    instructions: '1. 站立，双手持哑铃垂于体侧，掌心朝前\n2. 上臂夹紧身体，手肘固定\n3. 呼气，二头发力将哑铃弯举至肩前\n4. 顶峰收缩，缓慢下放至手臂伸直\n5. 不要晃动身体借力',
    commonMistakes: '1. 手肘向前移动，肩部代偿\n2. 甩腰借力\n3. 下放太快，离心失控\n4. 手腕弯曲，前臂代偿',
    tips: '新手可先用斜托板弯举减少借力。下放时要慢，感受二头的拉伸'
  },

  // ============ Legs + Core Day ============
  {
    id: 'leg-press',
    recommendedWeightKg: 40, // 配重（建议起始）
    name: '倒蹬机（腿举）',
    category: 'legs',
    isMachine: true,
    targetMuscle: '股四头肌、臀大肌、腘绳肌',
    instructions: '1. 坐于倒蹬机，背部紧贴靠垫，双脚踩在踏板与肩同宽\n2. 解开安全锁，膝盖微曲\n3. 吸气，控制下放至膝盖约90度（臀部不离垫）\n4. 呼气，用腿部力量将踏板推起，膝盖不完全锁死\n5. 全程下背部紧贴垫子',
    commonMistakes: '1. 膝盖内扣\n2. 下放过深，腰部离垫\n3. 推起时膝盖完全锁死\n4. 双脚位置过高，压力集中腰部',
    tips: '腿部安全入门动作。重心放脚后跟，推起时想象"把地板踩穿"。这是你第一次练腿，重量从轻开始'
  },
  {
    id: 'seated-leg-curl',
    recommendedWeightKg: 12, // 配重（建议起始）
    name: '坐姿腿弯举',
    category: 'legs',
    isMachine: true,
    targetMuscle: '腘绳肌（大腿后侧）',
    instructions: '1. 坐于腿弯举机，调整滚垫贴合小腿后侧\n2. 双手扶住把手保持稳定\n3. 呼气，将滚垫向臀部方向勾起\n4. 顶峰收缩1秒，吸气缓慢还原\n5. 全程大腿前侧不要抬离坐垫',
    commonMistakes: '1. 用惯性甩动\n2. 还原过快\n3. 臀部抬起\n4. 重量过大，只能做半程',
    tips: '腘绳肌容易忽略但对运动表现和膝部健康很重要。动作慢一点，感受大腿后侧收紧'
  },
  {
    id: 'prone-leg-curl',
    recommendedWeightKg: 10, // 配重（建议起始）
    name: '俯身腿弯举',
    category: 'legs',
    isMachine: true,
    targetMuscle: '腘绳肌（大腿后侧）',
    instructions: '1. 俯卧于腿弯举机，膝盖对准器械转轴，滚垫贴住脚踝后方\n2. 双手扶住把手或垫子，骨盆贴紧垫面\n3. 呼气，将小腿向臀部方向勾起，尽量让脚跟靠近臀部\n4. 顶峰收缩1秒，吸气缓慢还原\n5. 全程髋部不要抬起，避免借力',
    commonMistakes: '1. 髋部抬起，用臀部借力\n2. 速度太快\n3. 还原时完全放松\n4. 重量过大导致后半程靠甩动完成',
    tips: '俯身位对腘绳肌孤立更好。动作放慢，感受大腿后侧全程绷紧，膝盖全程对准转轴'
  },
  {
    id: 'leg-extension',
    recommendedWeightKg: 15, // 配重（建议起始）
    name: '腿伸展机（股四头）',
    category: 'legs',
    isMachine: true,
    targetMuscle: '股四头肌',
    instructions: '1. 坐于腿伸展机，调整滚垫在脚踝上方\n2. 背部贴紧靠垫，双手扶把\n3. 呼气，将小腿向上伸直至腿部接近全直\n4. 顶峰收缩1秒，缓慢下放\n5. 上抬时避免膝盖完全锁死',
    commonMistakes: '1. 用惯性摆动\n2. 抬得太快\n3. 下放时完全放松\n4. 膝盖压力大时仍在做大重量',
    tips: '这个动作对膝盖压力略大，你的膝盖目前无不适，可以正常练。若感觉膝盖前侧酸胀，减小重量'
  },
  {
    id: 'seated-calf-raise',
    recommendedWeightKg: 15, // 配重（建议起始）
    name: '坐姿提踵',
    category: 'legs',
    isMachine: true,
    targetMuscle: '小腿腓肠肌、比目鱼肌',
    instructions: '1. 坐于提踵机，前脚掌踩在踏板上，膝盖压住挡板\n2. 脚跟尽量下沉，感受小腿拉伸\n3. 呼气，踮起脚尖至最高点，顶峰收缩1秒\n4. 缓慢下放回最低点\n5. 全程匀速，不要弹跳',
    commonMistakes: '1. 用弹跳惯性\n2. 幅度太小\n3. 顶峰不收缩\n4. 身体前倾借力',
    tips: '小腿需要高次数刺激。顶峰停顿1秒效果更好，配合大重量低次数效果佳'
  },
  {
    id: 'cable-crunch',
    recommendedWeightKg: 12, // 配重（建议起始）
    name: '绳索卷腹',
    category: 'core',
    isMachine: true,
    targetMuscle: '腹直肌（上腹）',
    instructions: '1. 跪姿面对绳索机，双手握住绳索把手置于头两侧\n2. 呼气，用腹部力量将上体重心向下卷，肘部向膝盖方向收\n3. 顶峰收紧1-2秒\n4. 吸气，缓慢还原\n5. 用腹肌卷曲而非手臂下压',
    commonMistakes: '1. 用手臂拉绳代替腹肌\n2. 髋部过度前倾\n3. 速度太快\n4. 背部没有弯曲，只是弯腰',
    tips: '腹肌训练的重点是"卷腹"（让肋骨向骨盆靠近），重量适中，动作要慢。没有绳索机可用器械卷腹替代'
  },
  {
    id: 'crunch-machine',
    recommendedWeightKg: 20, // 配重（建议起始）
    name: '卷腹机（器械卷腹）',
    category: 'core',
    isMachine: true,
    targetMuscle: '腹直肌（上腹）',
    instructions: '1. 坐入卷腹机，调整靠垫位置，双手握住胸前把手\n2. 呼气，用腹肌带动上体向前卷，肋部向骨盆靠近\n3. 顶峰收紧1-2秒\n4. 吸气，缓慢还原至起始位\n5. 用腹肌卷曲发力，腰部不要过度弓起',
    commonMistakes: '1. 用手臂下压代替腹肌\n2. 还原过快，腹肌失去张力\n3. 幅度太小\n4. 腰部过度伸展，腰椎压力大',
    tips: '与绳索卷腹同理：重点是"卷"（肋骨向骨盆靠近），不是手臂发力。配重适中，动作要慢'
  },
  {
    id: 'plank',
    name: '平板支撑',
    recommendedSeconds: 45, // 计时动作（建议起始秒数）
    special: 'seconds', // 计时标记：历史/统计页按秒显示（TodayView 读计划引用上的 special，此标记供历史页判定）
    category: 'core',
    isMachine: false,
    targetMuscle: '腹横肌、核心整体',
    instructions: '1. 俯卧，前臂撑地，肘部在肩膀正下方\n2. 双脚并拢，身体呈一条直线\n3. 收紧腹部和臀部，不要塌腰或撅臀\n4. 自然呼吸，坚持目标时间\n5. 到力竭为止，可重复2-3组',
    commonMistakes: '1. 塌腰，腰椎压力大\n2. 撅臀，核心没收紧\n3. 抬头或憋气\n4. 时间过长但动作变形',
    tips: '质量比时间重要。动作变形就停下，休息后再来。这是很好的核心基础训练'
  },
  {
    id: 'machine-leg-raise',
    name: '器械举腿',
    category: 'core',
    isMachine: true,
    targetMuscle: '腹直肌（下腹）、髋屈肌',
    instructions: '1. 前臂撑在肘垫上，背贴靠垫，双手握住两侧把手\n2. 身体稳定，双腿并拢自然下垂，不要完全放松\n3. 呼气，用下腹力量将双腿向上抬起至与地面平行或略高\n4. 顶峰收紧1-2秒，吸气缓慢下放，但腿不触底（保持腹肌张力）\n5. 全程身体不前后摆动，用腹肌卷起而非靠惯性甩',
    commonMistakes: '1. 用惯性前后摆动，靠甩动把腿甩上去\n2. 身体后仰，用髋部借力\n3. 只抬大腿不卷腹，下腹没发力\n4. 下放太快、腿触底，腹肌失去张力',
    tips: '与卷腹机（上腹）互补，专攻下腹。这个器械是纯自重，重点在慢下放和顶峰停顿；动作慢、幅度完整，比次数重要'
  },
  {
    id: 'seated-torso-rotation',
    recommendedWeightKg: 15, // 配重（建议起始）
    name: '坐姿转体机',
    category: 'core',
    isMachine: true,
    targetMuscle: '腹斜肌（侧腹）',
    instructions: '1. 坐入转体机，调整座椅和胸垫位置，双腿夹紧固定柱\n2. 双手握住把手，上体挺直，核心收紧\n3. 呼气，用侧腹力量带动躯干向一侧旋转，顶峰收紧1秒\n4. 吸气，控制缓慢回正，再转向另一侧（或单侧做完换边）\n5. 全程用腹斜肌发力，不要用手臂硬拉或身体后仰借力',
    commonMistakes: '1. 用手臂发力代替腹斜肌\n2. 回弹过快，靠惯性甩\n3. 身体后仰借力\n4. 幅度太小，旋转不充分',
    tips: '转体机是侧腹最孤立的器械。重量宁轻勿重，感受侧腹全程收紧；左右两侧力量不平衡是正常的，先练弱侧多的一组'
  },

  // ============ 热身动作 ============
  {
    id: 'stick-shoulder-pass',
    name: '棍子绕肩（热身）',
    category: 'warmup',
    isMachine: false,
    targetMuscle: '肩关节、胸椎活动度',
    instructions: '1. 双手握棍（扫帚杆/空杆/木杆），握距略宽于肩\n2. 身体站直、收紧核心，手臂伸直，将棍从体前缓慢绕过头顶\n3. 绕到体后继续绕回前方，完成一次环绕\n4. 全程控制速度、不要借力，做8-12次\n5. 绕不过去就加宽握距，之后逐步收窄',
    commonMistakes: '1. 速度太快、借力甩动\n2. 弓背或塌腰\n3. 手臂弯曲\n4. 强行下压导致肩部弹响或疼痛',
    tips: '健身房没有弹力绳就用棍子代替，这是最经典的肩关节热身。练前做两组把肩部转开，减少训练中的弹响'
  },
  {
    id: 'stick-scapular-pull',
    name: '棍子绕肩·肩胛激活（热身）',
    category: 'warmup',
    isMachine: false,
    targetMuscle: '肩袖、菱形肌、肩胛骨',
    instructions: '1. 双手握棍与肩同宽，手臂伸直前举与肩同高\n2. 呼气，肩胛骨后收下沉，将棍水平向后拉开一小段\n3. 稍作停顿，缓慢还原\n4. 再顺势把棍绕过头顶做一次绕肩\n5. 交替进行8-12次，感受上背部发力',
    commonMistakes: '1. 耸肩\n2. 手肘弯曲\n3. 幅度太小\n4. 速度过快',
    tips: '替代弹力带拉开。拉背前用棍做肩胛后收+绕肩，让肩胛骨找到"后收下沉"的感觉'
  },
  {
    id: 'hip-swing',
    name: '髋部摆动（热身）',
    category: 'warmup',
    isMachine: false,
    targetMuscle: '髋关节',
    instructions: '1. 单手扶墙或固定物站立\n2. 摆动一条腿前后方向，幅度逐渐加大\n3. 再换侧向摆动\n4. 每侧10-15次\n5. 感受髋部活动开',
    commonMistakes: '1. 摆动过快\n2. 弯腰驼背\n3. 幅度太小\n4. 膝盖弯曲过度',
    tips: '腿部训练前的重要热身，让髋关节充分活动，减少膝盖压力'
  },
  {
    id: 'bodyweight-squat',
    name: '徒手深蹲（热身）',
    category: 'warmup',
    isMachine: false,
    targetMuscle: '下肢整体',
    instructions: '1. 双脚与肩同宽，脚尖略外展\n2. 吸气，屈髋屈膝下蹲，臀部向后坐\n3. 下蹲至大腿与地面平行或更低\n4. 呼气，站起还原\n5. 膝盖方向与脚尖一致',
    commonMistakes: '1. 膝盖内扣\n2. 脚跟离地\n3. 弯腰弓背\n4. 下蹲过浅',
    tips: '既是热身也是检验深蹲姿势的好机会，重点关注"膝盖对齐脚尖"'
  },

  // ============ 器械布局调整后的替代动作（哑铃区可调角度躺椅已撤）============
  {
    id: 'smith-shoulder-press',
    recommendedWeightKg: 15, // 配重（建议起始）
    name: '史密斯机肩推（坐姿）',
    category: 'shoulder-front',
    isMachine: true,
    targetMuscle: '三角肌前束、中束、三头',
    instructions: '1. 将史密斯机靠背调至接近垂直（约80°），坐在凳上，双脚踩实\n2. 双手略宽于肩握杆，杠位于锁骨上方\n3. 呼气，向上推起杠铃至手臂接近伸直（手肘微曲不锁死）\n4. 顶端稍作停顿，吸气缓慢下放至杠略低于下巴\n5. 全程核心收紧，背部贴实靠垫',
    commonMistakes: '1. 靠背放太斜，肩部压力增大\n2. 下放过深，肩关节过度拉伸\n3. 耸肩，三角肌受力减弱\n4. 手腕后仰受压',
    tips: '史密斯轨迹固定，可专注三角肌发力，替代哑铃肩推时重点调整靠背角度'
  },
  {
    id: 'machine-shoulder-press',
    recommendedWeightKg: 15, // 配重（建议起始）
    name: '坐姿器械肩推',
    category: 'shoulder-front',
    isMachine: true,
    targetMuscle: '三角肌前束、中束、三头',
    instructions: '1. 调节座椅高度，把手约与肩同高\n2. 背部贴实靠垫，双手握把手，双脚踩实\n3. 呼气，向上推起至手臂接近伸直\n4. 吸气，缓慢下放至手肘略低于肩\n5. 全程挺胸收肩胛，不要耸肩',
    commonMistakes: '1. 座椅太高或太低，发力方向错误\n2. 下放过深，肩部压力大\n3. 肩胛骨离开靠垫\n4. 快速下放失去控制',
    tips: '器械肩推轨迹固定、稳定好上手，配重从轻开始，先找到三角肌的发力感'
  },
  {
    id: 'barbell-overhead-press',
    recommendedWeightKg: 15, // 配重（建议起始）
    name: '杠铃站姿肩推',
    category: 'shoulder-front',
    isMachine: false,
    targetMuscle: '三角肌前束、中束、三头',
    instructions: '1. 站姿，双脚与肩同宽，杠铃置于锁骨前\n2. 双手略宽于肩握杆，收紧核心与臀部\n3. 呼气，垂直向上推起杠铃过头至手臂伸直\n4. 吸气，缓慢下放回锁骨前，保持躯干稳定\n5. 全程不要过度后仰，腰部保持中立',
    commonMistakes: '1. 腰椎过度后仰借力\n2. 杠铃轨迹向前偏移\n3. 手腕后仰受压\n4. 耸肩',
    tips: '站姿推举考验核心稳定，重量宁轻勿重；腰部不适可换史密斯机或坐姿器械'
  },
  {
    id: 'smith-bench-press',
    recommendedWeightKg: 25, // 配重（建议起始）
    name: '史密斯机卧推',
    category: 'chest-mid',
    isMachine: true,
    targetMuscle: '胸大肌、三头、三角肌前束',
    instructions: '1. 平躺于卧推凳，双眼位于杠的正下方\n2. 双手略宽于肩握杆，双脚踩实地面\n3. 呼气，向上推起杠铃至手臂伸直\n4. 吸气，缓慢下放至杠轻触胸口\n5. 全程肩胛骨后收下沉，臀部不离凳',
    commonMistakes: '1. 下放时肘部过度外展，呈T型\n2. 臀部离开凳面\n3. 手腕后仰\n4. 下放速度失控',
    tips: '史密斯轨迹固定，可专注胸肌发力；安全钩让大重量也能独立完成'
  },
  {
    id: 'barbell-bench-press',
    recommendedWeightKg: 25, // 配重（建议起始）
    name: '杠铃平板卧推',
    category: 'chest-mid',
    isMachine: false,
    targetMuscle: '胸大肌、三头、三角肌前束',
    instructions: '1. 平躺，双眼在杠正下方，双手略宽于肩握杆\n2. 肩胛骨后收下压，双脚踩实\n3. 出杠后呼气，推起至手臂伸直\n4. 吸气，控制下放至杠轻触下胸位置\n5. 全程手腕中立，臀部不离凳',
    commonMistakes: '1. 没同伴保护时挑战过大重量\n2. 臀部离凳、腰部反弓\n3. 下放速度失控\n4. 肘部过度外展',
    tips: '自由杠铃需控制平衡与轨迹，务必有人保护或使用安全架；重量循序渐进'
  },
  {
    id: 'barbell-bentover-row',
    recommendedWeightKg: 30, // 配重（建议起始）
    name: '杠铃俯身划船',
    category: 'back',
    isMachine: false,
    targetMuscle: '背阔肌、斜方肌中下、菱形肌',
    instructions: '1. 屈髋俯身，躯干约与地面成45°，背部平直\n2. 双手与肩同宽握杠，自然下垂\n3. 呼气，将杠拉向腹部下缘，肩胛骨收紧\n4. 吸气，控制下放回起始位\n5. 全程核心绷紧，不要弯腰',
    commonMistakes: '1. 弯腰驼背\n2. 用腰部上下晃动借力\n3. 耸肩\n4. 幅度过大导致身体摆动',
    tips: '俯身角度越大对下背压力越大，核心绷紧；重量以能保持背部平直为准'
  },
  {
    id: 'dumbbell-row',
    recommendedWeightKg: 12, // 单边（建议起始）
    name: '单臂哑铃划船',
    category: 'back',
    isMachine: false,
    targetMuscle: '背阔肌、菱形肌、大圆肌',
    instructions: '1. 单侧手掌和同侧膝撑在平凳上，另一腿站地\n2. 另一手抓哑铃自然下垂，背部平直\n3. 呼气，将哑铃拉向髋部方向，肘部贴身\n4. 吸气，控制下放\n5. 每组做完换边',
    commonMistakes: '1. 身体旋转借力\n2. 耸肩\n3. 幅度过大导致肩前移\n4. 下放太快',
    tips: '单臂划船可独立训练两侧背肌，纠正不平衡；想象用肘部带动重量'
  },
  {
    id: 'cable-curl',
    recommendedWeightKg: 15, // 配重（建议起始）
    name: '绳索弯举',
    category: 'biceps',
    isMachine: true,
    targetMuscle: '肱二头肌、肱肌',
    instructions: '1. 面对龙门架，双手握绳头或直杆，大臂贴紧体侧\n2. 肘部固定，呼气，弯举至小臂与地面垂直\n3. 顶峰收缩1秒\n4. 吸气，控制下放至手臂接近伸直\n5. 全程肘部不离开身体',
    commonMistakes: '1. 大臂离开体侧\n2. 身体后仰借力\n3. 下放不完全\n4. 用爆发力甩动',
    tips: '绳索弯举全程保持张力，底部不借惯性；肘部固定是孤立二头的关键'
  },
  {
    id: 'barbell-curl',
    recommendedWeightKg: 15, // 配重（建议起始）
    name: '杠铃弯举',
    category: 'biceps',
    isMachine: false,
    targetMuscle: '肱二头肌、肱肌',
    instructions: '1. 站姿，双手与肩同宽握杆，大臂贴紧体侧\n2. 肘部固定，呼气，弯举至前臂接近垂直\n3. 顶峰稍作停顿\n4. 吸气，控制下放至手臂伸直\n5. 全程身体不晃动',
    commonMistakes: '1. 身体晃动借力\n2. 肘部前移\n3. 手腕过度弯曲\n4. 下放太快',
    tips: '杠铃弯举能上更大重量；若手腕不适可用曲杆或绳索替代'
  },
  {
    id: 'overhead-cable-triceps-extension',
    recommendedWeightKg: 10, // 配重（建议起始）
    name: '绳索过顶三头屈伸',
    category: 'triceps',
    isMachine: true,
    targetMuscle: '肱三头肌长头',
    instructions: '1. 背对龙门架，双手握绳头举过头顶，大臂贴近耳朵\n2. 肘部朝前固定，呼气，向下伸直手臂\n3. 三头收紧1秒\n4. 吸气，控制回放至手肘约90度\n5. 全程大臂保持稳定',
    commonMistakes: '1. 大臂外扩\n2. 用背发力\n3. 肘部打开\n4. 回放太快',
    tips: '过顶动作重点刺激三头长头；重量宁轻，保证肘部全程稳定'
  },
  {
    id: 'smith-squat',
    recommendedWeightKg: 30, // 配重（建议起始）
    name: '史密斯机深蹲',
    category: 'legs',
    isMachine: true,
    targetMuscle: '股四头肌、臀大肌、腘绳肌',
    instructions: '1. 调整杠高度至肩部，杠置于斜方肌上，解锁安全钩\n2. 双脚与肩同宽，脚尖略外展\n3. 吸气，下蹲至大腿与地面平行或略低，膝盖与脚尖方向一致\n4. 呼气，蹬地站起，膝盖不完全锁死\n5. 全程背部平直，脚跟踩实',
    commonMistakes: '1. 膝盖内扣\n2. 脚跟离地\n3. 弯腰弓背\n4. 下蹲过浅',
    tips: '史密斯固定轨迹，适合打磨深蹲动作；先空杆或轻重量找蹲姿，再逐步加重'
  },
  {
    id: 'hack-squat',
    recommendedWeightKg: 40, // 配重（建议起始）
    name: '哈克深蹲',
    category: 'legs',
    isMachine: true,
    targetMuscle: '股四头肌、臀大肌',
    instructions: '1. 肩背贴实哈克机靠垫，双脚踩在踏板上与肩同宽\n2. 解锁安全把手，腿部支撑重量\n3. 吸气，下蹲至大腿与小腿接近垂直\n4. 呼气，蹬回起始位，膝盖不完全锁死\n5. 全程臀部不离开靠垫',
    commonMistakes: '1. 下蹲过深伤膝\n2. 膝盖内扣\n3. 臀部离开靠垫\n4. 快速蹬回失去控制',
    tips: '哈克深蹲对下背压力小，可放心上量；调整脚尖位置可侧重不同腿部肌群'
  },
  {
    id: 'hanging-leg-raise',
    name: '悬垂举腿',
    category: 'core',
    isMachine: false,
    targetMuscle: '腹直肌下部、髂腰肌',
    instructions: '1. 悬垂于单杠，双手与肩同宽，身体自然下垂\n2. 收核心，呼气，卷腹将双腿抬至与地面平行或更高\n3. 顶峰稍作停顿\n4. 吸气，控制下放回起始位\n5. 全程不要摆动借力',
    commonMistakes: '1. 用摆动借力\n2. 耸肩\n3. 下放太快失控\n4. 只靠髋部上抬',
    tips: '直腿困难可先做屈膝抬腿；核心收紧、控制下放是刺激腹部的关键'
  },
  {
    id: 'dumbbell-lateral-raise',
    name: '哑铃侧平举',
    category: 'shoulder-side',
    isMachine: false,
    recommendedWeightKg: 6,
    targetMuscle: '三角肌中束',
    instructions: '1. 双手持哑铃于体侧，肘微屈\n2. 呼气，向两侧平举至与肩同高\n3. 顶峰稍作停顿\n4. 吸气，缓慢下放回起始位\n5. 不要耸肩借力',
    commonMistakes: '1. 耸肩\n2. 用惯性甩起\n3. 举得过高（超过肩线）\n4. 下放太快',
    tips: '小重量多次数更有效；肘部微屈保持张力，直立练中束，前倾略练前束'
  },
  {
    id: 'assisted-pull-up',
    name: '引体向上（辅助机）',
    category: 'back',
    isMachine: true,
    recommendedWeightKg: 20,
    targetMuscle: '背阔肌、大圆肌',
    instructions: '1. 跪在/站在辅助引体机垫板上，双手宽握把手（略宽于肩）\n2. 呼气，背部发力将身体向上拉起，至下巴过杠\n3. 顶峰收缩背阔肌1-2秒\n4. 吸气，控制身体缓慢下放至手臂接近伸直\n5. 保持核心收紧，不要摆动借力',
    commonMistakes: '1. 用二头猛拉、背没发力\n2. 身体前后摆动借力\n3. 半程拉一半就停\n4. 下放太快失控',
    tips: '配重越大辅助越多、越轻松。每完成一次就考虑减一点配重，向自重引体过渡；握距宽主攻背阔宽度'
  },
  {
    id: 'machine-crunch-lower',
    name: '下腹卷腹机',
    category: 'core',
    isMachine: true,
    recommendedWeightKg: 15,
    targetMuscle: '腹直肌（下腹）',
    instructions: '1. 坐入下腹卷腹机，固定上身，双脚踩在脚踏/膝垫上\n2. 呼气，用下腹力量带动大腿向胸部方向卷起，骨盆后倾\n3. 顶峰收紧1-2秒\n4. 吸气，控制缓慢还原至起始位\n5. 用下腹卷曲发力，不要用腿蹬或惯性甩',
    commonMistakes: '1. 用腿蹬地借力\n2. 只抬腿不卷骨盆\n3. 还原过快，下腹失去张力\n4. 幅度太小',
    tips: '与卷腹机（上腹）互补，专攻下腹。重点是骨盆后倾的"卷"而非抬腿，动作慢、幅度完整'
  },

  // ============ 新增器械：多功能侧平举机（向内夹胸 / 向外侧平举 两用）============
  {
    id: 'machine-chest-fly',
    recommendedWeightKg: 12, // 配重（建议起始）
    name: '器械夹胸（侧平举机）',
    category: 'chest-mid',
    isMachine: true,
    targetMuscle: '胸大肌中缝',
    instructions: '1. 调整座椅，双臂张开与肩同高，手握把手，手肘微曲固定\n2. 挺胸收腹，肩胛骨下沉，核心收紧\n3. 呼气，胸肌发力将双臂由两侧向身前合拢\n4. 顶峰收缩1秒，想象两个肘尖要在胸前碰在一起\n5. 吸气，控制缓慢张开还原至胸肌有拉伸感，全程手肘角度不变',
    commonMistakes: '1. 用手臂硬掰代替胸肌发力\n2. 张开太快，离心失去控制\n3. 含胸驼背，肩胛骨翘起\n4. 手肘角度变化，做成推举',
    tips: '这是"夹"不是"推"，顶峰停顿比重量重要。器械轨迹固定、重心稳，比蝴蝶机更容易找到胸肌中缝的发力感，重量宁轻勿重'
  },
  {
    id: 'machine-lateral-raise',
    recommendedWeightKg: 8, // 配重（建议起始）
    name: '器械侧平举（侧平举机）',
    category: 'shoulder-side',
    isMachine: true,
    targetMuscle: '三角肌中束',
    instructions: '1. 坐正，调整座椅让双臂自然贴住两侧臂垫，手肘约90度\n2. 肩胛下沉，核心收紧，目视前方\n3. 呼气，三角肌发力将双臂向两侧抬至与肩同高\n4. 顶峰稍作停顿1秒\n5. 吸气，控制缓慢下放，配重片不完全落底（保持张力）',
    commonMistakes: '1. 耸肩，斜方肌代偿\n2. 抬得过高超过肩线\n3. 用惯性甩起，下放失控\n4. 身体晃动借力、手肘角度乱变',
    tips: '器械轨迹固定，是中束最孤立的练法之一。慢起慢放比大重量重要；和哑铃侧平举、绳索侧平举互补，可以轮换着用'
  },

  // ============ 扩充：自由重量与固定器械（v1.9.0 动作库扩充，覆盖常见但未收录的器材）============
  // ---- 胸 ----
  {
    id: 'incline-barbell-bench-press',
    recommendedWeightKg: 15, // 杆+片总重（建议起始）
    name: '上斜杠铃卧推',
    category: 'chest-upper',
    isMachine: false,
    targetMuscle: '上胸、三角肌前束、三头',
    instructions: '1. 调凳至约30-45度上斜，躺下后双眼在杠正下方\n2. 双手略宽于肩握杠，肩胛骨后收下沉，双脚踩实\n3. 呼气，将杠推起至手臂接近伸直\n4. 吸气，控制下放至上胸锁骨附近，手肘约45度\n5. 全程臀部不离凳，下背保持自然弧度',
    commonMistakes: '1. 斜凳角度过陡（>45度），变成肩推\n2. 杯落点太低到肚子方向\n3. 手肘过度外展呈T型\n4. 臀部离凳借力',
    tips: '上斜重点补上胸厚度，让胸型更饱满。重量比平板卧推轻10-20%是正常的，落点在锁骨下方、手肘45度是关键'
  },
  {
    id: 'incline-dumbbell-press',
    recommendedWeightKg: 10, // 单边（建议起始）
    name: '上斜哑铃卧推',
    category: 'chest-upper',
    isMachine: false,
    targetMuscle: '上胸、三角肌前束、三头',
    instructions: '1. 上斜凳约30-45度，双手各持哑铃举于上胸两侧\n2. 肩胛骨收紧贴凳，手肘略低于肩线\n3. 呼气，向上推起至手臂接近伸直，哑铃在顶部不相撞\n4. 吸气，控制下放至胸口有拉伸感\n5. 全程手腕中立，核心收紧',
    commonMistakes: '1. 角度太陡变成肩推\n2. 下放过深、肩关节过度拉伸\n3. 两铃在顶部用力相撞\n4. 腰部反弓借力',
    tips: '比杠铃更能孤立上胸，左右力量差会被迫纠正。肩不适时用中立握（掌心相对）推'
  },
  {
    id: 'cable-crossover',
    recommendedWeightKg: 10, // 每侧配重（建议起始）
    name: '绳索夹胸（龙门架）',
    category: 'chest-lower',
    isMachine: true,
    targetMuscle: '胸大肌下缘、胸大肌中缝',
    instructions: '1. 双滑轮调至高于肩，双手握把手，身体前倾一步站稳\n2. 手肘微曲固定，挺胸收肩胛\n3. 呼气，双臂像抱大树一样向身前合拢\n4. 顶峰收缩1秒，想象两个胸肌夹紧\n5. 吸气，控制还原至胸口有拉伸感，不要回弹',
    commonMistakes: '1. 手臂完全伸直靠肩硬拉\n2. 用惯性甩动\n3. 含胸驼背\n4. 重量过大导致动作变形、耸肩',
    tips: '绳索全程恒定阻力，是刻画胸中缝的最佳动作之一。和器械飞鸟互补：龙门架角度自由、拉伸更充分，重量宁轻勿重'
  },
  {
    id: 'parallel-bar-dip',
    name: '双杠臂屈伸',
    category: 'chest-lower',
    isMachine: false,
    targetMuscle: '胸下沿、三头、三角肌前束',
    instructions: '1. 双手撑住双杠，手臂伸直撑起身体，身体略前倾\n2. 呼气，弯曲手肘缓慢下降，至大臂约与地面平行\n3. 感受胸下沿拉伸，停顿1秒\n4. 吸气，推起回起始位，手肘接近伸直不锁死\n5. 全程肩胛下沉，不要耸肩',
    commonMistakes: '1. 下放过深，肩关节压力大\n2. 身体完全垂直变成纯三头动作\n3. 耸肩、肩胛失控\n4. 用爆发力弹起，离心失控',
    tips: '身体越前倾越练胸、越垂直越练三头。肩有伤先用辅助双杠机或器械臂屈伸替代；能做8次标准自重再考虑负重'
  },

  // ---- 肩 ----
  {
    id: 'arnold-press',
    recommendedWeightKg: 8, // 单边（建议起始）
    name: '阿诺德推举',
    category: 'shoulder-front',
    isMachine: false,
    targetMuscle: '三角肌前束、中束、三头',
    instructions: '1. 坐姿，双手持哑铃举于胸前，掌心朝向自己\n2. 呼气，向上推举的同时外旋手腕\n3. 推至顶部时掌心朝前，手臂接近伸直\n4. 吸气，下放时内旋还原回掌心朝己\n5. 全程核心收紧，动作连贯不停顿',
    commonMistakes: '1. 旋转和推起脱节，变成两段动作\n2. 重量过大导致轨迹晃动\n3. 腰部反弓\n4. 下放过快失控',
    tips: '比普通肩推多了一段外旋，对三角肌前中束刺激更全面。重量要比常规肩推轻，先空手或极轻哑铃找轨迹'
  },
  {
    id: 'machine-rear-delt-fly',
    recommendedWeightKg: 15, // 配重（建议起始）
    name: '器械反向飞鸟（蝴蝶机反向）',
    category: 'shoulder-rear',
    isMachine: true,
    targetMuscle: '三角肌后束、斜方肌中下、菱形肌',
    instructions: '1. 反向坐在蝴蝶机上，胸口贴垫，双手握把手（掌心相对）\n2. 手肘微曲固定，肩胛下沉\n3. 呼气，双臂向两侧展开至与肩齐平\n4. 顶峰收缩1秒，感受后束夹紧\n5. 吸气，控制还原，配重片不完全落底',
    commonMistakes: '1. 用惯性甩起、身体前后晃\n2. 手肘弯曲过多变成划船\n3. 耸肩\n4. 重量过大动作变形',
    tips: '后束是肩部体态的关键（圆肩驼背的解药），和面拉互补，拉类训练日收尾做3-4组。轻重量、慢控制比大重量有效得多'
  },
  {
    id: 'barbell-upright-row',
    recommendedWeightKg: 12, // 杆+片总重（建议起始）
    name: '杠铃直立划船',
    category: 'shoulder-side',
    isMachine: false,
    targetMuscle: '三角肌中束、斜方肌上部',
    instructions: '1. 站姿，双手与肩同宽正握杠铃垂于体前\n2. 核心收紧，肩胛下沉\n3. 呼气，肘部引导将杠沿身体向上提至胸口高度\n4. 顶端停顿1秒，手肘始终高于手腕\n5. 吸气，控制下放回起始位',
    commonMistakes: '1. 提得过高（超过胸口）导致肩峰撞击\n2. 用手臂硬拉而非肘部引导\n3. 耸肩、身体晃动借力\n4. 手腕弯曲受压',
    tips: '练中束和上斜方的经典动作，但肩关节活动度差的人容易撞肩——提到胸口即停，肩不适就换成侧平举或器械侧平举'
  },
  {
    id: 'wall-angel',
    name: '靠墙天使',
    category: 'shoulder-rear',
    isMachine: false,
    targetMuscle: '斜方肌中下、菱形肌、肩袖（体态矫正）',
    instructions: '1. 背靠墙站立，后脑勺、上背、臀部贴墙，腰部与墙一掌距离\n2. 双臂侧平举贴墙，手肘90度，手背贴墙\n3. 呼气，双臂沿墙面向上滑动至伸直（尽量不离开墙）\n4. 吸气，控制沿墙滑回起始位\n5. 重复8-12次，全程保持贴墙',
    commonMistakes: '1. 腰部完全贴死或过度拱起\n2. 手臂/手肘离开墙面\n3. 耸肩\n4. 幅度不够只动一小段',
    tips: '经典的圆肩驼背矫正动作，练前热身或久坐后都能做。贴不住墙说明胸椎和肩活动度受限，幅度小一点没关系，坚持几周会改善'
  },

  // ---- 背 ----
  {
    id: 'pull-up',
    name: '引体向上（自重）',
    category: 'back',
    isMachine: false,
    targetMuscle: '背阔肌、大圆肌、二头',
    instructions: '1. 双手宽握单杠，握距略宽于肩，身体自然悬垂\n2. 肩胛先下沉收紧，核心绷紧，双腿可交叉\n3. 呼气，用背的力量将身体拉起，下巴过杠\n4. 顶峰收缩1秒，感受背阔肌夹紧\n5. 吸气，控制下放至手臂接近伸直，不要自由落体',
    commonMistakes: '1. 用二头猛拉、背没参与\n2. 身体前后摆动借力（kip）\n3. 半程只拉一半\n4. 下放失控自由落体',
    tips: '拉不起来先做辅助机引体或弹力带辅助，目标是标准自重8次。握距越宽越练背阔宽度，肩不适改对握'
  },
  {
    id: 'straight-arm-pulldown',
    recommendedWeightKg: 15, // 配重（建议起始）
    name: '直臂下压',
    category: 'back',
    isMachine: true,
    targetMuscle: '背阔肌、大圆肌、三头长头',
    instructions: '1. 面对高位滑轮，双手与肩同宽正握横杆，手臂伸直\n2. 屈髋略俯身，肩胛下沉，核心收紧\n3. 呼气，保持手臂伸直将杆沿弧线压至大腿前\n4. 顶峰收缩1秒，想象把肘插进后裤袋\n5. 吸气，控制回放至略高于肩，不要回弹',
    commonMistakes: '1. 手肘弯曲变成下压（练到三头）\n2. 用身体后仰借力\n3. 回放过快、配重片砸落\n4. 耸肩',
    tips: '这是找到"背阔肌发力感"的最佳孤立动作，练背前用它热身激活，之后划船/下拉时背的参与度明显变高'
  },
  {
    id: 't-bar-row',
    recommendedWeightKg: 20, // 杠片总重（建议起始）
    name: 'T杠划船',
    category: 'back',
    isMachine: true,
    targetMuscle: '背阔肌、斜方肌中下、菱形肌、竖脊肌',
    instructions: '1. 站在T杠机上，屈髋俯身约45度，胸口朝下握住把手\n2. 背部平直，核心绷紧，手臂自然下垂\n3. 呼气，将把手拉向腹部，肩胛骨后收夹紧\n4. 顶峰收缩1秒\n5. 吸气，控制下放至背部有拉伸感，不要弯腰',
    commonMistakes: '1. 弯腰弓背（下背风险）\n2. 身体上下晃动借力\n3. 耸肩\n4. 拉得太高到胸口',
    tips: '比杠铃划船更稳、能上更大重量，胸贴垫的版本对下背更友好。核心绷紧、背部平直是安全底线'
  },
  {
    id: 'chest-supported-row',
    recommendedWeightKg: 25, // 配重（建议起始）
    name: '器械胸托划船',
    category: 'back',
    isMachine: true,
    targetMuscle: '背阔肌、斜方肌中下、菱形肌',
    instructions: '1. 坐入划船机，胸口贴住胸垫，双手对握把手\n2. 肩胛自然前送，背部平直\n3. 呼气，将把手拉向腹部，肩胛骨后收夹紧\n4. 顶峰收缩1秒，想象肩胛间夹一支笔\n5. 吸气，控制还原至背部有拉伸感',
    commonMistakes: '1. 胸口离开胸垫后仰借力\n2. 耸肩\n3. 拉太高到胸口\n4. 还原时完全放松失去张力',
    tips: '胸垫支撑让下背零压力，是背部堆重量最安全的划船。和坐姿绳索划船互补，一个稳一个活动度大'
  },
  {
    id: 'dumbbell-pullover',
    recommendedWeightKg: 8, // 单边（建议起始）
    name: '哑铃仰卧上拉',
    category: 'back',
    isMachine: false,
    targetMuscle: '背阔肌、胸廓、大圆肌',
    instructions: '1. 横躺在平凳上，上背和肩贴凳，双手托住哑铃一端举于胸口上方\n2. 微屈手肘固定角度，核心收紧\n3. 吸气，沿弧线将哑铃向头后方下放，感受背阔和胸廓拉伸\n4. 拉伸到极限停1秒（不要强行下压）\n5. 呼气，用背的力量拉回胸口上方',
    commonMistakes: '1. 手肘角度乱变变成臂屈伸\n2. 下放过深导致肩不适\n3. 腰部过度反弓\n4. 重量过大动作失控',
    tips: '扩胸廓的经典动作，对呼吸和胸椎活动度也有帮助。轻重量找"腋下两侧被拉开"的感觉，比上重量重要'
  },
  {
    id: 'hyperextension',
    name: '山羊挺身（罗马椅）',
    category: 'back',
    isMachine: true,
    targetMuscle: '竖脊肌、臀大肌、腘绳肌',
    instructions: '1. 调整罗马椅高度至髋部贴垫、双脚固定\n2. 双手交叉抱胸或置于头后，躯干自然下垂\n3. 呼气，用下背和臀的力量将躯干抬起至与腿成一直线\n4. 顶端停1秒，不要过度后仰\n5. 吸气，控制下放至有拉伸感，不要弯腰下坠',
    commonMistakes: '1. 抬得过高过度后仰（腰椎挤压）\n2. 用惯性甩起\n3. 弯腰下坠失控\n4. 髋部位置调错导致动作幅度受限',
    tips: '强化下背和臀链，对久坐腰酸有帮助。到与腿成一直线即停，不必追求大幅后仰；进阶可抱杠片'
  },

  // ---- 二头 ----
  {
    id: 'hammer-curl',
    recommendedWeightKg: 8, // 单边（建议起始）
    name: '锤式弯举',
    category: 'biceps',
    isMachine: false,
    targetMuscle: '肱肌、肱桡肌、肱二头肌',
    instructions: '1. 站姿，双手对握哑铃垂于体侧（掌心相对）\n2. 大臂贴紧体侧，肘部固定\n3. 呼气，弯举至小臂接近垂直\n4. 顶峰收缩1秒\n5. 吸气，控制下放至手臂接近伸直',
    commonMistakes: '1. 大臂前后摆动借力\n2. 身体后仰\n3. 下放不完全\n4. 用爆发力甩起',
    tips: '对握让肱肌和肱桡肌参与更多，手臂显粗的关键。手腕不适的人做这个比普通弯举舒服'
  },
  {
    id: 'preacher-curl',
    recommendedWeightKg: 10, // 单边/杆重（建议起始）
    name: '牧师凳弯举',
    category: 'biceps',
    isMachine: false,
    targetMuscle: '肱二头肌（长头、肌峰）',
    instructions: '1. 坐在牧师凳上，胸口和腋下贴住斜板，双手与肩同宽握杆\n2. 大臂完全贴实斜板，手肘不要翘起\n3. 呼气，弯举至前臂接近垂直\n4. 顶峰收缩1秒\n5. 吸气，控制下放至手臂接近伸直（斜板托着没有借力空间）',
    commonMistakes: '1. 大臂离开斜板借力\n2. 下放太快失控（这个动作离心风险高）\n3. 重量过大导致手肘过伸\n4. 肩膀前伸离开板面',
    tips: '斜板锁死了借力空间，是孤立二头的王牌。重量要比站姿弯举轻很多，下放一定要慢——二头肌峰靠离心练出来'
  },
  {
    id: 'incline-dumbbell-curl',
    recommendedWeightKg: 6, // 单边（建议起始）
    name: '上斜哑铃弯举',
    category: 'biceps',
    isMachine: false,
    targetMuscle: '肱二头肌长头',
    instructions: '1. 上斜凳约45-60度，背靠凳坐好，双手持哑铃自然下垂\n2. 大臂垂直地面，掌心朝前\n3. 呼气，弯举至小臂接近垂直\n4. 顶峰收缩1秒\n5. 吸气，控制下放至完全伸直，感受长头拉伸',
    commonMistakes: '1. 大臂前移借力\n2. 身体离开靠垫\n3. 下放不完全\n4. 重量过大导致动作变形',
    tips: '手臂自然下垂让长头处于最长拉伸位，是练"肌峰"最好的弯举之一。轻重量、底部停顿是诀窍'
  },

  // ---- 三头 ----
  {
    id: 'skull-crusher',
    recommendedWeightKg: 10, // 杆重（建议起始）
    name: '仰卧杠铃臂屈伸（碎颅者）',
    category: 'triceps',
    isMachine: false,
    targetMuscle: '肱三头肌（长头为主）',
    instructions: '1. 仰卧平凳，双手略窄于肩握杆（曲杆更护腕），举于胸口上方\n2. 大臂固定在略朝头后的角度，手肘朝上\n3. 吸气，弯曲手肘将杆下放至额头/头顶上方\n4. 呼气，三头发力伸直手臂回起始位\n5. 全程大臂角度不变',
    commonMistakes: '1. 大臂前后摆动借力\n2. 手肘向外张开\n3. 下放过低砸到额头\n4. 重量过大手肘代偿',
    tips: '练三头体积的王牌，大臂朝头后一点能拉长长头、刺激更深。手肘不适改绳索过顶屈伸'
  },
  {
    id: 'close-grip-bench-press',
    recommendedWeightKg: 20, // 杆+片总重（建议起始）
    name: '窄距卧推',
    category: 'triceps',
    isMachine: false,
    targetMuscle: '肱三头肌、胸下沿、三角肌前束',
    instructions: '1. 仰卧平凳，双手与肩同宽或略窄握杠\n2. 肩胛骨后收下沉，双脚踩实\n3. 呼气，将杠推起至手臂接近伸直\n4. 吸气，控制下放至胸口下沿（手肘贴近体侧）\n5. 全程手肘不要过度外展',
    commonMistakes: '1. 握距过窄导致手腕过度折\n2. 手肘外展变成普通卧推\n3. 下放位置太靠上到锁骨\n4. 重量过大手肘疼痛',
    tips: '三头力量的复合动作，能上重量、适合和卧推同日做辅助。手腕不适用曲杆；手肘全程贴身是与普通卧推的核心区别'
  },
  {
    id: 'dip-machine',
    recommendedWeightKg: 20, // 配重（建议起始）
    name: '坐姿器械臂屈伸',
    category: 'triceps',
    isMachine: true,
    targetMuscle: '肱三头肌',
    instructions: '1. 坐入臂屈伸机，背部贴靠垫，双手与肩同宽握把手\n2. 肩胛下沉，上臂贴紧体侧\n3. 呼气，将把手向下压至手臂接近伸直\n4. 顶峰收缩1秒\n5. 吸气，控制还原至手肘约90度',
    commonMistakes: '1. 耸肩、肩胛失控\n2. 身体前倾用体重压\n3. 手肘向外张开\n4. 还原太高肩部受压',
    tips: '比绳索下压更稳、能堆更大重量，适合三头收尾冲大重量。和绳索下压（练细节）搭配，一个主量一个主泵感'
  },

  // ---- 腿 ----
  {
    id: 'barbell-squat',
    recommendedWeightKg: 30, // 杆+片总重（建议起始）
    name: '杠铃深蹲',
    category: 'legs',
    isMachine: false,
    targetMuscle: '股四头肌、臀大肌、核心',
    instructions: '1. 杠置于斜方肌上（高杠位），双手握杠，双脚与肩同宽略外展\n2. 解锁出杠，后退两步站定，核心绷紧\n3. 吸气，屈髋屈膝下蹲至大腿与地面平行或略低\n4. 呼气，脚跟蹬地站起，膝盖与脚尖方向一致\n5. 全程背部平直，膝盖不内扣',
    commonMistakes: '1. 膝盖内扣\n2. 脚跟离地、重心前移\n3. 弯腰弓背（下背危险）\n4. 下蹲时髋部先塌（屁股眨眼）',
    tips: '下肢动作之王，务必先空杆打磨姿势再加重。有安全架就用安全架；腰不适或动作不稳先用史密斯机/哈克深蹲过渡'
  },
  {
    id: 'romanian-deadlift',
    recommendedWeightKg: 30, // 杆+片总重（建议起始）
    name: '罗马尼亚硬拉',
    category: 'legs',
    isMachine: false,
    targetMuscle: '腘绳肌、臀大肌、竖脊肌',
    instructions: '1. 站姿，双手与肩同宽正握杠铃垂于体前\n2. 微屈膝锁定角度，肩胛收紧\n3. 吸气，屈髋将臀部向后送，杠沿大腿下滑至膝盖下方\n4. 感受腘绳肌拉伸，呼气，臀部向前推站直\n5. 全程背部平直，杠贴近身体',
    commonMistakes: '1. 弯腰弓背（最大风险点）\n2. 屈膝过多变成普通硬拉\n3. 杠远离身体、腰部压力大\n4. 用腰起身而不是臀部前推',
    tips: '练臀腿后侧链的王牌。核心是"髋铰链"——屁股往后推而不是往下坐；柔韧性不够下到小腿即可，背部平直永远优先于幅度'
  },
  {
    id: 'conventional-deadlift',
    recommendedWeightKg: 40, // 杆+片总重（建议起始）
    name: '杠铃硬拉',
    category: 'legs',
    isMachine: false,
    targetMuscle: '臀大肌、腘绳肌、竖脊肌、背阔肌、斜方肌',
    instructions: '1. 杠铃在脚中段上方，双脚与髋同宽，屈髋下蹲握杠（略宽于肩）\n2. 背部平直、 chest up，肩在杠正上方，核心绷紧\n3. 呼气，脚跟蹬地，髋和肩同时上升，杠贴腿拉起\n4. 站直后臀部收紧，不要过度后仰\n5. 吸气，屈髋控制下放回地面，背部全程平直',
    commonMistakes: '1. 弯腰弓背起杠\n2. 先抬臀后抬肩（变成直腿硬拉）\n3. 杠远离身体、腰部代偿\n4. 锁定时过度后仰挤压腰椎',
    tips: '全身力量之王，但技术门槛高——先用罗马尼亚硬拉和山羊挺身打基础，或空杆/轻杆练髋铰链。有人保护或轻重量起步，腰有任何不适立即停'
  },
  {
    id: 'bulgarian-split-squat',
    recommendedWeightKg: 8, // 双手持总重（建议起始）
    name: '保加利亚分腿蹲',
    category: 'legs',
    isMachine: false,
    targetMuscle: '股四头肌、臀大肌、髋稳定肌群',
    instructions: '1. 背对平凳站立，一脚脚背搭在凳面上，前脚距凳约一步\n2. 双手持哑铃垂于体侧，躯干略前倾、核心收紧\n3. 吸气，垂直下蹲至前腿大腿与地面平行\n4. 呼气，前脚跟蹬地站起\n5. 全程膝盖对准脚尖，后腿只做平衡',
    commonMistakes: '1. 前膝内扣\n2. 站距太近膝盖压力大\n3. 后脚搭凳位置太近导致前膝过冲\n4. 躯干完全直立重心不稳',
    tips: '单腿训练王牌，纠正左右腿力量差，对臀的刺激比双腿深蹲还深。先徒手找平衡再加哑铃，这个动作"轻重量就很累"'
  },
  {
    id: 'walking-lunge',
    recommendedWeightKg: 8, // 双手持总重（建议起始）
    name: '弓箭步走',
    category: 'legs',
    isMachine: false,
    targetMuscle: '股四头肌、臀大肌、髋稳定肌群',
    instructions: '1. 站姿，双手持哑铃垂于体侧（或徒手）\n2. 向前迈一大步，前脚掌先着地过渡到全脚掌\n3. 吸气，垂直下蹲至前后膝都约90度，后膝接近地面\n4. 呼气，前脚跟发力蹬起，后脚向前迈出下一步\n5. 全程躯干直立，核心收紧',
    commonMistakes: '1. 步幅太小、前膝超过脚尖太多\n2. 身体左右摇晃\n3. 后膝砸地\n4. 弯腰驼背',
    tips: '动态单腿动作，练腿的同时练协调和心肺。场地不够可以原地交替弓步；下蹲时想象"垂直往下坐"而不是"往前冲"'
  },
  {
    id: 'glute-bridge',
    name: '臀桥（自重）',
    category: 'legs',
    isMachine: false,
    targetMuscle: '臀大肌、腘绳肌（体态矫正）',
    instructions: '1. 仰卧屈膝，双脚与髋同宽踩实，双臂放体侧\n2. 核心收紧，肋骨下沉不要挺起\n3. 呼气，臀部发力将髋顶起至肩-髋-膝成一直线\n4. 顶端用力夹紧臀部停1-2秒\n5. 吸气，控制下放但臀不完全放松',
    commonMistakes: '1. 用腰顶起（肋骨外翻、腰酸）\n2. 顶得过高腰椎过伸\n3. 脚跟太远变成腘绳肌主导\n4. 顶端没有夹紧臀部',
    tips: '久坐族必练：激活沉睡的臀部、改善骨盆前倾。顶峰夹紧2秒比次数重要；能轻松做15次后进阶杠铃臀推'
  },
  {
    id: 'hip-thrust',
    recommendedWeightKg: 30, // 杆+片总重（建议起始）
    name: '杠铃臀推',
    category: 'legs',
    isMachine: false,
    targetMuscle: '臀大肌',
    instructions: '1. 上背靠在平凳边缘，杠铃置于髋部（垫杠铃垫护髋）\n2. 双脚与肩同宽踩实，下巴微收\n3. 呼气，臀部发力将杠顶起至躯干与大腿成一直线\n4. 顶端全力夹紧臀部停1-2秒\n5. 吸气，控制下放至臀接近地面（不完全放松）',
    commonMistakes: '1. 用腰顶起、肋骨外翻\n2. 脚距太宽或太远\n3. 顶端过度挺腰后仰\n4. 下放太快失控',
    tips: '臀部堆重量的最佳动作（比深蹲更孤立臀）。凳高以肩胛下角靠凳为准；和臀桥互补——臀桥激活、臀推上量'
  },
  {
    id: 'glute-kickback-machine',
    recommendedWeightKg: 15, // 配重（建议起始）
    name: '器械后踢腿（臀部训练机）',
    category: 'legs',
    isMachine: true,
    targetMuscle: '臀大肌',
    instructions: '1. 面对器械站立，胸口贴垫，双手握把手\n2. 单腿脚跟抵住踢腿挡板，支撑腿微屈\n3. 呼气，用臀部力量将腿向后上方踢出\n4. 顶端夹紧臀部停1秒\n5. 吸气，控制还原，膝盖不触底保持张力',
    commonMistakes: '1. 腰部反弓借力\n2. 踢得过高导致骨盆翻转\n3. 用腿后甩惯性\n4. 躯干离开胸垫',
    tips: '器械轨迹固定，是练臀最安全的孤立动作之一。"腰不动、只动髋"是核心要领，重量轻一点、顶端停顿长一点'
  },
  {
    id: 'hip-abductor-machine',
    recommendedWeightKg: 20, // 配重（建议起始）
    name: '坐姿髋外展机（大腿外展）',
    category: 'legs',
    isMachine: true,
    targetMuscle: '臀中肌、阔筋膜张肌',
    instructions: '1. 坐入外展机，背部贴靠垫，双腿内侧贴住挡板\n2. 核心收紧，双手握把手\n3. 呼气，双腿向两侧推开至略超髋宽\n4. 顶端停1秒，感受臀侧收紧\n5. 吸气，控制合拢，配重片不完全落底',
    commonMistakes: '1. 身体前倾借力\n2. 合拢时完全放松失去张力\n3. 重量过大靠身体晃动推\n4. 只用腿不用臀侧发力',
    tips: '练臀中肌（臀部侧面），对膝盖稳定和"臀凹陷"改善有帮助。深蹲后做3-4组收尾，轻重量多次数效果好'
  },
  {
    id: 'hip-adductor-machine',
    recommendedWeightKg: 20, // 配重（建议起始）
    name: '坐姿髋内收机（大腿内收）',
    category: 'legs',
    isMachine: true,
    targetMuscle: '大腿内收肌群',
    instructions: '1. 坐入内收机，双腿外侧贴住挡板，背部贴靠垫\n2. 核心收紧，上身稳定\n3. 呼气，双腿向内夹拢至靠拢\n4. 顶端停1秒，感受大腿内侧收紧\n5. 吸气，控制打开，配重片不完全落底',
    commonMistakes: '1. 用惯性快速开合\n2. 身体前后晃\n3. 重量过大动作变形\n4. 打开过大拉伤内侧',
    tips: '内收肌群常被忽略，但对骨盆稳定很重要。和外展机配对做（内:外≈2:3 或 1:1），膝内侧不适的人更该练'
  },
  {
    id: 'standing-calf-raise',
    recommendedWeightKg: 20, // 配重（建议起始）
    name: '站姿提踵（提踵机）',
    category: 'legs',
    isMachine: true,
    targetMuscle: '腓肠肌、比目鱼肌',
    instructions: '1. 站上提踵机，肩顶软垫，前脚掌踩踏板、脚跟悬空\n2. 膝盖伸直（不锁死），核心收紧\n3. 呼气，用前脚掌将脚跟尽可能踮高\n4. 顶端停1秒，充分收缩小腿\n5. 吸气，控制下放到脚跟低于踏板，感受小腿拉伸',
    commonMistakes: '1. 屈膝借力变成比目鱼肌主导\n2. 只做半程、踮不高\n3. 下放太快没有拉伸\n4. 脚掌位置太靠里或太靠外',
    tips: '小腿是"次数肌"，全程幅度+顶端停顿比大重量重要。每组12-15次，下放拉伸到底；没提踵机可站台阶上做'
  },
  {
    id: 'step-up',
    name: '登阶训练（跳箱/平凳）',
    category: 'legs',
    isMachine: false,
    targetMuscle: '股四头肌、臀大肌',
    instructions: '1. 面对高度约膝盖下方的跳箱/平凳站立\n2. 单脚全脚掌踩上箱面，躯干略前倾\n3. 呼气，踩箱腿发力将身体蹬起站上箱\n4. 站稳后控制下放回地面（不要直接跳下）\n5. 一侧完成指定次数再换腿',
    commonMistakes: '1. 蹬地腿借力猛跳上去\n2. 箱子太高导致膝盖过度前冲\n3. 下落失控砸地\n4. 躯干后仰重心不稳',
    tips: '功能性很强的单腿动作，练臀腿还练平衡。箱高以踩上去大腿约平行地面为准；手持哑铃可加负重'
  },

  // ---- 核心 / 体态矫正 ----
  {
    id: 'dead-bug',
    name: '死虫式',
    category: 'core',
    isMachine: false,
    targetMuscle: '腹横肌、核心稳定（体态矫正）',
    instructions: '1. 仰卧，双臂垂直上举，双腿屈膝90度抬起（大腿垂直地面）\n2. 下背贴紧地面（腰与床面之间没有空隙）\n3. 呼气，缓慢伸出对侧手臂和腿（右手+左腿），接近地面但不触地\n4. 吸气，收回换另一侧，全程下背始终贴地\n5. 左右交替8-12次为一组',
    commonMistakes: '1. 下背拱起离开地面（腰酸的直接原因）\n2. 动作太快靠惯性\n3. 手腿下放过低导致腰代偿\n4. 憋气，没有配合呼吸',
    tips: '核心稳定的黄金动作，对腰背不适和骨盆前倾都友好。"下背贴地"是唯一标准——贴不住就把手脚伸小一点，宁可幅度小也不要腰离地'
  },
  {
    id: 'bird-dog',
    name: '鸟狗式',
    category: 'core',
    isMachine: false,
    targetMuscle: '核心稳定、臀大肌、竖脊肌（体态矫正）',
    instructions: '1. 四点跪姿，手在肩正下方、膝在髋正下方，背部平直\n2. 核心收紧，骨盆保持中立（不塌腰不撅臀）\n3. 呼气，同时伸出对侧手臂和腿（左手+右腿）至与躯干成一直线\n4. 顶端停1-2秒，保持骨盆不晃\n5. 吸气，收回换对侧，左右交替8-12次',
    commonMistakes: '1. 塌腰或撅臀\n2. 伸出时身体向一侧翻转\n3. 抬得过高导致腰反弓\n4. 动作太快失去控制',
    tips: '和死虫式一仰一跪，同为脊柱稳定的经典康复动作。重点是"稳"不是"高"——手脚抬到与躯干平齐即可，能端水不洒才算做到位'
  },
  {
    id: 'side-plank',
    recommendedSeconds: 30, // 计时动作（建议起始秒数，单侧）
    special: 'seconds', // 计时标记：reps 列存秒数
    name: '侧平板支撑',
    category: 'core',
    isMachine: false,
    targetMuscle: '腹斜肌、腰方肌、臀中肌',
    instructions: '1. 侧卧，肘在肩正下方，双腿伸直叠放\n2. 呼气，将髋部顶起，身体从头到脚成一条直线\n3. 保持自然呼吸，坚持目标时间\n4. 换另一侧重复相同时间\n5. 腰部下沉就立即结束本组',
    commonMistakes: '1. 髋部下沉或撅臀\n2. 身体前后倾倒\n3. 耸肩、颈部紧张\n4. 憋气硬撑',
    tips: '补上平板支撑练不到的侧向稳定，对腰两侧线条和骨盆稳定有帮助。左右各30秒起步，动作变形就停——质量比时长重要'
  },
  {
    id: 'ab-wheel-rollback',
    name: '健腹轮（腹肌轮）',
    category: 'core',
    isMachine: false,
    targetMuscle: '腹直肌、腹横肌、背阔肌',
    instructions: '1. 双膝跪地，双手与肩同宽握轮，核心预先收紧\n2. 呼气，轮子向前滚出，髋部跟随伸展\n3. 滚至躯干接近伸直、腹部有强烈收紧感即停\n4. 呼气收腹，将轮子拉回膝盖上方\n5. 全程下背不塌陷',
    commonMistakes: '1. 下背塌陷（腰痛根源）\n2. 只滚手臂不用核心\n3. 幅度贪多导致失控\n4. 回拉时先抬臀借力',
    tips: '核心抗伸展的高阶动作。新手先从"只滚小半程"开始，下背能贴住不塌再逐步加大幅度；塌腰立刻停，这个动作腰伤风险高'
  },
  {
    id: 'cable-woodchop',
    recommendedWeightKg: 10, // 配重（建议起始）
    name: '绳索伐木（高位斜砍）',
    category: 'core',
    isMachine: true,
    targetMuscle: '腹斜肌、核心抗旋（体态矫正）',
    instructions: '1. 滑轮调至高位，双手握把手站在侧方，手臂伸直\n2. 双脚与肩同宽，核心收紧，骨盆朝前\n3. 呼气，用腹斜肌带动手臂从高处斜向砍到对侧髋前\n4. 控制回放，躯干和骨盆不要跟着转\n5. 一侧完成次数再换边',
    commonMistakes: '1. 靠转身甩动而不是腹斜肌发力\n2. 手臂弯曲变成拉的动作\n3. 骨盆跟着旋转\n4. 重量过大动作失控',
    tips: '旋转发力是日常和运动的基础模式。重量轻一点、砍到顶点收紧腹斜肌停1秒，比大重量猛甩有效得多'
  },
  {
    id: 'pallof-press',
    recommendedWeightKg: 10, // 配重（建议起始）
    name: '绳索抗旋平推（Pallof 推举）',
    category: 'core',
    isMachine: true,
    targetMuscle: '核心抗旋稳定、腹斜肌（体态矫正）',
    instructions: '1. 侧对滑轮，滑轮调至胸口高度，双手握把手于胸前\n2. 双脚与肩同宽，核心和臀部收紧，身体站直\n3. 呼气，双手沿直线向前推出至手臂伸直\n4. 停1-2秒，抵抗绳索把身体拉转的力\n5. 吸气，控制收回胸前，再重复',
    commonMistakes: '1. 身体被绳索拉转（核心没收紧）\n2. 耸肩、身体前倾\n3. 推出时骨盆偏移\n4. 重量过大无法保持中立',
    tips: '抗旋是核心最容易被忽略的功能，对脊柱保护极重要。这个动作"纹丝不动"就是成功——重量以推出去身体不晃为准'
  },
  {
    id: 'wall-rib-close',
    name: '靠墙收肋呼吸（肋骨外翻矫正）',
    category: 'core',
    isMachine: false,
    targetMuscle: '腹横肌、肋骨下沉控制（体态矫正）',
    instructions: '1. 背靠墙站立，后脑勺、上背、臀部贴墙，双脚离墙约一脚距离\n2. 双手食指放在下肋两侧，肩膀放松下沉\n3. 用鼻子吸气，感觉肋骨向两侧扩张（手能感到肋骨推开）\n4. 缓慢用嘴呼气，把肋骨向下向内收（下肋贴向骨盆方向），最后保持收肋状态2-3秒再吸气\n5. 重复8-10次呼吸为一组，每天2-3组',
    commonMistakes: '1. 呼气时耸肩、肋骨反而挺起\n2. 收肋时弯腰驼背（只动脊柱不动肋骨）\n3. 憋气做，没有配合呼吸节奏\n4. 腰完全贴死墙（应保留自然腰弧，一掌距离）',
    tips: '改善肋骨外翻的核心是"呼气末端把肋骨沉下来"的控制能力，不是蛮力。站立位做熟练后，可进阶到仰卧屈膝位（90-90呼吸）感受更强；久坐含胸人群也适合'
  },

  // ============ 扩充：热身与体态活动度（v1.9.0）============
  {
    id: 'cat-cow',
    name: '猫牛伸展',
    category: 'warmup',
    isMachine: false,
    targetMuscle: '脊柱活动度、核心（体态矫正）',
    instructions: '1. 四点跪姿，手在肩正下方、膝在髋正下方\n2. 吸气，塌腰抬头，胸口向前推（牛式）\n3. 呼气，拱背低头，下巴找胸口，肩胛推开（猫式）\n4. 缓慢交替，配合呼吸节奏\n5. 重复8-12次',
    commonMistakes: '1. 动作太快变成甩背\n2. 只动腰不动胸椎\n3. 手臂或大腿位置不稳\n4. 憋气',
    tips: '最经典的脊柱热身，练前做两组把整条脊柱活动开；久坐后做也能立刻缓解腰背僵硬'
  },
  {
    id: 'open-book-rotation',
    name: '开书式胸椎旋转',
    category: 'warmup',
    isMachine: false,
    targetMuscle: '胸椎旋转、肩胸活动度（体态矫正）',
    instructions: '1. 侧卧屈膝约90度，双手前伸叠放，头枕在下侧手臂上\n2. 上侧手放在胸前地面，核心微收\n3. 呼气，上侧手沿弧线向身后打开，眼睛跟着手走\n4. 转到胸椎有拉伸感的极限停1秒\n5. 吸气还原，一侧8-10次后换边',
    commonMistakes: '1. 只转肩不转胸椎（腰在转）\n2. 屈膝抬起离开地面\n3. 转太快靠惯性\n4. 呼吸配合错乱',
    tips: '胸椎僵是圆肩驼背和肩伤的常见根源。练前做一组，肩推/卧推的活动度会明显变好；幅度以膝盖不离地为准'
  },
  {
    id: 'chin-tuck',
    name: '收下巴（头前伸矫正）',
    category: 'warmup',
    isMachine: false,
    targetMuscle: '深层颈屈肌、上颈段（体态矫正）',
    instructions: '1. 站姿或坐姿，目视前方，肩膀放松下沉\n2. 保持脸朝正前，将下巴水平向后收（做"双下巴"动作）\n3. 感觉后颈被拉长，停3-5秒\n4. 缓慢放松回原位\n5. 重复10-15次为一组',
    commonMistakes: '1. 低头（变成点头而不是水平后收）\n2. 耸肩借力\n3. 收得太用力导致不适\n4. 动作太快没有停顿',
    tips: '头前伸（乌龟颈）的矫正王牌，久坐办公后随时能做。关键是"水平平移"而非低头；每天多组，几周后侧面体态会改善'
  }
]

/**
 * 计时动作 id 集合（如平板支撑）：这类动作 training_logs 的 reps 列实际存秒数。
 * 导出/导入/AI 同步都按此判断该用 seconds 还是 weightKg+reps 表意，统一在此定义避免多处重复构建。
 */
export const TIMED_EXERCISE_IDS = new Set(
  SEED_EXERCISES.filter(e => e.special === 'seconds').map(e => e.id)
)

// 内置动作 id 集合：导入时防碰撞（文件里的自定义动作不得顶替内置 id）+ store 层"内置不可改删"防御共用
export const SEED_ID_SET = new Set(SEED_EXERCISES.map(e => e.id))

// 旧库/旧导出文件的粗分类（v1.9.0 细分前只有 chest/shoulder）→ 读侧归一到新细分。
// 不做数据迁移（迁移铁律：别动用户数据），加载与导出共用本映射，写出去的自然也是新值；
// 兜底语义 chest→中胸、shoulder→肩前束，细分不准的自定义动作可在编辑面板里改
const LEGACY_CATEGORY_MAP = { chest: 'chest-mid', shoulder: 'shoulder-front' }

/**
 * exercises 表行 → 内存动作对象。
 * store 加载与导出走同一映射，snake→camel 只在这里发生一次，避免两处字段漂移。
 */
export function mapExerciseRow(r) {
  return {
    id: r.id,
    name: r.name,
    category: LEGACY_CATEGORY_MAP[r.category] || r.category,
    isMachine: !!r.is_machine,
    targetMuscle: r.target_muscle || '',
    instructions: r.instructions || '',
    commonMistakes: r.common_mistakes || '',
    tips: r.tips || '',
    recommendedWeightKg: r.recommended_weight_kg ?? null,
    recommendedSeconds: r.recommended_seconds ?? null,
    special: r.special || null,
    videoUrl: r.video_url || '',
    imageAssetPath: r.image_asset_path || ''
  }
}

/**
 * 用「内置 + 自定义」全量动作重建计时集合。
 * 为什么原地 clear/add 而不是返回新 Set：export/import/aiCoach 三个模块 import 的是
 * 同一个 TIMED_EXERCISE_IDS 引用，换对象会让它们手里的旧引用失效；原地重建则消费方零改动。
 * 必须在自定义动作加载/增删/导入之后调用，否则自定义计时动作会被当成负重动作处理（秒数写进 reps 的语义丢失）。
 */
export function syncTimedExerciseIds(allExercises) {
  TIMED_EXERCISE_IDS.clear()
  for (const e of allExercises) {
    if (e.special === 'seconds') TIMED_EXERCISE_IDS.add(e.id)
  }
}

// PPL 三分化训练计划
// dayType: push / pull / legs
export const SEED_WORKOUT_PLAN = [
  {
    dayType: 'push',
    label: 'Push · 推日',
    description: '胸 + 肩前中束 + 三头',
    exercises: [
      { exerciseId: 'stick-shoulder-pass', targetSets: 2, targetRepsMin: 8, targetRepsMax: 12, restSeconds: 30, sortOrder: 0 },
      { exerciseId: 'dumbbell-shoulder-press', targetSets: 4, targetRepsMin: 10, targetRepsMax: 12, restSeconds: 90, sortOrder: 1 },
      { exerciseId: 'machine-chest-press', targetSets: 4, targetRepsMin: 12, targetRepsMax: 12, restSeconds: 90, sortOrder: 2 },
      { exerciseId: 'cable-lateral-raise', targetSets: 4, targetRepsMin: 12, targetRepsMax: 12, restSeconds: 60, sortOrder: 3 },
      { exerciseId: 'machine-fly', targetSets: 4, targetRepsMin: 12, targetRepsMax: 12, restSeconds: 60, sortOrder: 4 },
      { exerciseId: 'cable-triceps-pushdown', targetSets: 4, targetRepsMin: 12, targetRepsMax: 12, restSeconds: 60, sortOrder: 5 },
      { exerciseId: 'dumbbell-lateral-raise', targetSets: 4, targetRepsMin: 12, targetRepsMax: 15, restSeconds: 60, sortOrder: 6 }
    ]
  },
  {
    dayType: 'pull',
    label: 'Pull · 拉日',
    description: '背 + 肩后束 + 二头',
    exercises: [
      { exerciseId: 'stick-scapular-pull', targetSets: 2, targetRepsMin: 8, targetRepsMax: 12, restSeconds: 30, sortOrder: 0 },
      { exerciseId: 'wide-lat-pulldown', targetSets: 4, targetRepsMin: 12, targetRepsMax: 12, restSeconds: 90, sortOrder: 1 },
      { exerciseId: 'close-lat-pulldown', targetSets: 4, targetRepsMin: 12, targetRepsMax: 12, restSeconds: 90, sortOrder: 2 },
      { exerciseId: 'seated-cable-row', targetSets: 4, targetRepsMin: 12, targetRepsMax: 12, restSeconds: 90, sortOrder: 3 },
      { exerciseId: 'face-pull', targetSets: 4, targetRepsMin: 12, targetRepsMax: 12, restSeconds: 60, sortOrder: 4 },
      { exerciseId: 'dumbbell-curl', targetSets: 4, targetRepsMin: 12, targetRepsMax: 12, restSeconds: 60, sortOrder: 5 },
      { exerciseId: 'machine-row', targetSets: 4, targetRepsMin: 12, targetRepsMax: 12, restSeconds: 90, sortOrder: 6 },
      { exerciseId: 'assisted-pull-up', targetSets: 4, targetRepsMin: 8, targetRepsMax: 12, restSeconds: 90, sortOrder: 7 }
    ]
  },
  {
    dayType: 'legs',
    label: 'Legs+Core · 腿核日',
    description: '腿 + 核心',
    exercises: [
      { exerciseId: 'hip-swing', targetSets: 2, targetRepsMin: 10, targetRepsMax: 15, restSeconds: 30, sortOrder: 0 },
      { exerciseId: 'bodyweight-squat', targetSets: 2, targetRepsMin: 12, targetRepsMax: 15, restSeconds: 30, sortOrder: 1 },
      { exerciseId: 'leg-press', targetSets: 4, targetRepsMin: 12, targetRepsMax: 12, restSeconds: 90, sortOrder: 2 },
      { exerciseId: 'prone-leg-curl', targetSets: 4, targetRepsMin: 12, targetRepsMax: 12, restSeconds: 60, sortOrder: 3 },
      { exerciseId: 'leg-extension', targetSets: 4, targetRepsMin: 12, targetRepsMax: 12, restSeconds: 60, sortOrder: 4 },
      { exerciseId: 'seated-calf-raise', targetSets: 4, targetRepsMin: 15, targetRepsMax: 15, restSeconds: 60, sortOrder: 5 },
      { exerciseId: 'crunch-machine', targetSets: 4, targetRepsMin: 15, targetRepsMax: 15, restSeconds: 45, sortOrder: 6 },
      { exerciseId: 'machine-leg-raise', targetSets: 3, targetRepsMin: 12, targetRepsMax: 15, restSeconds: 45, sortOrder: 7 },
      { exerciseId: 'seated-torso-rotation', targetSets: 3, targetRepsMin: 15, targetRepsMax: 15, restSeconds: 45, sortOrder: 8 },
      { exerciseId: 'cable-crunch', targetSets: 4, targetRepsMin: 15, targetRepsMax: 15, restSeconds: 45, sortOrder: 9 },
      { exerciseId: 'machine-crunch-lower', targetSets: 4, targetRepsMin: 12, targetRepsMax: 15, restSeconds: 45, sortOrder: 10 }
    ]
  },
  {
    dayType: 'shoulder',
    label: 'Shoulder · 肩日',
    description: '肩中束 + 肩后束 + 体态',
    exercises: [
      { exerciseId: 'stick-shoulder-pass', targetSets: 2, targetRepsMin: 8, targetRepsMax: 12, restSeconds: 30, sortOrder: 0 },
      { exerciseId: 'machine-lateral-raise', targetSets: 4, targetRepsMin: 12, targetRepsMax: 15, restSeconds: 60, sortOrder: 1 },
      { exerciseId: 'cable-lateral-raise', targetSets: 4, targetRepsMin: 12, targetRepsMax: 15, restSeconds: 60, sortOrder: 2 },
      { exerciseId: 'machine-rear-delt-fly', targetSets: 4, targetRepsMin: 12, targetRepsMax: 15, restSeconds: 60, sortOrder: 3 },
      { exerciseId: 'face-pull', targetSets: 4, targetRepsMin: 12, targetRepsMax: 15, restSeconds: 60, sortOrder: 4 },
      { exerciseId: 'wall-angel', targetSets: 2, targetRepsMin: 10, targetRepsMax: 12, restSeconds: 45, sortOrder: 5 }
    ]
  }
]

// 日型展示信息（标签/描述为静态文案，不随计划编辑落库；计划动作以 workout_day_exercises 表为准）
export const PLAN_LABELS = SEED_WORKOUT_PLAN.reduce((acc, day) => {
  acc[day.dayType] = { label: day.label, description: day.description }
  return acc
}, {})

// PPL 练3休1 循环锚点：2026-08-11 = Push 日（本地时间）
const SCHEDULE_ANCHOR = new Date(2026, 7, 11)
// 默认周期（练三休一 PPL）。用户可配置周期（v1.3.0）：存 app_meta.schedule_cycle，
// 读不到就用这份默认——顺序即语义，导出给 stores/training.js 换算"插入休息日"所需偏移，别单独再抄一份
export const SCHEDULE_CYCLE = ['push', 'pull', 'legs', 'rest']

// 日型值域：周期槽位只能取这五种（拍板：不开放自定义日型名称/内容）
// v2.0.0 加肩日——新增日型的完整改动清单见 CLAUDE.md「日型约定」
export const CYCLE_DAY_TYPES = ['push', 'pull', 'legs', 'shoulder', 'rest']

/**
 * 校验周期配置——store 读取、设置页保存、导入文件三处共用同一判定，别各写一份。
 * 规则（拍板）：数组、长度 2-14、槽位只在四类型内、至少 1 个休日（顺延要锁休）+ 至少 1 个训练日。
 */
export function isValidScheduleCycle(arr) {
  if (!Array.isArray(arr)) return false
  if (arr.length < 2 || arr.length > 14) return false
  if (!arr.every(t => CYCLE_DAY_TYPES.includes(t))) return false
  if (!arr.includes('rest')) return false
  if (arr.every(t => t === 'rest')) return false
  return true
}

/**
 * 任意日期在周期里的槽位下标（算术取值，绝不查 indexOf——周期里同类型可重复，
 * indexOf(日型) 只返回第一个出现位，而顺延换算必须知道真实槽位，否则 restShift 会算错）。
 * @param {Date|string} date  Date 对象（本地），或本地 YYYY-MM-DD 字符串
 * @param {number} offsetDays 已顺延的天数（整体后移 offsetDays 天）
 * @param {string[]} cycle 周期数组（默认 SCHEDULE_CYCLE）
 */
export function getCycleIndex(date, offsetDays = 0, cycle = SCHEDULE_CYCLE) {
  const d = new Date(date) // 统一新建：Date 入参是拷贝（不改调用方对象），字符串入参与旧行为一致
  d.setHours(0, 0, 0, 0)
  const diffDays = Math.floor((d - SCHEDULE_ANCHOR) / (24 * 60 * 60 * 1000))
  const n = cycle.length
  return (((diffDays - offsetDays) % n) + n) % n
}

/**
 * 计算任意日期的计划类型
 * @param {Date|string} date  Date 对象（本地），或本地 YYYY-MM-DD 字符串
 * @param {number} offsetDays 已顺延的天数（整体后移 offsetDays 天）
 * @param {string[]} cycle 周期数组（缺省默认，老调用方零改动）
 */
export function getDayTypeForDate(date, offsetDays = 0, cycle = SCHEDULE_CYCLE) {
  return cycle[getCycleIndex(date, offsetDays, cycle)]
}

/**
 * 计算今天对应的 dayType
 */
export function getTodayDayType(offsetDays = 0, cycle = SCHEDULE_CYCLE) {
  return getDayTypeForDate(new Date(), offsetDays, cycle)
}

/**
 * 获取某训练日的动作列表（含动作详情）
 */
export function getWorkoutDayExercises(dayType) {
  const plan = SEED_WORKOUT_PLAN.find(p => p.dayType === dayType)
  if (!plan) return []
  return plan.exercises.map(wde => {
    const exercise = SEED_EXERCISES.find(e => e.id === wde.exerciseId)
    return { ...wde, exercise }
  })
}

/**
 * 首次初始化时把预置计划写入 workout_day_exercises（表空才写入）。
 * 此后计划以表为准，支持用户在设置页 换/增删/排序 自定义。
 * 注意：由 initDatabase 内部调用，必须传本地 db 对象（模块级 query 会重入 initDatabase）。
 */
export async function seedWorkoutDayExercises(db) {
  const res = await db.query('SELECT COUNT(*) AS n FROM workout_day_exercises', [])
  if ((res.values?.[0]?.n || 0) > 0) return
  for (const day of SEED_WORKOUT_PLAN) {
    for (const slot of day.exercises) {
      const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
      await db.run(
        `INSERT INTO workout_day_exercises (id, day_type, exercise_id, target_sets, target_reps_min, target_reps_max, rest_seconds, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [id, day.dayType, slot.exerciseId, slot.targetSets, slot.targetRepsMin, slot.targetRepsMax, slot.restSeconds, slot.sortOrder]
      )
    }
  }
}
