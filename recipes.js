/**
 * 私房菜谱初始数据
 * 说明：
 * 1. 每道菜包含 id、name、category、image、time、difficulty、servings、tags、description、ingredients、steps、tips
 * 2. ingredients 每项包含 { name: '原料名', amount: '用量', group: '主料' | '辅料' | '调料' }
 * 3. 尽量保持同类原料名称统一（例如统一用“西红柿”“牛腩”“土豆”“鸡蛋”），这样「按原料找菜」的匹配会最准确。
 * 4. 你也可以直接在网页中录入/修改菜谱，然后点击「管理 -> 导出 recipes.js」覆盖本文件实现永久保存。
 */
window.INITIAL_RECIPES = [
  {
    id: 'tomato-potato-beef',
    name: '西红柿土豆牛腩',
    category: '主菜',
    image: 'images/fanqieniunan.svg',
    time: '60分钟',
    difficulty: '适中',
    servings: '3-4人份',
    tags: ['酸甜浓郁', '超级下饭', '炖菜'],
    description: '软烂入味的牛腩裹满酸甜浓郁的番茄浓汤，土豆吸足肉香绵密起沙，连汤汁都能拌两碗大米饭。',
    ingredients: [
      { name: '牛肉', amount: '500g', group: '主料' },
      { name: '西红柿', amount: '3个', group: '主料' },
      { name: '土豆', amount: '2个', group: '主料' },
      { name: '洋葱', amount: '半个', group: '辅料' },
      { name: '生姜', amount: '4片', group: '辅料' },
      { name: '大蒜', amount: '4瓣', group: '辅料' },
      { name: '八角', amount: '1颗', group: '辅料' },
      { name: '香叶', amount: '2片', group: '辅料' },
      { name: '小葱', amount: '2根', group: '辅料' },
      { name: '番茄酱', amount: '2勺', group: '调料' },
      { name: '生抽', amount: '2勺', group: '调料' },
      { name: '料酒', amount: '2勺', group: '调料' },
      { name: '冰糖', amount: '6颗', group: '调料' },
      { name: '盐', amount: '适量', group: '调料' },
      { name: '食用油', amount: '适量', group: '调料' }
    ],
    steps: [
      '牛腩切 3 厘米见方的大块，冷水下锅加姜片和 1 勺料酒，大火煮开撇净浮沫，捞出用温水洗净沥干。',
      '西红柿顶部划十字开水烫 30 秒去皮切块；土豆去皮切滚刀块泡水去淀粉；洋葱切块。',
      '热锅凉油下姜片、大蒜、洋葱炒香，放三分之二的西红柿块和番茄酱，中火炒出沙起红油。',
      '倒入牛腩翻炒上色，加生抽、1 勺料酒、冰糖、八角、香叶，倒入没过食材的开水。',
      '大火烧开后转小火加盖慢炖 40 分钟（电压力锅压 20 分钟），至牛腩软烂。',
      '加入土豆块和剩下的三分之一西红柿块，再炖 15 分钟至土豆绵软、汤汁浓稠，加盐调味，撒葱花出锅。'
    ],
    tips: '西红柿分两次下锅：第一次炒烂融进汤底，第二次最后放保留果肉感；炖牛肉一定要加热水，肉才不发柴。'
  },
  {
    id: 'shrimp-scrambled-eggs',
    name: '虾仁滑蛋',
    category: '主菜',
    image: 'images/xiarenhuadan.svg',
    time: '15分钟',
    difficulty: '简单',
    servings: '2人份',
    tags: ['快手菜', '鲜嫩', '高蛋白'],
    description: '蛋液如云朵般嫩滑湿润，颗颗弹牙的虾仁鲜甜清香，从备菜到上桌只要一刻钟，老少皆宜。',
    ingredients: [
      { name: '虾仁', amount: '200g', group: '主料' },
      { name: '鸡蛋', amount: '4个', group: '主料' },
      { name: '小葱', amount: '2根', group: '辅料' },
      { name: '生姜', amount: '2片', group: '辅料' },
      { name: '淀粉', amount: '1小勺', group: '调料' },
      { name: '料酒', amount: '1勺', group: '调料' },
      { name: '白胡椒粉', amount: '少许', group: '调料' },
      { name: '盐', amount: '适量', group: '调料' },
      { name: '食用油', amount: '适量', group: '调料' }
    ],
    steps: [
      '虾仁开背去虾线，加姜片、料酒、少许盐、白胡椒粉和半勺淀粉抓匀，腌制 10 分钟（下锅前挑出姜片）。',
      '鸡蛋打散，加入少许盐、葱花，以及半勺淀粉配 2 勺清水调成的水淀粉，充分搅匀。',
      '热锅倒油，先下虾仁中火滑炒至变红卷曲（约 8 成熟）盛出，稍微晾 20 秒。',
      '将炒好的虾仁倒入蛋液中拌匀。',
      '锅中补少许油烧至微热，转中小火倒入虾仁蛋液，等底部略微凝固时用锅铲从边缘向中心轻推。',
      '待蛋液呈 8-9 分熟、表面仍带水光感时立刻关火，利用余温盛盘即可。'
    ],
    tips: '蛋液里加一点水淀粉是滑嫩不老的秘诀；火候宁小勿大，看到蛋液微微凝固就关火装盘。'
  },
  {
    id: 'radish-beef-soup',
    name: '白萝卜牛肉汤',
    category: '主菜，汤菜',
    image: 'images/bailuobuniuroutang.svg',
    time: '70分钟',
    difficulty: '简单',
    servings: '3-4人份',
    tags: ['清甜暖胃', '原汁原味', '秋冬必喝'],
    description: '清澈鲜美的牛肉原汤配上清甜化渣的白萝卜，撒一把香菜和白胡椒粉，一口下去全身暖洋洋。',
    ingredients: [
      { name: '牛肉', amount: '500g', group: '主料' },
      { name: '白萝卜', amount: '1根', group: '主料' },
      { name: '生姜', amount: '5片', group: '辅料' },
      { name: '大葱', amount: '2段', group: '辅料' },
      { name: '香菜', amount: '2棵', group: '辅料' },
      { name: '枸杞', amount: '1小把', group: '辅料' },
      { name: '料酒', amount: '2勺', group: '调料' },
      { name: '白胡椒粉', amount: '适量', group: '调料' },
      { name: '盐', amount: '适量', group: '调料' }
    ],
    steps: [
      '牛腩切块，冷水下锅，放 2 片姜、1 段大葱和料酒，大火煮开焯水 3 分钟，捞出用温水洗净血沫。',
      '白萝卜去皮切滚刀块备用。',
      '砂锅中放牛肉、剩余姜片和大葱段，加足量开水，大火烧开转小火加盖慢炖 50 分钟。',
      '挑出葱段，倒入白萝卜块和洗净的枸杞，继续小火炖 15-20 分钟至萝卜透明软烂。',
      '出锅前加盐和白胡椒粉调味，盛碗撒上香菜末即可。'
    ],
    tips: '清炖牛肉汤不要放八角老抽等重味香料，只需姜、葱、盐和白胡椒粉就能最大程度突出牛肉和萝卜的清甜。'
  },
  {
    id: 'curry-potato-beef',
    name: '咖喱土豆牛肉',
    category: '主菜',
    image: 'images/galitudouniuniu.svg',
    time: '55分钟',
    difficulty: '简单',
    servings: '3-4人份',
    tags: ['浓香下饭', '拌饭神器', '零失败'],
    description: '金黄浓稠的日式风味咖喱裹着软嫩牛肉、绵密土豆和清甜胡萝卜，浇在热腾腾的米饭上根本停不下来。',
    ingredients: [
      { name: '牛肉', amount: '400g', group: '主料' },
      { name: '土豆', amount: '2个', group: '主料' },
      { name: '咖喱', amount: '1盒(约100g)', group: '主料' },
      { name: '胡萝卜', amount: '1根', group: '辅料' },
      { name: '洋葱', amount: '1个', group: '辅料' },
      { name: '生姜', amount: '3片', group: '辅料' },
      { name: '料酒', amount: '1勺', group: '调料' },
      { name: '食用油', amount: '适量', group: '调料' }
    ],
    steps: [
      '牛腩切小块冷水下锅加姜片料酒焯水，温水洗净沥干；洋葱切丝或块，土豆、胡萝卜去皮切滚刀块。',
      '锅中倒油，中火先把洋葱炒至发软焦香，再放入牛腩翻炒 2 分钟。',
      '加入没过牛肉的开水，大火烧开转小火炖 30 分钟至牛腩八成软烂。',
      '放入土豆块和胡萝卜块，继续炖 12-15 分钟至蔬菜熟透。',
      '关火或转最小火，放入咖喱块搅拌至完全融化，再开小火边搅边煮 3-5 分钟至汤汁浓稠顺滑即可（防止糊底）。'
    ],
    tips: '放咖喱块时一定要先关火或最小火，完全搅化后再小火咕嘟，并且勤搅拌以免土豆淀粉粘锅。'
  },
  {
    id: 'winter-melon-rib-soup',
    name: '冬瓜排骨汤',
    category: '主菜，汤菜',
    image: 'images/dongguapaigutang.svg',
    time: '50分钟',
    difficulty: '简单',
    servings: '3-4人份',
    tags: ['清爽解腻', '低脂健康', '家常靓汤'],
    description: '汤色清亮不油腻，冬瓜炖得晶莹剔透入口即化，排骨鲜香脱骨，四季都能喝的清爽家常汤。',
    ingredients: [
      { name: '排骨', amount: '500g', group: '主料' },
      { name: '冬瓜', amount: '400g', group: '主料' },
      { name: '生姜', amount: '4片', group: '辅料' },
      { name: '大葱', amount: '2段', group: '辅料' },
      { name: '香菜', amount: '1棵', group: '辅料' },
      { name: '料酒', amount: '2勺', group: '调料' },
      { name: '白胡椒粉', amount: '少许', group: '调料' },
      { name: '盐', amount: '适量', group: '调料' }
    ],
    steps: [
      '排骨清水浸泡 15 分钟去血水，冷水下锅加 2 片姜和料酒煮开，撇去浮沫后捞出温水冲净。',
      '冬瓜去皮去瓤，切成厚约 1.5 厘米的大块。',
      '砂锅中放入排骨、剩余姜片、大葱段，加足量热水，大火煮开转小火炖 35 分钟。',
      '加入冬瓜块，继续中火煮 10-12 分钟至冬瓜变透明软熟。',
      '加盐和少许白胡椒粉调味，出锅撒上香菜或葱花即可。'
    ],
    tips: '冬瓜不要切太薄，且炖的时间不宜过长，煮到边缘半透明即可关火，口感清甜不烂碎。'
  },
  {
    id: 'corn-rib-soup',
    name: '玉米土豆排骨汤',
    category: '主菜，汤菜',
    image: 'images/yumipaigutang.svg',
    time: '55分钟',
    difficulty: '简单',
    servings: '3-4人份',
    tags: ['甘甜清香', '老少皆宜', '滋补汤'],
    description: '甜玉米的自然清甜、土豆的绵密与排骨骨汤融为一体，汤鲜肉香又有饱腹感，大人小孩都抢着喝。',
    ingredients: [
      { name: '排骨', amount: '500g', group: '主料' },
      { name: '玉米', amount: '1-2根', group: '主料' },
      { name: '土豆', amount: '1个', group: '主料' },
      { name: '胡萝卜', amount: '1根', group: '辅料' },
      { name: '生姜', amount: '4片', group: '辅料' },
      { name: '大葱', amount: '2段', group: '辅料' },
      { name: '枸杞', amount: '1小把', group: '辅料' },
      { name: '料酒', amount: '2勺', group: '调料' },
      { name: '盐', amount: '适量', group: '调料' }
    ],
    steps: [
      '排骨洗净冷水下锅，放姜片和料酒大火焯水 3 分钟，撇净血沫捞出温水洗净。',
      '甜玉米剁成约 3 厘米的小段，土豆和胡萝卜去皮切滚刀块（土豆稍微切大块些不易煮散）。',
      '排骨、姜片、大葱段入炖锅，加足量热水大火烧开转小火先炖 25 分钟。',
      '放入玉米段和胡萝卜块炖 10 分钟，再下土豆块继续小火慢炖 15 分钟至土豆绵软。',
      '出锅前 5 分钟撒入枸杞，最后只需加盐调味即可享用。'
    ],
    tips: '选用水果甜玉米煲出来的汤更清甜，土豆后放不易煮浑汤；盐一定要在最后放，排骨肉质更嫩且不易发柴。'
  },
  {
    id: 'stir-fried-chicken',
    name: '炒鸡',
    category: '主菜',
    image: 'images/chaoji.svg',
    time: '35分钟',
    difficulty: '适中',
    servings: '3-4人份',
    tags: ['焦香入味', '下饭硬菜', '微辣过瘾'],
    description: '鸡块先煸出焦香鸡油，再融合蒜瓣、干辣椒与酱香收汁，出锅前撒入青红椒提鲜，越嚼越香。',
    ingredients: [
      { name: '鸡肉', amount: '半只(约600g)', group: '主料' },
      { name: '青椒', amount: '2个', group: '主料' },
      { name: '红椒', amount: '1个', group: '辅料' },
      { name: '大蒜', amount: '1整头', group: '辅料' },
      { name: '生姜', amount: '6片', group: '辅料' },
      { name: '大葱', amount: '2段', group: '辅料' },
      { name: '干辣椒', amount: '5个', group: '辅料' },
      { name: '八角', amount: '1颗', group: '辅料' },
      { name: '花椒', amount: '1小撮', group: '辅料' },
      { name: '生抽', amount: '2勺', group: '调料' },
      { name: '老抽', amount: '1勺', group: '调料' },
      { name: '蚝油', amount: '1勺', group: '调料' },
      { name: '料酒', amount: '2勺', group: '调料' },
      { name: '冰糖', amount: '4颗', group: '调料' },
      { name: '盐', amount: '适量', group: '调料' },
      { name: '食用油', amount: '适量', group: '调料' }
    ],
    steps: [
      '三黄鸡剁成麻将大小块，用清水多淘洗几遍去血水后充分沥干（新鲜鸡肉无需焯水，直接生炒更香）。',
      '青红椒切菱形块，大蒜剥整瓣，生姜切片，大葱切段。',
      '热锅凉油下鸡块，中火耐心煸炒 5-6 分钟，把水分炒干、鸡皮微焦金黄并逼出鸡油。',
      '拨开鸡肉，下姜片、蒜瓣、大葱、八角、花椒、干辣椒炒出香味，沿锅边淋入料酒去腥。',
      '加生抽、老抽、蚝油、冰糖翻炒上色，倒入半碗热水（或啤酒）没过鸡肉一半，加盖中火焖煮 12-15 分钟。',
      '开盖转大火收汁，倒入青红椒块快速翻炒断生，尝味补少许盐即可出锅。'
    ],
    tips: '生炒鸡块的关键是把鸡肉水分彻底控干、小火煸出焦香味；最后留一点浓汁拌面条或米饭绝了！'
  },
  {
    id: 'coconut-chicken',
    name: '椰子鸡',
    category: '主菜，汤菜',
    image: 'images/yeziji.svg',
    time: '25分钟',
    difficulty: '简单',
    servings: '3-4人份',
    tags: ['清甜鲜美', '海南风味', '健康锅物'],
    description: '用纯椰青水作锅底，文昌/三黄鸡块煮开 5 分钟即熟，鸡肉嫩滑带着清甜椰香，灵魂蘸料一蘸鲜掉眉毛。',
    ingredients: [
      { name: '鸡肉', amount: '半只(约600g)', group: '主料' },
      { name: '椰子', amount: '2个椰青(约800ml)', group: '主料' },
      { name: '椰子肉', amount: '100g', group: '辅料' },
      { name: '马蹄', amount: '6颗', group: '辅料' },
      { name: '红枣', amount: '4颗', group: '辅料' },
      { name: '枸杞', amount: '1小把', group: '辅料' },
      { name: '生姜', amount: '3片', group: '辅料' },
      { name: '沙姜', amount: '2块(蘸料)', group: '辅料' },
      { name: '小青柠', amount: '3颗(蘸料)', group: '辅料' },
      { name: '小米辣', amount: '2根(蘸料)', group: '辅料' },
      { name: '生抽', amount: '3勺(蘸料)', group: '调料' },
      { name: '盐', amount: '少许', group: '调料' }
    ],
    steps: [
      '三黄鸡洗净剁成中等大小的块，控干水分；椰子肉切条，马蹄去皮对半切，红枣去核。',
      '调制灵魂蘸料：沙姜切末、小米辣切圈，加入生抽，挤入小青柠汁拌匀备用。',
      '锅中倒入椰青水（可按口味补少量矿泉水），放入椰肉条、马蹄、红枣和姜片大火煮沸。',
      '水开后一次性倒入鸡块，盖上锅盖保持中大火煮 5-6 分钟（中途撇去少量浮沫）。',
      '开盖撒入枸杞，加极少许盐提鲜即可先盛一碗清甜热汤，再夹鸡肉蘸料开吃！'
    ],
    tips: '鸡肉煮太久会老，水开下锅严格控制在 5-6 分钟口感最嫩；一定要配“沙姜+小青柠+小米辣+生抽”蘸料。'
  },
  {
    id: 'stir-fried-pork-chili',
    name: '小炒肉',
    category: '主菜',
    image: 'images/lajiaochaorou.svg',
    time: '20分钟',
    difficulty: '适中',
    servings: '2-3人份',
    tags: ['湘菜经典', '香辣下饭', '锅气十足'],
    description: '五花肉煸得焦香卷边，螺丝椒虎皮微焦清辣爽脆，豆豉与蒜片的复合香气瞬间拉满食欲。',
    ingredients: [
      { name: '猪肉', amount: '300g', group: '主料' },
      { name: '青椒', amount: '5-6根', group: '主料' },
      { name: '小米辣', amount: '3根', group: '辅料' },
      { name: '大蒜', amount: '5瓣', group: '辅料' },
      { name: '豆豉', amount: '1勺', group: '辅料' },
      { name: '生抽', amount: '2勺', group: '调料' },
      { name: '老抽', amount: '半勺', group: '调料' },
      { name: '蚝油', amount: '1勺', group: '调料' },
      { name: '料酒', amount: '1勺', group: '调料' },
      { name: '盐', amount: '适量', group: '调料' },
      { name: '食用油', amount: '少许', group: '调料' }
    ],
    steps: [
      '五花肉微冻后切薄片（肥瘦分开更好炒）；螺丝椒斜刀切滚刀片，大蒜拍扁切片，小米辣切圈。',
      '干锅不放油，下螺丝椒并撒一小撮盐，中火边压边煸炒至表面起虎皮微焦，盛出备用。',
      '锅内放极少底油，先下偏肥的五花肉片小火煸出猪油至边缘焦香，再放瘦肉片快速划散变色。',
      '下蒜片、小米辣和豆豉爆香，沿锅边淋料酒，加生抽、老抽、蚝油大火翻炒均匀上色。',
      '倒入煸好的虎皮螺丝椒，开最大火快速翻炒 20 秒激出锅气即可出锅。'
    ],
    tips: '辣椒先干煸出虎皮既能去生涩又能吸肉油；最后合炒一定要大火快出，辣椒才脆绿不发软。'
  },
  {
    id: 'garlic-scape-pork',
    name: '蒜苔炒肉',
    category: '主菜',
    image: 'images/suantaichaorou.svg',
    time: '18分钟',
    difficulty: '简单',
    servings: '2-3人份',
    tags: ['家常下饭', '清脆爽口', '快手菜'],
    description: '脆嫩微甜的蒜苔搭配滑嫩鲜香的肉丝，咸香适口，是家里餐桌上百吃不腻的国民下饭菜。',
    ingredients: [
      { name: '猪肉', amount: '200g', group: '主料' },
      { name: '鸡肉', amount: '100g', group: '主料' },
      { name: '蒜薹', amount: '300g', group: '主料' },
      { name: '大蒜', amount: '3瓣', group: '辅料' },
      { name: '生姜', amount: '2片', group: '辅料' },
      { name: '小米辣', amount: '2根', group: '辅料' },
      { name: '生抽', amount: '2勺', group: '调料' },
      { name: '老抽', amount: '半勺', group: '调料' },
      { name: '料酒', amount: '1勺', group: '调料' },
      { name: '淀粉', amount: '1勺', group: '调料' },
      { name: '盐', amount: '适量', group: '调料' },
      { name: '食用油', amount: '适量', group: '调料' }
    ],
    steps: [
      '猪瘦肉（里脊或前腿肉）切细丝或薄片，加 1 勺生抽、料酒、淀粉和少许清水抓匀，最后淋一勺油锁水腌 10 分钟。',
      '蒜苔摘去尾部老梗洗净，切成 4 厘米长的小段；姜切丝、蒜切片、小米辣切圈。',
      '热锅倒油，先下腌好的肉丝大火快速滑炒至变色盛出。',
      '锅留底油，爆香姜蒜和小米辣，倒入蒜苔大火翻炒 2 分钟（可沿锅边点 1 勺热水防干，更易熟且翠绿）。',
      '倒回肉丝，加 1 勺生抽、半勺老抽和少许盐，大火快速翻炒均匀即可出锅。'
    ],
    tips: '如果蒜苔比较粗老，可以先沸水加几滴油焯水 30 秒再炒，能保证翠绿爽脆又入味。'
  },
  {
    id: 'tomato-scrambled-eggs',
    name: '西红柿炒鸡蛋',
    category: '主菜',
    image: 'images/fanqiechaodan.svg',
    time: '12分钟',
    difficulty: '简单',
    servings: '2人份',
    tags: ['国民家常', '酸甜开胃', '快手菜'],
    description: '蓬松吸汁的金黄蛋块浸泡在浓郁红亮的番茄沙汁里，拌米饭、拌面条都堪称一绝。',
    ingredients: [
      { name: '西红柿', amount: '2-3个', group: '主料' },
      { name: '鸡蛋', amount: '4个', group: '主料' },
      { name: '小葱', amount: '2根', group: '辅料' },
      { name: '大蒜', amount: '2瓣', group: '辅料' },
      { name: '白糖', amount: '1小勺', group: '调料' },
      { name: '盐', amount: '适量', group: '调料' },
      { name: '食用油', amount: '适量', group: '调料' }
    ],
    steps: [
      '西红柿洗净切小块（讲究口感可先烫水去皮）；鸡蛋加少许盐和几滴清水充分打散。',
      '锅中油稍多烧至六成热，倒入蛋液大火迅速膨起，用铲子划成大块盛出备用。',
      '锅留底油爆香葱白和蒜末，倒入西红柿块，撒少许盐帮助快速出汁，中火炒至西红柿软烂起沙。',
      '加一小勺白糖中和酸味，倒入炒好的鸡蛋块翻炒均匀，让蛋块吸饱酸甜番茄汁。',
      '出锅前撒入绿葱花点缀即可。'
    ],
    tips: '炒鸡蛋油温稍高才蓬松；番茄下锅先加一点盐能更快炒出浓郁红汁。'
  },
  {
    id: 'garlic-spinach',
    name: '菠菜',
    category: '辅菜',
    image: 'images/bocai.svg',
    time: '10分钟',
    difficulty: '简单',
    servings: '2人份',
    tags: ['清爽翠绿', '蒜蓉快手', '解腻素菜'],
    description: '蒜蓉清炒菠菜，先焯水去涩草酸再旺火快炒，叶子碧绿油亮、嫩滑清甜，配硬菜超解腻。',
    ingredients: [
      { name: '菠菜', amount: '400g', group: '主料' },
      { name: '大蒜', amount: '5瓣', group: '辅料' },
      { name: '干辣椒', amount: '2个(可选)', group: '辅料' },
      { name: '蚝油', amount: '1勺', group: '调料' },
      { name: '盐', amount: '适量', group: '调料' },
      { name: '食用油', amount: '适量', group: '调料' }
    ],
    steps: [
      '菠菜洗净泥沙，保留脆嫩红根（切十字洗净），对半切段；大蒜切蒜末。',
      '烧一锅开水，滴几滴食用油和少许盐，下菠菜焯烫 20-30 秒立刻捞出，过凉沥干水分（去除草酸不涩口）。',
      '热锅凉油下蒜末和干辣椒段，小火煸出金黄蒜香。',
      '转大火倒入沥干的菠菜，迅速翻炒 15 秒，沿锅边加蚝油和少许盐炒匀立即出锅。'
    ],
    tips: '菠菜一定要先快速焯水去草酸，且焯水时间不超过 30 秒，这样炒出来既不发涩又碧绿爽嫩。'
  },
  {
    id: 'egg-steamed-bun-slices',
    name: '鸡蛋馒头片',
    category: '主食',
    image: 'images/jidanmantoupian.svg',
    time: '12分钟',
    difficulty: '简单',
    servings: '2人份',
    tags: ['黄金酥香', '早餐主食', '剩馒头改造'],
    description: '剩馒头切片裹满葱香蛋液，小火煎至两面金黄，外皮焦脆、内里松软，配白粥或汤羹幸福感爆棚。',
    ingredients: [
      { name: '馒头', amount: '2个(隔夜更佳)', group: '主料' },
      { name: '鸡蛋', amount: '2个', group: '主料' },
      { name: '小葱', amount: '1根', group: '辅料' },
      { name: '白芝麻', amount: '1小勺', group: '辅料' },
      { name: '盐', amount: '半小勺', group: '调料' },
      { name: '五香粉', amount: '少许(可选)', group: '调料' },
      { name: '食用油', amount: '适量', group: '调料' }
    ],
    steps: [
      '隔夜馒头切成约 1 厘米厚的均匀片（太薄易焦，太厚不易入味）。',
      '鸡蛋打散，加入盐、葱花、白芝麻、少许五香粉和 2 勺清水搅匀（加点水可防止馒头吸太多油）。',
      '将馒头片两面迅速在蛋液中蘸匀，避免浸泡太久发软。',
      '平底锅刷一层薄油，开中小火放入裹好蛋液的馒头片，煎至底面金黄定型后翻面。',
      '两面都煎到金黄焦香即可盛盘，趁热外酥里软最好吃！'
    ],
    tips: '用隔夜稍微变干的馒头切片最不掉渣、不吸油；蛋液里加 2 勺清水，煎出来更蓬松不油腻。'
  },
  {
    id: 'sausage-potato-rice',
    name: '腊肠土豆焖饭',
    category: '主食',
    image: 'images/lachangtudoumenfan.svg',
    time: '40分钟',
    difficulty: '简单',
    servings: '2-3人份',
    tags: ['电饭煲一锅出', '懒人神饭', '咸香油润'],
    description: '电饭煲一锅搞定！广式腊肠的油脂渗进每一粒晶莹米饭，土豆绵密、香菇鲜香，开盖那一刻满屋飘香。',
    ingredients: [
      { name: '米饭', amount: '2杯(约300g)', group: '主料' },
      { name: '腊肠', amount: '2根', group: '主料' },
      { name: '土豆', amount: '1个', group: '主料' },
      { name: '胡萝卜', amount: '半根', group: '辅料' },
      { name: '青豆', amount: '50g', group: '辅料' },
      { name: '香菇', amount: '4朵', group: '辅料' },
      { name: '小葱', amount: '2根', group: '辅料' },
      { name: '生抽', amount: '2勺', group: '调料' },
      { name: '老抽', amount: '半勺', group: '调料' },
      { name: '蚝油', amount: '1勺', group: '调料' },
      { name: '盐', amount: '少许', group: '调料' },
      { name: '食用油', amount: '1勺', group: '调料' }
    ],
    steps: [
      '大米淘洗干净浸泡 15 分钟沥干；腊肠斜刀切片，土豆、胡萝卜、香菇切 1 厘米小丁，青豆洗净。',
      '热锅放 1 勺油，下腊肠片小火煸出透明油脂，再倒入土豆丁、胡萝卜丁、香菇丁翻炒 1 分钟，加生抽、老抽、蚝油和少许盐炒匀关火。',
      '大米铺入电饭煲内胆，倒入比平时煮饭略少一点的水（刚齐平大米表面偏高半指节即可）。',
      '把炒香的腊肠配菜和青豆均匀铺在米面上，不要搅拌，盖盖按「正常煮饭」键。',
      '煮好后不要立刻开盖，继续焖 10 分钟，开盖撒入葱花拌匀即可开吃！'
    ],
    tips: '蔬菜本身会出水，水量一定要比平时蒸白米饭少放约 1/5，米饭才会粒粒分明、香而不烂。'
  }
];
