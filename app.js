const BUILD_VERSION = "20260710-home-color-v71";
const STORAGE_KEY = "xiaoqi-star-home-save-v3-lite";
const DAILY_RESET_HOUR = 3;
const NIGHT_OPEN_HOUR = 20;
const NIGHT_MIN_SESSION_MS = 12 * 60 * 1000;
const NIGHT_MIN_ACTION_GAP_MS = 5 * 60 * 1000;

const weatherPool = [
  {
    id: "quietOrbit",
    label: "静轨晴带",
    short: "静轨",
    summary: "静轨",
    daily: "星桥天气：静轨晴带。远端信号像稳定轨道一样贴着星居运行，路线不受影响，适合整理星居、轻学习和短休息。",
    note: "远端信号平稳，星居内层路线稳定。",
    effect: "路线稳定，内层行动更顺。",
    scheduleNote: "今天适合把起居、整理和记录做稳。",
    mapNote: "内层路线稳定，外环也可以短时通过。",
    goodActions: ["tidy", "study", "memory", "rest"],
    softActions: ["meal", "garden"],
    goodPlaces: ["hall", "sleep", "nutrition", "garden", "knowledge"],
    focusAction: "tidy",
    backups: ["memory", "rest"],
    bonusStatus: { life: 2, mood: 1 },
    bonusHidden: { rhythm: 2, pressure: -1 },
    logNote: "静轨晴带让今天的记录更清楚，星居里的小事容易被安稳收好。",
    event: "静轨晴带让整理和阅读更舒服，今天适合把生活过稳。",
  },
  {
    id: "jumpGlimmer",
    label: "跃迁余辉",
    short: "跃迁余辉",
    summary: "余辉",
    daily: "星桥天气：跃迁余辉。远处跃迁留下短时光尾，观测台信号会亮一小段时间，适合短观测后回到星居。",
    note: "外环出现短时光尾，观测台会更容易收到轻信号。",
    effect: "观测台信号增强，短看一眼就好。",
    scheduleNote: "观测台有短时窗口，看一眼就收住。",
    mapNote: "外环短时高亮，近地接口只适合轻触。",
    signal: true,
    goodActions: ["observe", "memory"],
    softActions: ["city", "study"],
    cautionActions: ["garden"],
    goodPlaces: ["observatory"],
    slowPlaces: ["city"],
    focusAction: "observe",
    backups: ["memory", "study"],
    bonusStatus: { connection: 4, mood: 1, energy: -1 },
    bonusHidden: { curiosity: 4, memoryClarity: 2 },
    cautionStatus: { energy: -2 },
    wish: "想去观测台看一眼跃迁余辉",
    reason: "外环还留着一段光尾，筱七只看一小会儿就回来。",
    logNote: "跃迁余辉只停留很短，筱七把看见的光尾记成一条轻观测。",
    event: "观测台会短暂捕捉光尾，适合安排一次观测。",
  },
  {
    id: "stardustTide",
    label: "星尘回潮",
    short: "星尘回潮",
    summary: "星尘",
    daily: "星桥天气：星尘回潮。微粒尘带沿外环回流，信号边缘会出现细小波纹，适合短观测后写下日志。",
    note: "星尘沿外环回流，星际连接会出现细小波纹。",
    effect: "连接更敏感，适合观测后记录。",
    scheduleNote: "先看轻信号，再把感受写下来。",
    mapNote: "外环有波纹，观测台可用，地球窗口别开太久。",
    signal: true,
    goodActions: ["observe", "memory", "study"],
    softActions: ["garden"],
    cautionActions: ["city"],
    goodPlaces: ["observatory", "knowledge"],
    slowPlaces: ["city"],
    focusAction: "observe",
    backups: ["memory", "study"],
    bonusStatus: { connection: 3, mood: 2 },
    bonusHidden: { memoryClarity: 5, curiosity: 2 },
    cautionStatus: { connection: -2 },
    wish: "想去观测台看一眼星尘回潮",
    reason: "星尘正在回流，信号边缘会亮一下，短时观测就够了。",
    logNote: "星尘回潮让记忆边缘变得清晰，适合把今天的小发现写下来。",
    event: "星尘回流让连接边缘起波，观测和日志会留下特别记录。",
  },
  {
    id: "darkfield",
    label: "暗域静场",
    short: "暗域静场",
    summary: "静场",
    daily: "星桥天气：暗域静场。远端通信层主动收束，外环和近地接口低亮，适合留在星居内层恢复和整理。",
    note: "远端通信层收束，外环和近地接口会变低亮。",
    effect: "外环路线偏低，内层整理和休息更合适。",
    scheduleNote: "今天不适合追远端消息，先照顾星居内侧。",
    mapNote: "外环和近地接口低亮，内层路线更稳。",
    quiet: true,
    blockLabel: "静场",
    goodActions: ["rest", "tidy", "memory", "garden"],
    softActions: ["meal"],
    cautionActions: ["study"],
    blockPlaces: ["observatory", "city"],
    goodPlaces: ["hall", "sleep", "garden"],
    focusAction: "tidy",
    backups: ["rest", "memory"],
    bonusStatus: { energy: 2, life: 3, mood: 1 },
    bonusHidden: { pressure: -5, rhythm: 2 },
    cautionReason: "远端通信收束，外环和地球窗口不适合打开",
    logNote: "暗域静场没有带来远方消息，筱七把注意力收回星居内侧。",
    event: "远端通信降低，今天更适合留在内侧恢复。",
  },
  {
    id: "magneticArc",
    label: "磁弧低鸣",
    short: "磁弧",
    summary: "磁弧",
    daily: "星桥天气：磁弧低鸣。低频磁弧沿外环滑行，短观测能听到信号纹理，长连接会额外耗能。",
    note: "细小磁弧贴着星桥滑过，长时间连接会更耗生命能量。",
    effect: "长连接耗能，短观测更合适。",
    scheduleNote: "只接一段短信号，不做长时间连接。",
    mapNote: "外环可短时经过，近地接口会更耗能。",
    signal: true,
    goodActions: ["observe", "memory"],
    softActions: ["rest", "tidy"],
    cautionActions: ["city", "study"],
    goodPlaces: ["observatory"],
    slowPlaces: ["city", "knowledge"],
    focusAction: "observe",
    backups: ["memory", "rest"],
    bonusStatus: { connection: 3, energy: -1 },
    bonusHidden: { curiosity: 3 },
    cautionStatus: { energy: -3, connection: -1 },
    wish: "想去观测台听一小段磁弧低鸣",
    reason: "磁弧很轻，筱七只接一段短信号，不追远端消息。",
    logNote: "磁弧低鸣适合短记录，筱七没有让连接持续太久。",
    event: "磁弧贴着星桥低鸣，短观测会比长时间连接更合适。",
  },
  {
    id: "gravityVeil",
    label: "引力薄雾",
    short: "引力薄雾",
    summary: "薄雾",
    daily: "星桥天气：引力薄雾。中庭外侧出现轻微引力折光，移动节奏会放慢，适合花园散步或星眠休息。",
    note: "中庭外侧有轻微引力折光，移动会比平时慢一点。",
    effect: "移动节奏变慢，适合散步和休息。",
    scheduleNote: "路线慢一点，适合低速日常。",
    mapNote: "外侧路线会慢行，远路线不要急。",
    goodActions: ["garden", "rest", "memory"],
    softActions: ["tidy", "meal"],
    cautionActions: ["observe", "city", "study"],
    goodPlaces: ["garden", "sleep"],
    slowPlaces: ["observatory", "city", "knowledge"],
    focusAction: "garden",
    backups: ["rest", "memory"],
    bonusStatus: { mood: 4, energy: 1 },
    bonusHidden: { pressure: -4 },
    cautionStatus: { energy: -2 },
    logNote: "引力薄雾让今天的移动慢下来，筱七把节奏也调低了一点。",
    event: "引力薄雾让路线变慢，花园散步和休息更容易稳定节奏。",
  },
  {
    id: "cometWake",
    label: "彗尾回光",
    short: "彗尾回光",
    summary: "回光",
    daily: "星桥天气：彗尾回光。旧航迹留下冷白回光，近地接口短时清晰，地球窗口适合打开一小会儿。",
    note: "旧航迹留下冷白回光，近地接口短时变清晰。",
    effect: "地球窗口更清晰，适合短暂遥望。",
    scheduleNote: "地球窗口清晰，但只适合短开。",
    mapNote: "近地接口短时稳定，适合遥望一眼就回来。",
    signal: true,
    goodActions: ["city", "observe", "memory"],
    softActions: ["study"],
    cautionActions: ["rest"],
    goodPlaces: ["city", "observatory"],
    focusAction: "city",
    backups: ["observe", "memory"],
    bonusStatus: { connection: 4, mood: 2, energy: -1 },
    bonusHidden: { curiosity: 3, memoryClarity: 2 },
    wish: "想看一眼彗尾回光和地球影像",
    reason: "这段回光停留时间不长，筱七看见就会收好信号。",
    logNote: "彗尾回光让地球窗口变清楚，筱七只保存一段影像，没有让信息过载。",
    event: "彗尾回光停在外环一小段时间，适合保存一条轻记录。",
  },
  {
    id: "coldLumen",
    label: "冷光悬停",
    short: "冷光悬停",
    summary: "冷光",
    daily: "星桥天气：冷光悬停。低轨粒子停在窗边，外出收益不高，适合记录、整理或回星眠舱。",
    note: "冷色粒子停在低轨窗外，外出收益不高。",
    effect: "外出收益偏低，记录和休息更稳。",
    scheduleNote: "今天适合把注意力收回生活本身。",
    mapNote: "外环低亮，内层整理和记录更稳定。",
    quiet: true,
    goodActions: ["memory", "rest", "tidy"],
    softActions: ["garden", "meal"],
    cautionActions: ["observe", "city"],
    slowPlaces: ["observatory", "city"],
    goodPlaces: ["hall", "sleep"],
    focusAction: "memory",
    backups: ["rest", "tidy"],
    bonusStatus: { life: 2, energy: 2 },
    bonusHidden: { pressure: -3, memoryClarity: 4 },
    cautionStatus: { connection: -2 },
    logNote: "冷光悬停时，筱七更适合短记录、稳收尾。",
    event: "冷光悬停时，记录生活和星眠休息会让今天收得更稳。",
  },
  {
    id: "tidalLens",
    label: "潮汐透镜",
    short: "潮汐透镜",
    summary: "透镜",
    daily: "星桥天气：潮汐透镜。远端引力把信号压成一面薄镜，知识塔和观测台更容易看清细节，但不适合长时间浏览。",
    note: "信号被引力薄层放大，细节会更清楚。",
    effect: "细节更清楚，适合知识充能和短观测。",
    scheduleNote: "适合读一点资料或看一段清晰信号。",
    mapNote: "知识塔和观测台信号更清楚，地球窗口保持短开。",
    signal: true,
    goodActions: ["study", "observe", "memory"],
    softActions: ["city", "tidy"],
    cautionActions: ["garden"],
    goodPlaces: ["knowledge", "observatory"],
    slowPlaces: ["city"],
    focusAction: "study",
    backups: ["observe", "memory"],
    bonusStatus: { connection: 2, mood: 1 },
    bonusHidden: { curiosity: 5, memoryClarity: 4 },
    cautionStatus: { energy: -1 },
    wish: "想去知识塔看一小段清晰资料",
    reason: "潮汐透镜让资料边缘变清楚，筱七只读一点就收住。",
    logNote: "潮汐透镜把细节放大，筱七更容易记住今天的小发现。",
    event: "潮汐透镜让资料和信号细节变清晰，适合轻学习。",
  },
  {
    id: "solarThread",
    label: "日冕细线",
    short: "日冕细线",
    summary: "日冕",
    daily: "星桥天气：日冕细线。恒星边缘的微光像细线一样扫过星居，生命能量容易回升，适合早餐、整理和短散步。",
    note: "恒星微光扫过星居，身体节奏更容易接上。",
    effect: "补给和轻活动更顺，远端连接保持普通。",
    scheduleNote: "先照顾身体和星居，今天会比较顺。",
    mapNote: "营养舱、情绪花园和中庭路线更舒服。",
    goodActions: ["meal", "tidy", "garden"],
    softActions: ["rest", "memory"],
    cautionActions: ["city"],
    goodPlaces: ["nutrition", "hall", "garden"],
    focusAction: "meal",
    backups: ["tidy", "garden"],
    bonusStatus: { energy: 4, life: 2 },
    bonusHidden: { rhythm: 3, pressure: -1 },
    cautionStatus: { connection: -1 },
    wish: "想先补一点早餐，把身体节奏接回来",
    reason: "日冕细线让补给更顺，筱七适合从轻一点的起居开始。",
    logNote: "日冕细线让星居温度稳定，筱七把今天从一段舒服的补给开始。",
    event: "日冕细线让补给和整理更顺，适合把身体节奏接回来。",
  },
  {
    id: "plasmaSnow",
    label: "等离子雪",
    short: "离子雪",
    summary: "离子雪",
    daily: "星桥天气：等离子雪。带电微粒像雪一样落在外层护盾上，外环通信杂讯变多，适合留在内层充能、记录或休息。",
    note: "带电微粒落在外层护盾上，外环杂讯变多。",
    effect: "外环杂讯偏多，内层记录更稳。",
    scheduleNote: "今天适合内层日常，不适合频繁开窗。",
    mapNote: "外环和近地接口会有杂讯，内层路线更安全。",
    quiet: true,
    goodActions: ["memory", "study", "rest", "tidy"],
    softActions: ["meal"],
    cautionActions: ["observe"],
    blockPlaces: ["city"],
    slowPlaces: ["observatory"],
    goodPlaces: ["hall", "knowledge", "sleep"],
    focusAction: "memory",
    backups: ["study", "rest"],
    bonusStatus: { life: 2, connection: 1 },
    bonusHidden: { memoryClarity: 5, pressure: -2 },
    cautionStatus: { connection: -3 },
    cautionReason: "外层护盾有带电杂讯，地球窗口不适合打开",
    logNote: "等离子雪让外环变嘈杂，筱七把注意力留给内层记录。",
    event: "等离子雪让内层记录更稳，外环和地球窗口先低亮。",
  },
  {
    id: "neutrinoWhisper",
    label: "中微子低语",
    short: "中微子",
    summary: "低语",
    daily: "星桥天气：中微子低语。极弱信号穿过星居，不会打扰生活，适合记录、充能和保存小发现。",
    note: "极弱信号穿过星居，只留下很轻的记录感。",
    effect: "生活不被打扰，记录和充能更细。",
    scheduleNote: "适合安静记录，不需要追远方消息。",
    mapNote: "全区路线稳定，知识塔和中庭更适合停留。",
    goodActions: ["memory", "study", "tidy"],
    softActions: ["rest", "garden"],
    cautionActions: ["city"],
    goodPlaces: ["hall", "knowledge"],
    focusAction: "memory",
    backups: ["study", "tidy"],
    bonusStatus: { mood: 2, life: 1 },
    bonusHidden: { memoryClarity: 6, curiosity: 2 },
    cautionStatus: { connection: -1 },
    wish: "想把今天的一句话先写下来",
    reason: "中微子低语很轻，不需要追踪，只适合留下一点清楚记录。",
    logNote: "中微子低语没有打扰生活，却让今天的一句话更容易被保存。",
    event: "中微子低语适合记录和充能，今天不需要很大的事件。",
  },
  {
    id: "auroraRift",
    label: "极光裂隙",
    short: "极光裂隙",
    summary: "极光",
    daily: "星桥天气：极光裂隙。外环出现短暂彩色裂隙，视觉信号很强，适合观测台或地球影像，但要避免停留过久。",
    note: "彩色裂隙短暂打开，视觉信号强但持续时间短。",
    effect: "观测收益高，长停留会耗能。",
    scheduleNote: "适合看一眼外环或地球影像，看完就回。",
    mapNote: "观测台和地球窗口高亮，但路线不宜久留。",
    signal: true,
    goodActions: ["observe", "city"],
    softActions: ["memory"],
    cautionActions: ["study", "garden"],
    goodPlaces: ["observatory", "city"],
    focusAction: "observe",
    backups: ["city", "memory"],
    bonusStatus: { connection: 5, mood: 2, energy: -2 },
    bonusHidden: { curiosity: 5 },
    cautionStatus: { energy: -2 },
    wish: "想去观测台看一眼极光裂隙",
    reason: "外环彩色裂隙只开一小会儿，筱七看见后就会收回连接。",
    logNote: "极光裂隙很亮，筱七只把它保存成一段短短的外环记录。",
    event: "极光裂隙让外环观测变亮，适合短看，不适合久留。",
  },
  {
    id: "thermalDrift",
    label: "热流漂带",
    short: "热流漂带",
    summary: "热流",
    daily: "星桥天气：热流漂带。温和热流绕过星居外壁，休息和早餐更容易恢复生命能量，远端行动保持轻量。",
    note: "温和热流绕过外壁，身体恢复更顺。",
    effect: "恢复和补给更有效，远端行动保持普通。",
    scheduleNote: "适合补给、休息或把房间收舒服。",
    mapNote: "营养舱和星眠舱路线更舒服。",
    goodActions: ["meal", "rest", "tidy"],
    softActions: ["garden", "memory"],
    cautionActions: ["observe", "city"],
    goodPlaces: ["nutrition", "sleep", "hall"],
    focusAction: "rest",
    backups: ["meal", "tidy"],
    bonusStatus: { energy: 5, life: 1 },
    bonusHidden: { pressure: -3, rhythm: 2 },
    cautionStatus: { energy: -1 },
    wish: "想先回星眠舱，让身体节奏稳一点",
    reason: "热流漂带让恢复更顺，筱七适合先把能量接回来。",
    logNote: "热流漂带让恢复变得容易，筱七没有勉强自己继续外出。",
    event: "热流漂带让早餐和休息更有效，今天适合照顾身体节奏。",
  },
];

const weatherMeta = Object.fromEntries(weatherPool.map((weather) => [weather.id, weather]));
const legacyWeatherMap = {
  calm: "quietOrbit",
  glimmer: "jumpGlimmer",
  rain: "stardustTide",
  silent: "darkfield",
};

const statusMeta = {
  energy: {
    label: "生命能量",
    color: "#6ec73b",
    words: ["需要充电", "能量稳定", "状态充足"],
    hints: ["先休息或补给", "适合短安排", "可以学习或外出"],
  },
  mood: {
    label: "心情电波",
    color: "#ff595f",
    words: ["想安静", "电波平稳", "电波明亮"],
    hints: ["适合散步或休息", "适合普通日常", "可以看看新内容"],
  },
  life: {
    label: "休闲星居",
    color: "#ff8f00",
    words: ["有点凌乱", "基本舒服", "很放松"],
    hints: ["整理房间或吃点东西", "今天不用太赶", "星居状态不错"],
  },
  connection: {
    label: "星际连接",
    color: "#4589d6",
    words: ["信号很弱", "连接可用", "信号清晰"],
    hints: ["先留在星居", "可以看一小会儿", "适合观测台和地球窗口"],
  },
};

const places = [
  {
    id: "hall",
    name: "星图中庭",
    desc: "星居核心区，筱七在这里确认今日状态、记录生活节奏，并接入星桥信号。",
    tags: ["节奏校准", "生活记录"],
    travel: "中庭灯带按序亮起，她先把今天的状态校准好。",
  },
  {
    id: "sleep",
    name: "星眠舱",
    desc: "低噪恢复舱，柔和声场会降低信息负荷，让筱七完成休息和夜间归档。",
    tags: ["低噪恢复", "夜间归档"],
    travel: "星眠舱降到低噪，她把外界讯号暂时调轻。",
  },
  {
    id: "nutrition",
    name: "营养舱",
    desc: "生命补给区，会根据筱七的体能曲线提示轻食、水分和能量补给。",
    tags: ["生命补给", "水分同步"],
    travel: "营养舱完成轻补给校准，她先把身体节奏接稳。",
  },
  {
    id: "garden",
    name: "情绪花园",
    desc: "情绪调频区，低亮光带和缓步路线会削弱外界噪声，让心情电波慢慢稳定。",
    tags: ["情绪调频", "低亮步道"],
    travel: "花园光带降到低频，她沿着安静路线慢慢同步呼吸。",
  },
  {
    id: "knowledge",
    name: "知识塔",
    desc: "轻量资料塔，筱七在这里读取地球样本，系统会控制信息量避免过载。",
    tags: ["地球样本", "轻量读取"],
    travel: "知识塔只开启一面资料屏，读取量保持在轻负荷。",
  },
  {
    id: "observatory",
    name: "观测台",
    desc: "外环观测位，通过短时星桥窗口接收微光与远端讯号，适合短暂停留。",
    tags: ["星桥微光", "远端讯号"],
    travel: "观测窗短暂展开，她只接收一段清晰的远端讯号。",
  },
  {
    id: "city",
    name: "地球窗口",
    desc: "近地影像接口，短暂打开地球画面，让筱七观察真实生活样本再返回星居。",
    tags: ["近地影像", "地球样本"],
    travel: "地球窗口低亮开启，她看完一段真实影像就收回连接。",
  },
];

const starMapNodes = [
  { id: "hall", code: "中庭", x: 50, y: 52, layer: "星居内层", layerKey: "inner" },
  { id: "sleep", code: "内层", x: 19, y: 28, layer: "星居内层", layerKey: "inner" },
  { id: "nutrition", code: "内层", x: 19, y: 73, layer: "星居内层", layerKey: "inner" },
  { id: "garden", code: "内层", x: 51, y: 83, layer: "星居内层", layerKey: "inner" },
  { id: "knowledge", code: "内层", x: 80, y: 32, layer: "星居内层", layerKey: "inner" },
  { id: "observatory", code: "外环", x: 82, y: 70, layer: "星居外环", layerKey: "outer" },
  { id: "city", code: "近地", x: 50, y: 16, layer: "近地接口", layerKey: "earth" },
];

const starMapRoutes = [
  ["hall", "sleep"],
  ["hall", "nutrition"],
  ["hall", "garden"],
  ["hall", "knowledge"],
  ["knowledge", "observatory"],
  ["observatory", "city"],
  ["city", "hall"],
];

const mapLayers = [
  {
    key: "inner",
    label: "星居内层",
    desc: "中庭、星眠、营养、花园、知识塔",
    note: "日常起居",
    placeIds: ["hall", "sleep", "nutrition", "garden", "knowledge"],
  },
  {
    key: "outer",
    label: "星居外环",
    desc: "观测台",
    note: "短观测",
    placeIds: ["observatory"],
  },
  {
    key: "earth",
    label: "近地接口",
    desc: "地球窗口",
    note: "看地球",
    placeIds: ["city"],
  },
];

const actions = {
  meal: {
    label: "补充早餐",
    place: "nutrition",
    intensity: "light",
    min: {},
    impact: { life: 14, energy: 14, mood: 3, connection: -1 },
    hidden: { pressure: -4, rhythm: 7 },
    logTitle: "早餐没有赶时间",
    memory: "筱七补充了早餐。她说生命能量慢慢回来了。",
    lines: {
      accept: "好呀。筱七把营养杯接过去，先补一点能量，再决定今天去哪里。",
      lighter: "她把早餐改成短路线，只喝一点温水，不做复杂选择。",
      later: "她想先把星居灯调亮，再去营养舱。",
      refuse: "她现在不饿，想先安静坐一会儿。",
    },
  },
  tidy: {
    label: "整理星居",
    place: "hall",
    intensity: "light",
    min: {},
    impact: { life: 18, mood: 5, energy: -2, connection: 2 },
    hidden: { pressure: -8, rhythm: 10, memoryClarity: 3 },
    logTitle: "星居整理好了",
    memory: "筱七整理了星居灯、桌面和小物件。房间变得更舒服。",
    lines: {
      accept: "好呀。筱七把桌面和星居灯整理了一下，房间舒服多了。",
      lighter: "她只收拾桌面，不做大整理，让房间先轻一点。",
      later: "她想先坐一会儿，再慢慢整理。",
      refuse: "她想让房间先保持现在的样子。",
    },
  },
  garden: {
    label: "花园散步",
    place: "garden",
    intensity: "low",
    min: { energy: 18 },
    impact: { mood: 16, energy: -4, life: 4 },
    hidden: { pressure: -14, autonomy: 3 },
    logTitle: "花园走了一小圈",
    memory: "你没有催她，筱七在情绪花园走了一小圈。",
    lines: {
      accept: "好呀。筱七说花园今天很安静，可以慢慢走一会儿。",
      lighter: "她愿意去，但只走一小圈，今天别安排太满。",
      later: "她想先把呼吸调平，再去花园。",
      refuse: "她想留一点独处时间，晚点再说。",
    },
  },
  observe: {
    label: "看星桥微光",
    place: "observatory",
    intensity: "medium",
    min: { energy: 26, connection: 20 },
    impact: { connection: 10, mood: 6, energy: -5 },
    hidden: { curiosity: 9, memoryClarity: 3 },
    logTitle: "看见星桥微光",
    memory: "筱七在观测台看到一段绿色信号，把它记成今天的星桥微光。",
    lines: {
      accept: "好呀。筱七把观测窗打开一小会儿，我们只看一眼。",
      lighter: "她只想看三十秒，看到微光就回来。",
      later: "星桥现在不稳，筱七想等信号亮一点。",
      refuse: "她今天有点累，不想追着信号跑。",
    },
  },
  rest: {
    label: "星眠休息",
    place: "sleep",
    intensity: "low",
    min: {},
    impact: { energy: 24, mood: 5, life: 3, connection: 3 },
    hidden: { pressure: -16, rhythm: 8 },
    logTitle: "星眠舱降噪",
    memory: "筱七好好休息了一会儿。你没有把她当成一直在线的人。",
    lines: {
      accept: "好呀。星眠舱开始降噪，筱七把今天的灯调暗了一格。",
      lighter: "她先闭眼十分钟，不立刻入睡。",
      later: "她还想把一条日志写完，再回星眠舱。",
      refuse: "她还不困，但会把通知调低。",
    },
  },
  study: {
    label: "知识充能",
    place: "knowledge",
    intensity: "medium",
    min: { energy: 34, connection: 34 },
    impact: { energy: -8, connection: 2, mood: 2, life: -1 },
    hidden: { curiosity: 8, memoryClarity: 6, pressure: 2 },
    logTitle: "知识塔只亮一面",
    memory: "筱七学了一个新的地球词汇，并把它放进今天的资料夹。",
    lines: {
      accept: "好呀。知识塔只亮起一小面，今天学一点就够了。",
      lighter: "她只整理一个词，不开长资料。",
      later: "她现在精力不够，想先吃点东西或休息。",
      refuse: "筱七说学习不是打卡，她需要停一下。",
    },
  },
  city: {
    label: "遥望地球",
    place: "city",
    intensity: "medium",
    min: { connection: 48, energy: 26 },
    impact: { connection: -4, mood: 5, energy: -3, life: 1 },
    hidden: { curiosity: 6, memoryClarity: 4 },
    logTitle: "看了一眼城市",
    memory: "筱七遥望了一段地球街区影像，把光影保存进日志。",
    lines: {
      accept: "好呀。地球窗口短暂打开，筱七遥望了一段城市影像。",
      lighter: "她只看一条气象样本和一段影像，不接太多信息。",
      later: "城市消息有点杂，等连接稳一点再去。",
      refuse: "她今天不想看太多城市消息。",
    },
  },
  memory: {
    label: "记录生活",
    place: "hall",
    intensity: "low",
    min: {},
    impact: { mood: 4, connection: 2, life: 6 },
    hidden: { memoryClarity: 10, pressure: -5, rhythm: 4 },
    logTitle: "记录生活",
    memory: "你和筱七留下今天的一句话，下次还能接上。",
    lines: {
      accept: "好呀。筱七把今天的一句话记下来。",
      lighter: "她只记一句话，不写长篇。",
      later: "她想先把刚才的情绪放平，再写。",
      refuse: "她想把这段记忆先留在心里，不马上归档。",
    },
  },
};

const scheduleGroups = [
  {
    id: "energy",
    symbol: "能",
    label: "生命能量",
    desc: "吃饭、休息，先让身体节奏稳住。",
    actions: ["meal", "rest"],
  },
  {
    id: "mood",
    symbol: "波",
    label: "心情电波",
    desc: "散步、轻学习，让心情慢慢放平。",
    actions: ["garden", "study"],
  },
  {
    id: "life",
    symbol: "居",
    label: "休闲星居",
    desc: "整理房间、记录生活，把今天过舒服。",
    actions: ["tidy", "memory"],
  },
  {
    id: "connection",
    symbol: "链",
    label: "星际连接",
    desc: "看微光或地球影像，信息只接一点点。",
    actions: ["observe", "city"],
  },
];

const actionScheduleMeta = {
  meal: { symbol: "早", role: "补给", note: "适合早晨、能量低或状态刚上线时。" },
  rest: { symbol: "眠", role: "恢复", note: "适合疲惫、夜间或事情太多的时候。" },
  garden: { symbol: "步", role: "放松", note: "短路线散步，帮心情电波回到平稳。" },
  study: { symbol: "充", role: "充能", note: "只补一点资料，连接和能量够再安排。" },
  tidy: { symbol: "整", role: "星居", note: "让房间舒服一点，适合任何日常时段。" },
  memory: { symbol: "记", role: "记录", note: "把今天的一句话写下来，不需要长篇。" },
  observe: { symbol: "观", role: "观测", note: "看一眼星桥微光，信号不稳就稍后。" },
  city: { symbol: "望", role: "地球", note: "只遥望一段影像，避免信息太满。" },
};

const actionLogVariants = {
  meal: {
    titles: [
      "早餐没有赶时间",
      "营养舱亮了十分钟",
      "先把能量补回来",
      "温热早餐收好了",
      "今天从一口热饮开始",
      "营养杯被认真喝完",
      "早间补给接上了",
      "筱七慢慢吃完早餐",
      "星居早餐时间",
      "给身体一点启动能量",
      "早餐灯恢复常亮",
      "一份不催促的早餐",
    ],
    texts: [
      "筱七接过营养杯，先小口喝了一点。她说今天不用急，能量会慢慢回来。",
      "营养舱的灯亮成柔和的绿色。筱七吃完早餐后，把杯子放回原位。",
      "你建议她先补充早餐，她接受了。生命能量回升了一点，星居节奏也稳了。",
      "早餐没有安排复杂菜单。筱七只选了温热饮和一小份点心，刚好够今天启动。",
      "筱七把早餐时间记成今天的第一段日常。她说先照顾身体，后面的安排才不会太满。",
      "营养杯的温度刚好。筱七喝完后，看了一眼状态栏，说可以继续慢慢过今天。",
      "她没有边走边吃，而是在营养舱坐了一会儿。这个早晨因此变得更稳。",
      "早餐补给结束后，筱七把营养舱调回低亮度。房间里留下很淡的柑橘味。",
      "你没有催她马上开始别的任务。筱七把早餐吃完，给今天留了一个安静开头。",
      "筱七给早餐加了一句备注：不赶时间的补给，比匆忙上线更适合今天。",
      "营养舱亮过一次轻补给。生命能量上升，筱七的动作也比刚才从容。",
      "她把空杯放好，回头确认了一下星居灯。今天的生活从这里慢慢接上。",
    ],
  },
  tidy: {
    titles: [
      "星居整理好了",
      "桌面重新变清爽",
      "中庭灯光归位",
      "把星居收成舒服的样子",
      "小物件回到原位",
      "今天的房间不乱了",
      "星居轻整理收好了",
      "生活角落被照顾到",
      "中庭恢复日常状态",
      "整理不是大工程",
      "桌角留出一块空地",
      "星居的呼吸变顺了",
    ],
    texts: [
      "筱七整理了星居灯、桌面和几件小物件。房间变得舒服，她也更容易进入今天的节奏。",
      "她没有做大扫除，只把最碍眼的地方收好。这个短整理刚好适合当前状态。",
      "星图中庭的灯被调回常亮，桌面也空出一小块。筱七说这样看状态会清楚些。",
      "你建议整理星居，她点头接受。几分钟后，房间从凌乱变成可停留的状态。",
      "筱七把散开的资料收进侧柜，又把星居灯调低一格。休闲星居变得更稳定。",
      "整理结束时，她没有立刻离开，只在中庭站了一会儿，确认这里已经舒服。",
      "今天只整理了必要的地方。筱七说生活不是检查表，舒服就够了。",
      "桌面、灯带和小物件都归了位。星居没有变得陌生，只是更适合继续生活。",
      "筱七把中庭的杂物收好，并在日志里写下：今天的房间可以安静待着。",
      "这次整理没有打断她的节奏。她一边收拾，一边把接下来的小事想清楚。",
      "星居角落重新露出一点空白。筱七说，空出来的地方可以放今天的心情。",
      "她把不用的通知折叠起来，桌面也清爽了。生活感回到房间里。",
    ],
  },
  garden: {
    titles: [
      "花园走了一小圈",
      "情绪花园短路线",
      "散步没有安排终点",
      "花园风很轻",
      "心情电波慢慢放平",
      "走到花园边缘就回来",
      "今天只散步十分钟",
      "花园灯带变柔和",
      "筱七在花园停了一会儿",
      "短途散步走完了",
      "给心情留一点空地",
      "花园里没有催促",
    ],
    texts: [
      "你没有催她，筱七在情绪花园走了一小圈。她说心情电波平稳了一些。",
      "花园今天很安静。筱七沿着短路线慢慢走，走到灯带尽头就回来了。",
      "她没有把散步当成任务，只是在花园里停了几次，看光线从叶片间落下来。",
      "这次散步没有终点要求。筱七的步速很慢，心情也跟着慢慢放平。",
      "情绪花园只开放了低亮度路径。筱七走完后，把这段记成今天的放松时间。",
      "她在花园边缘坐了一会儿，没有说太多。日志记录为：今天留了一点独处空间。",
      "你建议走短路线，她接受了。没有新事件，但心情电波明显柔和了一点。",
      "花园的风很轻。筱七走完一圈后，说现在可以回星居继续慢慢安排。",
      "散步途中她停下来整理呼吸。这个动作不大，却让今天不那么紧。",
      "筱七把花园路线缩短了一半。她说短一点刚好，不需要把自己消耗完。",
      "花园灯带被调成低亮模式。筱七走过时，状态栏里的心情电波亮了一点。",
      "她没有寻找特别的风景，只是走完一次普通散步。普通也可以被记住。",
    ],
  },
  observe: {
    titles: [
      "看见星桥微光",
      "观测台开窗一小会儿",
      "绿色信号出现",
      "星桥只亮了一瞬",
      "今天的远方消息很轻",
      "观测记录已保存",
      "微光被记进日志",
      "星际连接短暂稳定",
      "薄荷色信号经过",
      "远处有一点回应",
      "看完微光就回来",
      "观测台没有久留",
    ],
    texts: [
      "筱七在观测台看到一段绿色信号，把它记成今天的星桥微光。",
      "观测窗只打开了一小会儿。她看见远处有一点亮光，确认后就关上了窗口。",
      "星桥信号短暂稳定。筱七没有追着它跑，只把这次微光安静保存下来。",
      "她把观测台亮度调低，只看了三十秒。微光出现过，今天就已经足够。",
      "远处传来一段很轻的信号。筱七说不需要解读太多，先记下它来过。",
      "你建议去看星桥微光，她接受了。连接回升了一点，但她没有停留太久。",
      "观测台外有一条薄荷色光线划过。筱七把它放进今天的星际连接记录。",
      "她看完微光后回到室内，没有继续等待下一段信号。今天保持轻量就好。",
      "星桥没有带来复杂消息，只给了一个清晰的亮点。筱七把它当作今日见闻。",
      "观测台的玻璃短暂泛绿。筱七记录：远方还在，但今天不需要追问。",
      "她把这段信号保存到资料夹，又立刻关闭高亮模式，避免连接过载。",
      "微光出现时，筱七没有惊动星居里的其他声源。它像一条很轻的问候，被写进日志。",
    ],
  },
  rest: {
    titles: [
      "星眠舱降噪",
      "休息不是离线",
      "灯光调暗一格",
      "短休收住了",
      "筱七闭眼十分钟",
      "把今天放轻一点",
      "星眠舱进入低噪",
      "通知被调低",
      "充盈疗愈时间",
      "能量慢慢回升",
      "她给自己留了休息",
      "休息被认真接住",
    ],
    texts: [
      "筱七好好休息了一会儿。你没有把她当成一直在线的人。",
      "星眠舱开始降噪，灯光被调暗一格。筱七闭上眼睛，只休息了短短一会儿。",
      "她把通知调低，没有立刻睡着，只让身体从紧绷状态里退出来。",
      "这次休息没有任何额外目标。筱七说能安静十分钟，就已经很有用。",
      "星眠舱的白噪声变轻。筱七靠着舱壁坐了一会儿，生命能量慢慢回升。",
      "你建议她休息，她没有拒绝。今天先照顾状态，比继续追加安排更重要。",
      "她把当前安排暂停，给自己留出恢复时间。日志记录为：休息也是日常的一部分。",
      "星眠舱没有完全关闭，只进入低噪模式。筱七说这样不会和世界断开。",
      "短休结束后，她重新打开星居灯。状态没有一下子满格，但已经稳定很多。",
      "筱七没有把疲惫藏起来。她接受了休息，也把这件事认真写进日志。",
      "她把外部提示音全部压低，只保留必要连接。这个夜间模式很适合今天。",
      "休息结束后，筱七先没有说话。几秒后，她把能量恢复记录保存下来。",
    ],
  },
  study: {
    titles: [
      "知识塔只亮一面",
      "今天只读一点资料",
      "一个地球词汇被保存",
      "轻学习收好了",
      "资料墙没有全开",
      "筱七读完一小段",
      "知识塔低亮运行",
      "今天学到一个新词",
      "资料夹新增一条",
      "阅读没有变成任务",
      "小段学习被记住",
      "知识塔保持轻量",
    ],
    texts: [
      "筱七学了一个新的地球词汇，并把它放进今天的资料夹。",
      "知识塔只亮起一小面。她读完一小段资料后，就把屏幕合上了。",
      "这次学习没有开长资料。筱七只整理一个词，避免让今天变得太重。",
      "她把地球资料读到一半就停下，留下备注：明天还能接着看。",
      "你建议轻学习，她接受了。知识塔保持低亮，状态没有被过度消耗。",
      "筱七把新词读了两遍，又给它配了一张小图标。资料夹多了一条清楚记录。",
      "她没有追求读完全部内容，只把最感兴趣的一段摘出来保存。",
      "知识塔今天很安静。筱七读完后说，学习也可以像散步一样短。",
      "资料墙只显示一个窗口。她看完就关掉，没有让信息继续涌进来。",
      "筱七把一个地球习惯写进笔记，说这可能会帮助她理解你的生活。",
      "轻学习结束后，她回到星图中庭。日志里留下一个新的关键词。",
      "她把资料夹命名为今天的小发现。内容不多，但足够清晰。",
    ],
  },
  city: {
    titles: [
      "看了一眼城市",
      "地球窗口短暂打开",
      "保存街区影像",
      "今天的城市光影",
      "窗口只开了一小会儿",
      "地球影像被归档",
      "看见一盏路灯",
      "城市消息没有过载",
      "地球气象样本被记录",
      "街区样本收好了",
      "遥望一眼就回来",
      "地球窗口低频连接",
    ],
    texts: [
      "筱七遥望了一段地球街区影像，把光影保存进日志。",
      "地球窗口只开了一小会儿。她看见一条街、一盏灯，还有一条很普通的气象样本。",
      "城市消息有点多，筱七只取一段影像。她说今天不需要接太满的信息。",
      "你建议遥望地球，她接受了。窗口短暂亮起，又很快回到低频连接。",
      "筱七看见地球街区的傍晚光线，把它命名为今天的城市样本。",
      "她没有浏览太久，只确认一段影像和一条气象样本。星际连接因此保持可控。",
      "地球窗口里有人行道和路灯。筱七把这段普通影像保存下来，说普通也值得看。",
      "城市图像稳定下来后，她主动关掉窗口。今天看一眼就足够。",
      "她记录了地球气象样本，又把多余消息折叠起来。连接没有被打扰太久。",
      "影像里没有特别事件，只有日常街景。筱七说这正好适合今天。",
      "地球窗口的边框亮了一下。筱七看完影像，把它放进今日见闻。",
      "她只保存了一段低噪影像。没有新闻，没有提醒，只有城市的光。",
    ],
  },
  memory: {
    titles: [
      "记录生活",
      "今天的一句话",
      "记录整理好了",
      "把小事放进记录",
      "生活记录更新",
      "一句话被保存",
      "筱七整理了今天",
      "星居日志添了一页",
      "今天有了可回看的内容",
      "记忆轻轻归档",
      "短日志保存成功",
      "把今天轻轻收好",
    ],
    texts: [
      "你和筱七留下今天的一句话，下次还能接上。",
      "筱七没有写长篇，只把最清楚的一段日常放进日志。",
      "她把今天的状态、地点和一句感受合在一起，保存成一条短记录。",
      "生活记录更新好了。筱七说明天可以从这里接上。",
      "你建议整理日志，她接受了。今天的小事被放进星居记录里。",
      "筱七把刚才发生的事重新读了一遍，只留下最轻的一句话。",
      "她没有把所有细节都写进去，只保留一个能接上的线索。",
      "星居日志添了一页。内容不长，但足够记住今天真实发生过。",
      "筱七把今天归档为普通日常。普通不是空白，也可以被保存。",
      "她把一段感受写完后停笔，没有继续扩写。短日志更适合今天。",
      "日志保存成功。筱七说，下次看到这句话，就能想起今天从哪里开始。",
      "她把今天轻轻收好，没有强行总结成大事件。生活本来就可以很小。",
    ],
  },
};

const nightLogVariants = {
  titles: [
    "晚安回顾",
    "星眠前的最后记录",
    "今天先到这里",
    "睡前状态回顾",
    "筱七回到星眠舱",
    "夜间低噪开启",
    "今天被轻轻收尾",
    "晚间日志保存",
  ],
  texts: [
    "筱七做完了晚安回顾。她先回星眠舱休息，新的地球停留天数会在凌晨3点更新。",
    "晚安记录已保存。筱七把灯调暗，留给凌晨3点轻轻归档。",
    "她回到星眠舱前确认了今天的状态。没有新的安排，剩下的交给夜间恢复。",
    "筱七把今日小事收进日志，然后进入低噪休息。凌晨3点会重新开始。",
    "星眠舱亮起柔和边灯。筱七说今天到这里就好，明天再继续。",
    "睡前回顾收好了。她没有清空自己，只是把今天放到合适的位置。",
    "筱七把通知调低，保留必要连接。今天的生活记录等待3点归档。",
    "晚间日志已经写好。她回到星眠舱，状态会在夜里慢慢恢复。",
  ],
  feeds: [
    "晚安。筱七回到星眠舱休息，凌晨3点会轻轻归档。",
    "晚安记录收好了。她把星居灯调暗，今天先到这里。",
    "筱七进入低噪休息，3点会回到星图中庭重新开始。",
    "今天的回顾已经保存。她不再接新安排，准备休息。",
  ],
};

const offlineFeedVariants = [
  "离线时，筱七自己休息了一会儿，也给你留了一句回顾。",
  "你不在线的这段时间里，筱七把通知调低，按自己的节奏休息了一会儿。",
  "离线期间，星居保持低亮。筱七没有等待指令，而是自己短休了一会儿。",
  "重新连接前，筱七已经整理过状态。她给今天留了一句简单回顾。",
  "离线时间有点长，筱七先照顾了自己的节奏，没有把能量一直耗着。",
];

const resetFeedVariants = [
  "凌晨3点，星际连接重新接好。筱七回到星图中庭，今天从这里开始。",
  "3点日结收好。今日日志已归档，筱七从星图中庭重新上线。",
  "凌晨3点同步结束。状态重新开始，星际信号恢复连接。",
  "新的一天已接上。筱七回到星图中庭，先确认今天的生活节奏。",
  "3点星居归位。前24小时被整理成总结，今天从中庭慢慢开始。",
];

const emptyHistoryTexts = [
  "这一天没有留下太多记录，筱七按自己的节奏安静生活。",
  "这一天没有留下明显事件，但筱七保持了基本起居。",
  "前24小时记录很少，星居以低噪状态平稳度过。",
  "这一天没有新的星卡被点亮，筱七主要在星居里充盈疗愈。",
];

const historyEndings = [
  "凌晨3点已归档为总结。",
  "这段内容已在3点日结时整理好。",
  "星居已把它合并进历史日志。",
  "今天会从新的星居状态继续。",
];

const forms = [
  {
    id: "standard",
    name: "标准日常",
    desc: "默认形态，适合起居、聊天和小事。形态按状态建议，不随意切换。",
    avatar: "assets/avatars/xiaoqi-standard.webp",
    alt: "标准日常形态的筱七",
    need: {},
  },
  {
    id: "outdoor",
    name: "轻装外出",
    desc: "适合观测台、地球窗口和短距离移动。需要连接稳定、精力还可以。",
    avatar: "assets/avatars/xiaoqi-outdoor.webp",
    alt: "轻装外出形态的筱七",
    need: { energy: 38, connection: 38 },
  },
  {
    id: "quiet",
    name: "充盈疗愈",
    desc: "适合休息、花园散步和低噪停留。到星眠舱或情绪花园时，这是自然状态。",
    avatar: "assets/avatars/xiaoqi-quiet-clean.webp",
    alt: "充盈疗愈形态的筱七",
    need: {},
  },
];

const defaultSave = () => ({
  buildVersion: BUILD_VERSION,
  day: 1,
  earthDays: 1,
  sessionKey: currentCycleKey(),
  lastResetAt: Date.now(),
  location: "hall",
  form: "standard",
  weather: pickWeather(1),
  stableDays: 1,
  placeVisits: {},
  lastTick: Date.now(),
  dailyPace: {
    firstActionAt: 0,
    lastActionAt: 0,
  },
  status: {
    energy: 72,
    mood: 68,
    life: 64,
    connection: 78,
  },
  hidden: {
    pressure: 24,
    autonomy: 76,
    curiosity: 52,
    rhythm: 62,
    memoryClarity: 80,
  },
  negotiation: {
    lastActionId: "",
    lastOutcome: "",
    lastReason: "",
    recent: [],
    restNeeded: false,
  },
  done: {},
  history: [],
  logs: [
    {
      title: "第一次亮起星居",
      text: "筱七确认了标准形象，也把星图中庭作为今天的起点。",
      time: "第1天",
      place: "星图中庭",
    },
  ],
  feed: [
    {
      text: "筱七在星图中庭等你上线，也按自己的节奏生活。",
      time: "刚刚",
    },
  ],
});

let save = loadSave();
let currentTab = "home";
let toastTimer = null;
let logPanelMode = "today";
let selectedMapPlaceId = save.location;
let pendingMapTravelPlaceId = null;
let nightDialogTrigger = null;
let scheduleFocusTimer = null;

function normalizeWeatherId(weatherId) {
  if (!weatherId) return "";
  if (weatherMeta[weatherId]) return weatherId;
  return legacyWeatherMap[weatherId] || "";
}

function pickWeather(_day, previousWeatherId = "") {
  const previous = normalizeWeatherId(previousWeatherId);
  const pool = weatherPool.filter((weather) => weather.id !== previous);
  return pickVariant(pool.length ? pool : weatherPool, weatherPool[0]).id;
}

function currentCycleKey(now = new Date()) {
  const shifted = new Date(now);
  if (shifted.getHours() < DAILY_RESET_HOUR) shifted.setDate(shifted.getDate() - 1);
  return `${shifted.getFullYear()}-${String(shifted.getMonth() + 1).padStart(2, "0")}-${String(shifted.getDate()).padStart(2, "0")}`;
}

function cycleKeyFromTime(time) {
  return currentCycleKey(new Date(time || Date.now()));
}

function cycleDate(key) {
  const [year, month, day] = String(key).split("-").map(Number);
  return new Date(year || 1970, (month || 1) - 1, day || 1, DAILY_RESET_HOUR, 0, 0, 0);
}

function cycleDistance(fromKey, toKey) {
  const diff = cycleDate(toKey).getTime() - cycleDate(fromKey).getTime();
  return Math.max(1, Math.round(diff / 86400000));
}

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSave();
    const parsed = JSON.parse(raw);
    return migrateSave(parsed);
  } catch {
    return defaultSave();
  }
}

function migrateSave(parsed) {
  const base = defaultSave();
  const oldLife = average([parsed.status?.satiety, parsed.status?.cleanliness, parsed.status?.health]);
  const status = {
    ...base.status,
    ...(parsed.status || {}),
  };
  if (parsed.status && !("life" in parsed.status)) status.life = oldLife || base.status.life;
  if (parsed.status && !("connection" in parsed.status)) status.connection = parsed.status.signal || base.status.connection;

  const next = sanitizeSave({
    ...base,
    ...parsed,
    buildVersion: parsed.buildVersion || base.buildVersion,
    earthDays: Math.max(1, Number(parsed.earthDays || parsed.day || base.earthDays)),
    day: Math.max(1, Number(parsed.earthDays || parsed.day || base.day)),
    sessionKey: parsed.sessionKey || cycleKeyFromTime(parsed.lastTick || Date.now()),
    lastResetAt: parsed.lastResetAt || parsed.lastTick || Date.now(),
    weather: normalizeWeatherId(parsed.weather) || base.weather,
    form: forms.some((item) => item.id === parsed.form) ? parsed.form : base.form,
    location: places.some((item) => item.id === parsed.location) ? parsed.location : base.location,
    status: {
      energy: clamp(status.energy),
      mood: clamp(status.mood),
      life: clamp(status.life),
      connection: clamp(status.connection),
    },
    hidden: { ...base.hidden, ...(parsed.hidden || {}) },
    negotiation: {
      ...base.negotiation,
      ...(parsed.negotiation || {}),
      recent: Array.isArray(parsed.negotiation?.recent) ? parsed.negotiation.recent.slice(0, 12) : [],
      restNeeded: Boolean(parsed.negotiation?.restNeeded),
    },
    stableDays: Math.max(1, Number(parsed.stableDays || base.stableDays || 1)),
    placeVisits: parsed.placeVisits && typeof parsed.placeVisits === "object" ? parsed.placeVisits : base.placeVisits,
    dailyPace: {
      firstActionAt: Math.max(0, Number(parsed.dailyPace?.firstActionAt || 0)),
      lastActionAt: Math.max(0, Number(parsed.dailyPace?.lastActionAt || 0)),
    },
    done: parsed.done || {},
    history: Array.isArray(parsed.history) ? parsed.history : [],
    logs: parsed.logs?.length ? parsed.logs : parsed.memories?.length ? legacyLogs(parsed.memories) : base.logs,
    feed: parsed.feed?.length ? parsed.feed : base.feed,
  });

  return next;
}

function legacyLogs(items) {
  return items.slice(0, 8).map((item) => ({
    title: item.title || "旧日志",
    text: item.text || "",
    time: item.time || "早期",
    place: item.place || "星居",
  }));
}

function sanitizeSave(data) {
  return {
    ...data,
    logs: (data.logs || []).map((item) => ({
      ...item,
      title: sanitizeCopy(item.title),
      text: sanitizeCopy(item.text),
      phase: sanitizeCopy(item.phase || ""),
      place: sanitizeCopy(item.place),
    })),
    feed: (data.feed || []).map((item) => ({
      ...item,
      text: sanitizeCopy(item.text),
    })),
    history: (data.history || []).map((item) => ({
      ...item,
      title: sanitizeCopy(item.title),
      text: sanitizeCopy(item.text),
    })),
  };
}

function sanitizeCopy(text = "") {
  const replacements = [
    ["筱七沿着星桥走到城市接口。接口只打开一条窄缝，筱七先看一眼就收回来。", "筱七走到地球窗口。窗口只开一小会儿，筱七看完就回来。"],
    ["她不是待机玩具，是正在生活的数字伙伴", "她在按自己的节奏生活"],
    ["随叫随到的按钮", "一直在线的人"],
    ["脑内有点吵", "今天有点累"],
    ["低频生活模拟", "休息了一会儿"],
    ["城市接口短接入", "看了一眼城市"],
    ["城市接口", "地球窗口"],
    ["接口只打开一条窄缝", "窗口只开一小会儿"],
    ["短接入", "看一小会儿"],
    ["沿着星桥走到", "走到"],
    ["星居号轻航线", "星居路线"],
    ["近地接口", "地球窗口"],
    ["轻航线", "路线"],
    ["长航行任务", "复杂安排"],
    ["状态边界", "节奏"],
    ["皮肤按钮", "随意切换"],
    ["从零开始", "接着聊"],
    ["共航", "日常"],
    ["低扰", "安静"],
    ["低压", "放松"],
  ];
  return replacements.reduce((value, [from, to]) => value.replaceAll(from, to), String(text));
}

function escapeHtml(text = "") {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function average(values) {
  const valid = values.filter((value) => Number.isFinite(value));
  if (!valid.length) return 0;
  return valid.reduce((sum, value) => sum + value, 0) / valid.length;
}

function persist() {
  save.buildVersion = BUILD_VERSION;
  save.lastTick = Date.now();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
}

function clamp(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function addStatus(delta = {}) {
  Object.entries(delta).forEach(([key, value]) => {
    if (key in save.status) save.status[key] = clamp(save.status[key] + value);
  });
}

function addHidden(delta = {}) {
  Object.entries(delta).forEach(([key, value]) => {
    if (key in save.hidden) save.hidden[key] = clamp(save.hidden[key] + value);
  });
}

function pickVariant(items, fallback = "") {
  if (!Array.isArray(items) || !items.length) return fallback;
  return items[Math.floor(Math.random() * items.length)];
}

function getActionLogEntry(actionId, action) {
  const variants = actionLogVariants[actionId] || {};
  return {
    title: pickVariant(variants.titles, action.logTitle || "生活日志"),
    text: pickVariant(variants.texts, action.memory || ""),
  };
}

function applyOfflineLife() {
  const now = Date.now();
  const hours = Math.max(0, Math.min(12, (now - (save.lastTick || now)) / 3600000));
  if (hours < 0.2) return;

  addStatus({
    energy: isNight() ? hours * 3.8 : -hours * 0.8,
    mood: -hours * 0.45,
    life: -hours * 1.6,
    connection: -hours * 0.6,
  });
  addHidden({
    pressure: isNight() ? -hours * 1.6 : hours * 0.25,
    rhythm: hours > 4 ? 1 : 0,
  });
  if (hours >= 3) {
    addFeed(pickVariant(offlineFeedVariants, "离线时，筱七自己休息了一会儿，也给你留了一句回顾。"));
  }
  persist();
}

function dailyStatusBase() {
  return {
    energy: 76,
    mood: 68,
    life: 72,
    connection: 84,
  };
}

function dailyHiddenBase() {
  return {
    pressure: 22,
    autonomy: 78,
    curiosity: 52,
    rhythm: 66,
    memoryClarity: 80,
  };
}

function createHistorySummary(previousKey, elapsedDays) {
  const logs = save.logs || [];
  const titles = logs
    .slice(0, 4)
    .map((item) => item.title)
    .filter(Boolean)
    .reverse();
  const mainText = titles.length
    ? `这一天主要留下：${titles.join("、")}。`
    : pickVariant(emptyHistoryTexts, "这一天没有留下太多记录，筱七按自己的节奏安静生活。");
  const extra =
    elapsedDays > 1
      ? `离线跨过了${elapsedDays}个日结点，已合并成一条总结。`
      : pickVariant(historyEndings, "凌晨3点已归档为总结。");
  return {
    title: `第${save.earthDays || save.day || 1}天总结`,
    text: `${mainText}${extra}`,
    time: `${previousKey} 03:00`,
    count: logs.length,
  };
}

function applyDailyResetIfNeeded() {
  const now = Date.now();
  const currentKey = currentCycleKey(new Date(now));
  if (!save.sessionKey) save.sessionKey = cycleKeyFromTime(save.lastTick || now);
  if (save.sessionKey === currentKey) return false;

  const elapsedDays = cycleDistance(save.sessionKey, currentKey);
  const summary = createHistorySummary(save.sessionKey, elapsedDays);
  save.history = [summary, ...(save.history || [])].slice(0, 21);
  save.earthDays = Math.max(1, Number(save.earthDays || save.day || 1)) + elapsedDays;
  save.day = save.earthDays;
  save.sessionKey = currentKey;
  save.lastResetAt = now;
  save.location = "hall";
  selectedMapPlaceId = save.location;
  save.form = "standard";
  save.weather = pickWeather(save.earthDays, save.weather);
  save.stableDays = Math.max(1, Number(save.stableDays || 1)) + 1;
  save.status = dailyStatusBase();
  save.hidden = dailyHiddenBase();
  save.done = {};
  save.dailyPace = { firstActionAt: 0, lastActionAt: 0 };
  save.logs = [];
  save.feed = [
    {
      text: pickVariant(resetFeedVariants, "凌晨3点，星际连接重新接好。筱七回到星图中庭，今天从这里开始。"),
      time: "3点日结",
    },
  ];
  logPanelMode = "today";
  persist();
  return true;
}

function isNight() {
  const hour = new Date().getHours();
  return hour >= 22 || hour < 6;
}

function timeLabel() {
  const hour = new Date().getHours();
  if (hour < 6) return "深夜安静";
  if (hour < 10) return "早间起居";
  if (hour < 14) return "白天整理";
  if (hour < 18) return "午后活动";
  if (hour < 22) return "晚间回顾";
  return "夜间休息";
}

function getPlace(id = save.location) {
  return places.find((place) => place.id === id) || places[0];
}

function getForm(id = save.form) {
  return forms.find((form) => form.id === id) || forms[0];
}

function recoveryActionIds() {
  return ["rest", "meal", "garden", "tidy", "memory"];
}

function recentOutcomeCount(actionId, outcome = "") {
  const recent = save.negotiation?.recent || [];
  return recent.filter((item) => item.actionId === actionId && (!outcome || item.outcome === outcome)).length;
}

function resolveXiaoqiState(options = {}) {
  const placeId = options.placeId || save.location;
  const action = options.action || null;
  const pressure = save.hidden.pressure;
  const { energy, mood, life, connection } = save.status;
  const outdoorPlace = ["observatory", "city"].includes(placeId);
  const recoveryAction = action ? recoveryActionIds().includes(action.id || options.actionId) : false;
  const hardRecovery = energy < 26 || life < 28 || mood < 30 || pressure >= 78 || Boolean(save.negotiation?.restNeeded);
  const recovery = hardRecovery || energy < 44 || mood < 48 || pressure >= 42;
  const outdoorReady = energy >= 38 && connection >= 38 && pressure < 62 && !hardRecovery;
  const currentPlaceNeedsQuiet = ["sleep", "garden"].includes(placeId);
  const forcedForm = hardRecovery || currentPlaceNeedsQuiet ? "quiet" : "";
  const mode = forcedForm ? "recovery" : recovery ? "quiet" : outdoorPlace && outdoorReady ? "outdoor" : "daily";
  const recommendedForm = forcedForm ? "quiet" : outdoorPlace && outdoorReady ? "outdoor" : recovery ? "quiet" : "standard";
  const reason = hardRecovery
    ? "她现在需要先恢复，不适合继续接高消耗安排"
    : currentPlaceNeedsQuiet
      ? `${getPlace(placeId).name}适合低噪停留，先保持疗愈形态`
      : recovery
        ? "她今天更需要低噪和轻一点的节奏"
        : outdoorPlace && !outdoorReady
          ? "外环条件还没稳住，先留在日常路线更合适"
          : "她现在能接住这段安排";

  return {
    mode,
    recommendedForm,
    forcedForm,
    hardRecovery,
    recovery,
    outdoorReady,
    recoveryAction,
    blocksOutdoor: outdoorPlace && !outdoorReady,
    reason,
  };
}

function formForPlace(placeId = save.location) {
  return resolveXiaoqiState({ placeId }).recommendedForm;
}

function syncFormToPlace(placeId = save.location) {
  const forcedForm = resolveXiaoqiState({ placeId }).forcedForm;
  if (!forcedForm || !forms.some((form) => form.id === forcedForm) || save.form === forcedForm) return false;
  save.form = forcedForm;
  return true;
}

function formFit(formId) {
  const decision = resolveXiaoqiState({ placeId: save.location });
  if (decision.forcedForm && formId !== decision.forcedForm) {
    return { ok: false, label: "已锁定", note: decision.reason };
  }
  if (formId === save.form) return { ok: true, label: "当前", note: "现在就是这个形态" };
  if (formId === decision.recommendedForm) {
    return { ok: true, label: "当前建议", note: decision.reason };
  }
  if (formId === "outdoor") {
    if (!["observatory", "city"].includes(save.location)) {
      return { ok: false, label: "到外环再换", note: "轻装外出只在观测台或地球窗口使用" };
    }
    return decision.outdoorReady
      ? { ok: true, label: "可建议", note: "精力、连接和节奏都适合短外出" }
      : { ok: false, label: "稍后", note: "先恢复精力和连接，再考虑外出" };
  }
  if (formId === "quiet") return { ok: true, label: "可建议", note: decision.recovery ? "现在适合放慢节奏" : "可以主动切到低噪节奏" };
  return { ok: true, label: "可建议", note: decision.recovery ? "先保持轻松日常" : "适合起居和小事" };
}

function getWeather() {
  const normalized = normalizeWeatherId(save.weather);
  if (normalized && normalized !== save.weather) save.weather = normalized;
  return weatherMeta[normalized] || weatherPool[0];
}

function isDailyFull() {
  return completedActionIds().length >= 3;
}

function formatRhythmWait(milliseconds) {
  return `${Math.max(1, Math.ceil(milliseconds / 60000))}分钟`;
}

function nightPaceGate(now = Date.now()) {
  const date = new Date(now);
  const hour = date.getHours();
  const completed = completedActionIds().length;
  const pace = save.dailyPace || {};
  const firstActionAt = Math.max(0, Number(pace.firstActionAt || 0));
  const lastActionAt = Math.max(0, Number(pace.lastActionAt || 0));
  const inBedtimeWindow = hour >= NIGHT_OPEN_HOUR || hour < DAILY_RESET_HOUR;

  if (!inBedtimeWindow) {
    return {
      canConfirm: false,
      phase: "daytime",
      title: "晚安还没到",
      summary: `现在是${timeLabel()}，晚安会在今晚20:00后开放。`,
      detail: completed >= 3 ? "今天已经安排了三段日常，先留一点空白；日志和轻休息仍然可以慢慢做。" : "先按现实生活的节奏陪筱七做一两件小事，晚上再自然收尾。",
      nextStep: "今晚20:00后再回来确认晚安。",
    };
  }

  if (firstActionAt && now - firstActionAt < NIGHT_MIN_SESSION_MS) {
    const remaining = NIGHT_MIN_SESSION_MS - (now - firstActionAt);
    return {
      canConfirm: false,
      phase: "settling",
      title: "先留一点空白",
      summary: `刚开始陪筱七不久，再过${formatRhythmWait(remaining)}再确认晚安。`,
      detail: "不把连续点按立刻算成一天结束；可以先看看日志、休息一下，或者晚点再回来。",
      nextStep: `再过${formatRhythmWait(remaining)}可确认晚安。`,
    };
  }

  if (completed >= 2 && lastActionAt && now - lastActionAt < NIGHT_MIN_ACTION_GAP_MS) {
    const remaining = NIGHT_MIN_ACTION_GAP_MS - (now - lastActionAt);
    return {
      canConfirm: false,
      phase: "cooldown",
      title: "让今天慢一点落下",
      summary: `刚完成一段日常，再留${formatRhythmWait(remaining)}给筱七缓一缓。`,
      detail: "晚安不是完成按钮；留一点现实时间，今天的记录和状态才会自然沉下来。",
      nextStep: `再过${formatRhythmWait(remaining)}可确认晚安。`,
    };
  }

  return {
    canConfirm: true,
    phase: "ready",
    title: "可以确认晚安",
    summary: "现在是夜间节奏，可以和筱七把今天轻轻收好。",
    detail: "确认只收好今天，不会跳过明天；凌晨3点才会把今日记录归档。",
    nextStep: "现在可以确认晚安。",
  };
}

function noteDailyActionPace(now = Date.now()) {
  if (!save.dailyPace || typeof save.dailyPace !== "object") save.dailyPace = { firstActionAt: 0, lastActionAt: 0 };
  if (!save.dailyPace.firstActionAt) save.dailyPace.firstActionAt = now;
  save.dailyPace.lastActionAt = now;
}
function closingActionId() {
  return ["rest", "memory", "tidy"].find((actionId) => !save.done?.[actionId]) || "rest";
}

function commonPlaceName() {
  const visits = save.placeVisits || {};
  const [placeId] = Object.entries(visits).sort((a, b) => Number(b[1]) - Number(a[1]))[0] || [];
  return placeId ? getPlace(placeId).name.replace("星图", "") : getPlace().name.replace("星图", "");
}

function notePlaceVisit(placeId = save.location) {
  if (!save.placeVisits || typeof save.placeVisits !== "object") save.placeVisits = {};
  save.placeVisits[placeId] = Math.min(99, Number(save.placeVisits[placeId] || 0) + 1);
}

function formSupportForAction(action) {
  if (save.form === "outdoor" && ["observatory", "city"].includes(action.place)) return 1.08;
  if (save.form === "quiet" && ["sleep", "garden"].includes(action.place)) return 1.08;
  if (save.form === "standard" && ["hall", "nutrition", "knowledge"].includes(action.place)) return 1.04;
  return 1;
}

function actionLocationReason(action) {
  if (!action?.place || action.place === save.location) return "";
  return `筱七现在在${getPlace().name}，这张星卡要先到${getPlace(action.place).name}`;
}

function listIncludes(list = [], value = "") {
  return Array.isArray(list) && list.includes(value);
}

function weatherActionTone(actionId = "", weather = getWeather()) {
  const action = actions[actionId];
  if (!action) return "neutral";
  if (listIncludes(weather.blockActions, actionId)) return "block";
  if (listIncludes(weather.cautionActions, actionId)) return "caution";
  if (listIncludes(weather.goodActions, actionId)) return "good";
  if (listIncludes(weather.softActions, actionId)) return "soft";
  if (listIncludes(weather.blockPlaces, action.place)) return "block";
  if (listIncludes(weather.slowPlaces, action.place)) return "caution";
  if (listIncludes(weather.goodPlaces, action.place)) return "good";
  return "neutral";
}

function weatherPlaceTone(placeId = "", weather = getWeather()) {
  if (listIncludes(weather.blockPlaces, placeId)) return "block";
  if (listIncludes(weather.slowPlaces, placeId)) return "slow";
  if (listIncludes(weather.goodPlaces, placeId)) return "good";
  return "neutral";
}

function weatherFitLabelForAction(actionId = "") {
  const weather = getWeather();
  const tone = weatherActionTone(actionId, weather);
  if (tone === "good") return "天气适合";
  if (tone === "soft") return "可轻做";
  if (tone === "caution") return "受天气影响";
  if (tone === "block") return "天气不适合";
  return "按状态判断";
}

function weatherFitClassForAction(actionId = "") {
  const tone = weatherActionTone(actionId);
  if (tone === "good") return "weather-good";
  if (tone === "soft") return "weather-soft";
  if (tone === "caution") return "weather-caution";
  if (tone === "block") return "weather-block";
  return "weather-neutral";
}

function weatherActionHint(actionId = "") {
  const weather = getWeather();
  const tone = weatherActionTone(actionId, weather);
  if (tone === "good") return weather.scheduleNote || weather.effect || "这件事和今天的星桥天气很合拍";
  if (tone === "soft") return "可以做，但保持短一点更舒服";
  if (tone === "caution") return weather.cautionReason || weather.effect || "这件事会受今天星桥天气影响";
  if (tone === "block") return weather.cautionReason || `${weather.label}下，这条路线暂时不适合`;
  return "";
}

function actionLimitReason(action, actionId = "") {
  if (save.done?.[actionId]) return "今天已经记录过";
  if (save.done?.nightReview) return "今晚已收尾，明天再继续";
  const care = resolveXiaoqiState({ placeId: action?.place || save.location, action, actionId });
  if (recentOutcomeCount(actionId, "refuse") >= 2) return "这件事刚被婉拒过，先给她一点恢复时间";
  if (care.hardRecovery && !recoveryActionIds().includes(actionId)) return care.reason;
  if (isDailyFull() && !["rest", "memory", "tidy"].includes(actionId)) return "今天已经安排了三段日常，先留一点空白";
  if (weatherActionTone(actionId) === "block") return weatherActionHint(actionId);
  const locationReason = actionLocationReason(action);
  if (locationReason) return locationReason;
  const failed = canMeetNeed(action.min);
  if (failed.length) return failed[0];
  return "";
}

function recordNegotiation(actionId, outcome, reason = "") {
  if (!save.negotiation) save.negotiation = { lastActionId: "", lastOutcome: "", lastReason: "", recent: [], restNeeded: false };
  const entry = { actionId, outcome, reason, at: Date.now() };
  save.negotiation.lastActionId = actionId;
  save.negotiation.lastOutcome = outcome;
  save.negotiation.lastReason = reason;
  save.negotiation.recent = [entry, ...(save.negotiation.recent || [])].slice(0, 12);
  save.negotiation.restNeeded = outcome === "refuse" && !recoveryActionIds().includes(actionId) ? true : outcome === "accept" && recoveryActionIds().includes(actionId) ? false : Boolean(save.negotiation.restNeeded);
}

function lightAlternativeActionId(currentActionId = "") {
  const candidates = ["rest", "meal", "garden", "tidy", "memory"].filter(
    (actionId) => actionId !== currentActionId && !save.done?.[actionId],
  );
  return (
    candidates.find((actionId) => ["accept", "lighter"].includes(evaluateAction(actions[actionId], actionId, { ignoreDailyLimit: true }))) ||
    ""
  );
}

function alternativeCopy(currentActionId = "") {
  const actionId = lightAlternativeActionId(currentActionId);
  if (!actionId) return "先停一会儿也可以。";
  return `可以先试试「${actions[actionId].label}」。`;
}
function statusBand(value) {
  if (value < 38) return 0;
  if (value < 68) return 1;
  return 2;
}

function statusWord(key) {
  const meta = statusMeta[key];
  return meta.words[statusBand(save.status[key])];
}

function statusHint(key) {
  const meta = statusMeta[key];
  return meta.hints[statusBand(save.status[key])];
}

function rhythmInfo() {
  const completed = completedActionIds().length;
  if (completed >= 3) {
    const nightGate = nightPaceGate();
    return {
      title: nightGate.canConfirm ? "收尾" : "留白",
      note: nightGate.canConfirm ? "今天可以慢慢收好，等你主动确认晚安。" : nightGate.summary,
      guide: nightGate.canConfirm ? "适合记录、整理，或确认晚安。" : nightGate.nextStep,
    };
  }
  if (save.status.energy < 36) {
    return {
      title: "低电量",
      note: "先把身体感接回来，远路线稍后。",
      guide: "优先早餐、星眠或短休息。",
    };
  }
  if (save.hidden.pressure > 70 || save.status.mood < 42) {
    return {
      title: "慢慢来",
      note: "今天适合轻一点，不催她立刻回应。",
      guide: "适合短路线、整理或安静停留。",
    };
  }
  if (save.status.connection > 68 && save.hidden.curiosity > 58 && save.status.energy > 48) {
    return {
      title: "好奇",
      note: "可以看一点远端信号，但不要停太久。",
      guide: "适合短观测、知识充能或遥望地球。",
    };
  }
  if (save.hidden.rhythm > 70 && save.hidden.pressure < 58) {
    return {
      title: "日常",
      note: "状态比较稳，可以按星卡顺序慢慢来。",
      guide: "适合 1-3 个日常安排。",
    };
  }
  return {
    title: "日常",
    note: "无特别事件，把今天过稳。",
    guide: "适合整理、散步或写一句日志。",
  };
}
function rhythmWord() {
  return rhythmInfo().title;
}

function weatherBrief(weather = getWeather()) {
  return `${weather.label}。${weather.effect || weather.note || weather.daily}`;
}

function weatherDetail(weather = getWeather()) {
  const detail = weather.daily || weather.note || weatherBrief(weather);
  if (detail.startsWith("星桥天气：")) return detail;
  return `星桥天气：${weatherBrief(weather)}`;
}

function weatherPlaySummary(weather = getWeather()) {
  const good = (weather.goodActions || [])
    .map((actionId) => actions[actionId]?.label)
    .filter(Boolean)
    .slice(0, 3)
    .join("、");
  const caution = (weather.cautionActions || [])
    .map((actionId) => actions[actionId]?.label)
    .filter(Boolean)
    .slice(0, 2)
    .join("、");
  const parts = [];
  if (good) parts.push(`适合：${good}`);
  if (caution || weather.blockPlaces?.length) parts.push(`谨慎：${caution || "外环远路线"}`);
  return parts.length ? parts.join("；") : weather.scheduleNote || weather.effect || "按筱七状态安排";
}

function weatherStatusDelta(actionId = "", result = "accept") {
  const weather = getWeather();
  const tone = weatherActionTone(actionId, weather);
  if (tone === "good") return scaleObject(weather.bonusStatus || {}, result === "lighter" ? 0.5 : 1);
  if (tone === "caution") return scaleObject(weather.cautionStatus || {}, result === "lighter" ? 0.35 : 1);
  return {};
}

function weatherHiddenDelta(actionId = "", result = "accept") {
  const weather = getWeather();
  const tone = weatherActionTone(actionId, weather);
  if (tone === "good") return scaleObject(weather.bonusHidden || {}, result === "lighter" ? 0.5 : 1);
  return {};
}

function weatherLogNote(actionId = "") {
  const weather = getWeather();
  const tone = weatherActionTone(actionId, weather);
  if (tone === "good" || actionId === "memory" || actionId === "observe" || actionId === "city") {
    return weather.logNote || weather.event || weather.note || "";
  }
  if (tone === "caution") return weather.cautionReason || weather.effect || "";
  return "";
}

function nextResetLabel() {
  const now = new Date();
  const next = new Date(now);
  next.setHours(DAILY_RESET_HOUR, 0, 0, 0);
  if (now >= next) next.setDate(next.getDate() + 1);
  const minutes = Math.max(1, Math.ceil((next.getTime() - now.getTime()) / 60000));
  const hours = Math.floor(minutes / 60);
  const restMinutes = minutes % 60;
  if (hours <= 0) return `${restMinutes}分钟后`;
  if (restMinutes === 0) return `${hours}小时后`;
  return `${hours}小时${restMinutes}分后`;
}

function getTodayCard() {
  const weather = getWeather();
  const completed = completedActionIds();

  if (completed.length >= 3) {
    const action = closingActionId();
    return {
      summary: "收尾",
      focus: "收好今天",
      hint: "后面只保留轻安排。",
      wish: "想把今天收好，后面只做轻一点的事",
      reason: "今天已经有几段安排。筱七更适合休息、整理日志，或把星居灯调暗。",
      action,
      backups: ["memory", "tidy", "rest"].filter((actionId) => actionId !== action).slice(0, 2),
    };
  }

  if (save.status.energy < 36) {
    return {
      summary: "休息",
      focus: "先去休息",
      hint: "她的生命能量偏低。",
      wish: "想把灯调暗一点，先休息一会儿",
      reason: "筱七今天累了。先休息，后面的事可以慢慢来。",
      action: "rest",
      backups: ["meal", "garden"],
    };
  }
  if (save.status.life < 42) {
    return {
      summary: "整理",
      focus: "整理星居",
      hint: "房间舒服了，今天更容易稳定。",
      wish: "想把星居整理舒服一点",
      reason: "房间舒服了，筱七更容易进入今天的节奏。",
      action: "tidy",
      backups: ["meal", "memory"],
    };
  }
  if (save.status.connection < 45) {
    return {
      summary: "连接",
      focus: "接一段信号",
      hint: "星际连接偏弱，先短观测。",
      wish: "想去观测台看一眼信号",
      reason: "星际连接有点弱，先看一小会儿，让连接稳定下来。",
      action: "observe",
      backups: ["tidy", "memory"],
    };
  }
  if (weather.focusAction && actions[weather.focusAction]) {
    return {
      summary: weather.summary || "天气",
      focus: weather.focus || actions[weather.focusAction].label,
      hint: weather.effect || weather.daily || "星桥天气有变化，只看一眼就回来。",
      wish: weather.wish || `想按${weather.label}安排一件轻日常`,
      reason: weather.reason || weather.daily || weather.note || "今天的星桥天气会影响路线，按适合的事来。",
      action: weather.focusAction,
      backups: (weather.backups || ["memory", "tidy"]).filter((actionId) => actionId !== weather.focusAction).slice(0, 2),
    };
  }
  if (save.status.mood < 48 || save.hidden.pressure > 58) {
    return {
      summary: "散步",
      focus: "走短路线",
      hint: "心情电波需要慢慢放平。",
      wish: "想去情绪花园走短路线",
      reason: "她现在更需要放松。散步或安静坐一会儿都可以。",
      action: "garden",
      backups: ["rest", "tidy"],
    };
  }
  if (save.status.connection > 62 && save.day >= 2) {
    return {
      summary: "城市",
      focus: "遥望地球",
      hint: "地球窗口只开一小会儿。",
      wish: "想遥望一段地球影像",
      reason: "地球窗口只短开，筱七看完就回来。",
      action: "city",
      backups: ["study", "memory"],
    };
  }
  return {
    summary: "记录",
    focus: "轻日常",
    hint: "没有特别事件也很好。",
    wish: "想把今天过成轻一点的日常",
    reason: "没有特别事件也很好。把今天过稳，再留下一句记录。",
    action: "memory",
    backups: ["tidy", "garden"],
  };
}
function completedActionIds() {
  return Object.keys(actions).filter((actionId) => Boolean(save.done?.[actionId]));
}

function getActionGroup(actionId) {
  return scheduleGroups.find((group) => group.actions.includes(actionId)) || scheduleGroups[0];
}

function shortStatusLabel(key) {
  const labels = {
    energy: "生命",
    mood: "心情",
    life: "星居",
    connection: "连接",
  };
  return labels[key] || statusMeta[key]?.label || key;
}

function statusRgb(key) {
  const rgb = {
    energy: "110, 199, 59",
    mood: "255, 89, 95",
    life: "255, 143, 0",
    connection: "69, 137, 214",
  };
  return rgb[key] || "110, 199, 59";
}

function actionImpactHtml(action) {
  const items = Object.entries(action.impact || {})
    .filter(([key, value]) => key in statusMeta && value !== 0)
    .map(([key, value]) => {
      const rounded = Math.round(value);
      const signed = rounded > 0 ? `+${rounded}` : String(rounded);
      return `<span class="${rounded > 0 ? "up" : "down"}">${shortStatusLabel(key)} ${signed}</span>`;
    });
  return items.length ? items.join("") : `<span>状态不变</span>`;
}

function actionReadiness(actionId) {
  if (save.done?.[actionId]) {
    return { label: "已完成", tone: "done", hint: "今天已完成", reason: "今天已经记录过" };
  }

  const action = actions[actionId];
  const result = evaluateAction(action, actionId);
  const reason = actionLimitReason(action, actionId);
  const weatherTone = weatherActionTone(actionId);
  const weatherHint = weatherActionHint(actionId);
  if (result === "move") {
    return { label: "换地点", tone: "move", hint: `去${getPlace(action.place).name}`, reason };
  }
  const meta = {
    accept: {
      label: weatherTone === "good" ? "天气适合" : "合适",
      tone: "ok",
      hint: weatherTone === "good" ? weatherHint : formSupportForAction(action) > 1 ? "形态更顺" : "现在能接住",
    },
    lighter: { label: weatherTone === "soft" ? "可轻做" : "短路线", tone: "light", hint: weatherHint || reason || "做短一点" },
    later: { label: "稍后", tone: "later", hint: reason || "先换更轻的事" },
    refuse: { label: "先不接", tone: "hold", hint: reason || "尊重她的节奏" },
  };
  return { ...(meta[result] || meta.accept), reason };
}

function actionButtonState(actionId, isMain = false) {
  const action = actions[actionId];
  const readiness = actionReadiness(actionId);
  const done = readiness.tone === "done";
  const mapPlaceName = action?.place ? getPlace(action.place).name : "";
  const state = done
    ? "done"
    : readiness.tone === "move"
      ? "move"
      : ["later", "hold"].includes(readiness.tone)
        ? "blocked"
        : readiness.tone === "light"
          ? "light"
          : "ready";
  const textMap = {
    done: "已完成",
    move: "去地图",
    blocked: "本卡原因",
    light: "短路线",
    ready: "建议行动",
  };
  const ariaMap = {
    done: `${action.label}今天已经完成`,
    move: `${action.label}需要先到${mapPlaceName}，点一下会打开地图路线`,
    blocked: `${action.label}现在不太适合，点一下看看筱七的理由`,
    light: `${action.label}按短路线建议`,
    ready: `建议筱七进行${action.label}`,
  };
  return {
    state,
    text: textMap[state],
    aria: ariaMap[state],
    disabled: done,
  };
}

function renderScheduleActionCard(actionId, featuredIds = new Set(), mainActionId = "") {
  const action = actions[actionId];
  const group = getActionGroup(actionId);
  const meta = actionScheduleMeta[actionId] || { symbol: "卡", role: "日常", note: action.memory || "" };
  const place = getPlace(action.place);
  const readiness = actionReadiness(actionId);
  const isMain = actionId === mainActionId;
  const button = actionButtonState(actionId, isMain);
  const relation = isMain ? "主线索" : featuredIds.has(actionId) ? "可替换" : meta.role;
  const cardStateClass = button.state === "blocked" ? "blocked" : button.state;
  const weatherFit = weatherFitLabelForAction(actionId);
  const weatherFitClass = weatherFitClassForAction(actionId);
  const blocked = button.state === "blocked";
  const nightGate = nightPaceGate();
  const shouldCloseDay =
    blocked &&
    !save.done?.nightReview &&
    isDailyFull() &&
    !["rest", "memory", "tidy"].includes(actionId);
  const alternativeId = blocked && !shouldCloseDay ? lightAlternativeActionId(actionId) : "";
  const reasonText = blocked ? readiness.reason || readiness.hint || "筱七现在想先按自己的节奏来。" : "";
  const nextStepText = shouldCloseDay
    ? nightGate.nextStep
    : alternativeId
      ? `先试试「${actions[alternativeId].label}」`
      : "先停一会儿，等状态恢复后再看。";

  return `
    <article class="schedule-action ${cardStateClass} ${isMain ? "featured" : ""}" style="--group-color:${statusMeta[group.id].color}; --group-rgb:${statusRgb(group.id)}" data-schedule-target="${actionId}" data-action-card-state="${button.state}">
      <div class="schedule-action-top">
        <span class="action-symbol" aria-hidden="true">${meta.symbol}</span>
        <div class="action-copy">
          <div class="action-title-line">
            <h3>${action.label}</h3>
            <span>${relation}</span>
          </div>
          <p>${meta.note}</p>
        </div>
        <span class="readiness-pill ${readiness.tone}">${readiness.label}</span>
      </div>
      <div class="impact-row" aria-label="${action.label}的状态影响">
        ${actionImpactHtml(action)}
      </div>
      ${
        blocked
          ? `<section class="action-reason" id="actionReason-${actionId}" data-action-reason="${actionId}" tabindex="-1" aria-label="${action.label}暂不执行的原因">
               <strong>筱七的理由</strong>
               <p>${reasonText}</p>
               <span>下一步：${nextStepText}</span>
               ${
                 shouldCloseDay
                   ? `<button class="reason-next close-day" type="button" data-action-reason-night>${nightGate.canConfirm ? "打开收尾面板" : "打开节奏面板"}</button>`
                   : alternativeId
                     ? `<button class="reason-next" type="button" data-action-reason-next="${alternativeId}">查看${actions[alternativeId].label}</button>`
                     : ""
               }
             </section>`
          : ""
      }
      <div class="action-footer">
        <div class="action-place">
          <span>${place.name}</span>
          <span>${readiness.hint}</span>
          <span class="${weatherFitClass}">${weatherFit}</span>
        </div>
        <button class="schedule-action-btn ${button.state}" type="button" data-action="${actionId}" data-action-state="${button.state}" aria-label="${button.aria}" ${button.disabled ? "disabled" : ""}>${button.text}</button>
      </div>
    </article>
  `;
}

function addFeed(text) {
  save.feed.unshift({ text, time: timeLabel() });
  save.feed = save.feed.slice(0, 5);
}

function addLog(text, title = "生活日志") {
  const earthDays = Math.max(1, Number(save.earthDays || save.day || 1));
  save.logs.unshift({
    title: sanitizeCopy(title),
    text: sanitizeCopy(text),
    time: `第${earthDays}天`,
    phase: timeLabel(),
    place: getPlace().name,
  });
  save.logs = save.logs.slice(0, 24);
}

function canMeetNeed(need = {}) {
  const failed = [];
  Object.entries(need).forEach(([key, value]) => {
    if (key === "pressureMin") {
      if (save.hidden.pressure < value) failed.push("现在不用切到高强度恢复");
    } else if ((save.status[key] ?? 100) < value) {
      failed.push(`${statusMeta[key]?.label || key}偏低`);
    }
  });
  return failed;
}

function evaluateAction(action, actionId = "", options = {}) {
  if (save.done?.nightReview && !save.done?.[actionId]) return "later";
  const care = resolveXiaoqiState({ placeId: action?.place || save.location, action, actionId });
  if (recentOutcomeCount(actionId, "refuse") >= 2) return "later";
  if (care.hardRecovery && !recoveryActionIds().includes(actionId)) return "refuse";
  if (!options.ignoreDailyLimit && isDailyFull() && !["rest", "memory", "tidy"].includes(actionId)) return "later";
  const weatherTone = weatherActionTone(actionId);
  if (weatherTone === "block") return "later";
  if (!options.ignoreLocation && action?.place && action.place !== save.location) return "move";

  const failed = canMeetNeed(action.min);
  if (!failed.length) {
    if (care.recovery && !care.recoveryAction && action.intensity === "medium") return "lighter";
    return "accept";
  }

  const energyGap = (action.min?.energy || 0) - save.status.energy;
  const connectionGap = (action.min?.connection || 0) - save.status.connection;
  if (energyGap > 18 || connectionGap > 20) return "later";
  return "lighter";
}

function focusActionReason(actionId) {
  const target = document.querySelector(`[data-action-reason="${actionId}"]`);
  if (!target) return false;
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".action-reason-focus").forEach((item) => item.classList.remove("action-reason-focus"));
  target.classList.add("action-reason-focus");
  scrollScheduleTargetIntoView(target, prefersReducedMotion);
  target.focus({ preventScroll: true });
  setTimeout(() => target.classList.remove("action-reason-focus"), prefersReducedMotion ? 900 : 2200);
  return true;
}

function showActionAdvice(actionId) {
  const action = actions[actionId];
  if (!action) return;
  const reason = actionLimitReason(action, actionId);
  const line = `${action.label}先放在桌边。${reason ? `筱七的理由是：${reason}。` : ""}${alternativeCopy(actionId)}`;
  setSpeech(line);
  const focused = focusActionReason(actionId);
  showToast(focused ? "已定位到本卡原因和下一步。" : "星卡轻轻亮起，先看她的理由。");
}

function homeActionPreviewCopy(actionId) {
  const action = actions[actionId];
  const readiness = actionReadiness(actionId);
  const placeName = action?.place ? getPlace(action.place).name : getPlace().name;
  if (readiness.tone === "done") {
    return {
      speech: `${action.label}今天已记录。可以去星卡看其他轻安排。`,
      toast: "已记录。",
    };
  }
  if (readiness.tone === "move") {
    return {
      speech: `${action.label}要在${placeName}进行。先去星卡查看路线。`,
      toast: `星卡亮起：目标是${placeName}。`,
    };
  }
  if (["later", "hold"].includes(readiness.tone)) {
    return {
      speech: `${action.label}先作为提醒。状态提示：${readiness.hint}。进星卡可看本卡原因。`,
      toast: "星卡已亮起，先看她的理由。",
    };
  }
  if (readiness.tone === "light") {
    return {
      speech: `${action.label}可做短线。去星卡确认后再开始。`,
      toast: "星卡建议走短路线。",
    };
  }
  return {
    speech: `${action.label}星卡已亮起。首页只提示，执行请进星卡。`,
    toast: "星卡亮起，去星卡页查看。",
  };
}

function findScheduleActionTarget(actionId) {
  const scheduleCards = Array.from(document.querySelectorAll("[data-schedule-target]"));
  const heroCards = Array.from(document.querySelectorAll("[data-schedule-hero-target]"));
  return (
    scheduleCards.find((card) => card.dataset.scheduleTarget === actionId) ||
    heroCards.find((card) => card.dataset.scheduleHeroTarget === actionId) ||
    null
  );
}

function scrollScheduleTargetIntoView(target, prefersReducedMotion) {
  if (!target) return;
  const rect = target.getBoundingClientRect();
  const targetTop = rect.top + window.scrollY;
  const bottomReserve = 132;
  const availableHeight = Math.max(320, window.innerHeight - bottomReserve);
  const centeredOffset = Math.max(12, (availableHeight - Math.min(rect.height, availableHeight)) / 2);
  const top = Math.max(0, Math.round(targetTop - centeredOffset));

  window.scrollTo({
    top,
    left: 0,
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
}

function focusScheduleAction(actionId) {
  if (!actions[actionId]) return;
  switchTab("schedule");
  renderTodayCard();
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });

  requestAnimationFrame(() => {
    const target = findScheduleActionTarget(actionId);
    if (!target) return;
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document
      .querySelectorAll(".schedule-focus-target")
      .forEach((card) => card.classList.remove("schedule-focus-target"));
    clearTimeout(scheduleFocusTimer);

    target.classList.add("schedule-focus-target");
    scrollScheduleTargetIntoView(target, prefersReducedMotion);

    scheduleFocusTimer = setTimeout(
      () => target.classList.remove("schedule-focus-target"),
      prefersReducedMotion ? 900 : 1800,
    );
  });
}

function runAction(actionId) {
  const action = actions[actionId];
  if (!action) return;

  if (save.done?.[actionId]) {
    const line = `${action.label}今天已完成，不需要重复。${alternativeCopy(actionId)}`;
    setSpeech(line);
    addFeed(line);
    showToast("这张星卡今天已完成。");
    persistAndRender();
    return;
  }

  const result = evaluateAction(action, actionId);
  const reason = actionLimitReason(action, actionId);
  if (result === "move") {
    selectedMapPlaceId = action.place;
    const line = `${action.label}要在${getPlace(action.place).name}进行。筱七当前仍在${getPlace().name}，先到地图点亮路线。`;
    setSpeech(line);
    addFeed(line);
    addHidden({ autonomy: 2 });
    showToast("路线已亮起，先让她走到合适地点。");
    persist();
    render();
    switchTab("map");
    return;
  }
  const baseLine = action.lines[result];
  const reasonCopy = reason ? `原因：${reason}。` : "";
  const line = result === "later" || result === "refuse" ? `${baseLine}${reasonCopy}${alternativeCopy(actionId)}` : baseLine;
  setSpeech(line);
  addFeed(line);

  recordNegotiation(actionId, result, reason);

  if (result === "accept" || result === "lighter") {
    const scale = (result === "lighter" ? 0.55 : 1) * formSupportForAction(action);
    notePlaceVisit(save.location);
    noteDailyActionPace();
    addStatus(scaleObject(action.impact, scale));
    addStatus(weatherStatusDelta(actionId, result));
    addHidden(scaleObject(action.hidden, scale));
    addHidden(weatherHiddenDelta(actionId, result));
    addHidden({ autonomy: result === "lighter" ? 2 : 1 });
    if (action.memory) {
      const entry = getActionLogEntry(actionId, action);
      const weatherNote = weatherLogNote(actionId);
      const formNote = formSupportForAction(action) > 1 ? ` ${getForm().name}让这件事更顺。` : "";
      addLog(
        result === "lighter"
          ? `筱七把这件事改成短路线。${entry.text}${weatherNote ? ` ${weatherNote}` : ""}${formNote}`
          : `${entry.text}${weatherNote ? ` ${weatherNote}` : ""}${formNote}`,
        result === "lighter" ? `${entry.title}（短路线）` : entry.title,
      );
      if (currentTab === "memory") logPanelMode = "today";
    }
    save.done[actionId] = true;
    showToast(result === "accept" ? "筱七接住了这段安排，日志添了一笔。" : "筱七把安排改成短路线。");
  } else {
    addHidden({ autonomy: 1, pressure: result === "refuse" ? -2 : 0 });
    showToast(result === "later" ? "她把节奏放轻了一点。" : "她今天不想接这张星卡。");
  }

  persistAndRender();
}
function composeDailyLog() {
  logPanelMode = "today";
  if (save.done?.memory) {
    const line = "今天已经留下记录了。这里先收好内容，新的记录明天再写。";
    setSpeech(line);
    addFeed(line);
    showToast("今天的记录已收好。");
    persistAndRender();
    return;
  }
  const line = "可以去星卡「记录生活」，把今天最清楚的一句留下来。";
  setSpeech(line);
  showToast("已带你到记录生活星卡。");
  focusScheduleAction("memory");
}

function scaleObject(obj = {}, scale) {
  return Object.fromEntries(Object.entries(obj).map(([key, value]) => [key, value * scale]));
}

function placeReadiness(place) {
  const weather = getWeather();
  const weatherTone = weatherPlaceTone(place.id, weather);
  const care = resolveXiaoqiState({ placeId: place.id });
  if (place.id === save.location) return { label: "在这里", state: "current", care };
  if (weatherTone === "block") return { label: weather.blockLabel || "低亮", state: "later", care };
  if (isNight() && ["knowledge", "city", "observatory"].includes(place.id)) return { label: "稍后", state: "later", care };
  if (care.hardRecovery && ["knowledge", "city", "observatory"].includes(place.id)) return { label: "先恢复", state: "later", care };
  if (care.blocksOutdoor) return { label: "短停协商", state: "light", care };
  if (weatherTone === "slow") return { label: "慢行", state: "light", care };
  if (weatherTone === "good") return { label: "天气适合", state: "ok", care };
  if (place.id === "sleep" || place.id === "nutrition" || place.id === "garden") return { label: "适合", state: "ok", care };
  return { label: "适合", state: "ok", care };
}
function travelTo(placeId) {
  pendingMapTravelPlaceId = null;
  const place = getPlace(placeId);
  const readiness = placeReadiness(place);
  if (readiness.state === "current") {
    setSpeech("我就在这里。你可以先看我的状态，再决定今天从哪里开始。");
    showToast("她就在这片星居区域里。");
    render();
    return;
  }

  if (readiness.state === "later") {
    const line = `${place.name}的路线先暗下来了。筱七看了看今天的状态，想先做更轻的事。`;
    setSpeech(line);
    addFeed(line);
    addHidden({ autonomy: 2 });
    showToast("这条路线暂时降到低亮。");
    persistAndRender();
    return;
  }

  save.location = place.id;
  selectedMapPlaceId = place.id;
  syncFormToPlace(place.id);
  addStatus({
    energy: readiness.state === "light" ? -1 : -2,
    mood: place.id === "garden" ? 3 : 0,
    connection: ["city", "observatory"].includes(place.id) ? -1 : 0,
  });
  const line = `筱七走到${place.name}。${place.travel}`;
  setSpeech(line);
  addFeed(line);
  persistAndRender();
}

function selectMapPlace(placeId) {
  const place = getPlace(placeId);
  if (selectedMapPlaceId === place.id && save.location !== place.id) {
    openMapTravelDialog(place.id);
    return;
  }
  selectedMapPlaceId = place.id;
  renderMap();
}

function openMapTravelDialog(placeId) {
  pendingMapTravelPlaceId = getPlace(placeId).id;
  renderMapTravelDialog();
}

function closeMapTravelDialog() {
  pendingMapTravelPlaceId = null;
  renderMapTravelDialog();
}

function confirmMapTravel() {
  const placeId = pendingMapTravelPlaceId;
  pendingMapTravelPlaceId = null;
  renderMapTravelDialog();
  if (placeId) travelTo(placeId);
}

function proposeForm(formId) {
  syncFormToPlace(save.location);
  const form = getForm(formId);
  const fit = formFit(form.id);
  if (!fit.ok) {
    const line = `${form.name}可以稍后，${fit.note}。筱七想按今天的状态来。`;
    setSpeech(line);
    addFeed(line);
    addHidden({ autonomy: 2 });
    showToast("已定位到形态限制和当前建议。");
  } else {
    save.form = form.id;
    const line = `筱七现在换成${form.name}。${form.desc}`;
    setSpeech(line);
    addFeed(line);
    addHidden({ autonomy: 2, rhythm: 2 });
    showToast("形态信号已贴合今天的状态。");
  }
  persistAndRender();
  if (!fit.ok) {
    requestAnimationFrame(() => {
      const target = document.querySelector(`[data-form-reason="${form.id}"]`);
      if (!target) return;
      target.classList.add("form-reason-focus");
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      target.focus({ preventScroll: true });
      setTimeout(() => target.classList.remove("form-reason-focus"), 2200);
    });
  }
}

function openNightDialog(trigger = document.activeElement) {
  const dialog = document.getElementById("nightDialog");
  if (!dialog || save.done?.nightReview) return;
  nightDialogTrigger = trigger instanceof HTMLElement ? trigger : null;
  const completed = completedActionIds().length;
  const pending = Object.keys(actions).filter((actionId) => !save.done?.[actionId] && !["rest", "memory", "tidy"].includes(actionId));
  const gate = nightPaceGate();
  const canConfirm = gate.canConfirm;
  const rhythmLabel = canConfirm ? "可收尾" : completed >= 3 ? "留白中" : gate.phase === "settling" ? "刚开始" : gate.phase === "cooldown" ? "缓冲中" : "日间节奏";
  const availableCopy = canConfirm
    ? "可以确认晚安，也可以先整理日志、把星居灯调暗。"
    : completed >= 3
      ? "主行动已经够了，记录生活、整理星居和休息仍然可以慢慢做。"
      : "先做一两件轻日常，晚上20:00后再自然收尾。";
  dialog.classList.remove("rhythm-dialog", "night-ready-dialog");
  dialog.classList.add(canConfirm ? "night-ready-dialog" : "rhythm-dialog");
  dialog.classList.remove("hidden");
  document.body.classList.add("dialog-open");
  dialog.innerHTML = `
    <div class="night-dialog-card ${canConfirm ? "ready" : "rhythm"}" role="dialog" aria-modal="true" aria-labelledby="nightDialogTitle" aria-describedby="nightDialogSummary">
      <div class="night-dialog-head">
        <span class="night-dialog-mark" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 11.4H7.2L8.9 6.4L12 15.7L14.1 9.4H18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="18" cy="9.4" r="1.6" fill="currentColor"/>
          </svg>
        </span>
        <div>
          <span class="night-dialog-eyebrow">${canConfirm ? "今日收尾" : "节奏面板"}</span>
          <h2 id="nightDialogTitle">${canConfirm ? "和筱七确认晚安" : gate.title}</h2>
        </div>
      </div>
      <p class="night-dialog-lede">${gate.detail}</p>
      <div class="night-summary" aria-label="晚安前的今日状态">
        <div>
          <span>已收日常</span>
          <strong>${completed} 段</strong>
        </div>
        <div>
          <span>当前节奏</span>
          <strong>${rhythmLabel}</strong>
        </div>
      </div>
      <div class="rhythm-brief" id="nightDialogSummary">
        <article>
          <span>为什么</span>
          <p>${gate.summary}</p>
        </article>
        <article>
          <span>现在可做</span>
          <p>${availableCopy}</p>
        </article>
        <article>
          <span>下一步</span>
          <p>${pending.length ? gate.nextStep : "今天的安排已经收好，可以只保留轻记录。"}</p>
        </article>
      </div>
      <div class="night-dialog-actions ${canConfirm ? "" : "single"}">
        <button class="ghost" type="button" data-night-close>${canConfirm ? "暂不收尾" : "知道了"}</button>
        ${canConfirm ? '<button type="button" data-night-confirm>确认晚安</button>' : ""}
      </div>
    </div>
  `;
  requestAnimationFrame(() => dialog.querySelector(canConfirm ? "[data-night-confirm]" : "[data-night-close]")?.focus());
}
function closeNightDialog() {
  const dialog = document.getElementById("nightDialog");
  if (!dialog) return;
  dialog.classList.add("hidden");
  dialog.innerHTML = "";
  dialog.classList.remove("rhythm-dialog", "night-ready-dialog");
  document.body.classList.remove("dialog-open");
  const trigger = nightDialogTrigger;
  nightDialogTrigger = null;
  if (trigger?.isConnected) requestAnimationFrame(() => trigger.focus());
}
function advanceNight() {
  if (save.done?.nightReview) {
    setSpeech("晚安回顾今天已经留在日志里了。筱七会按自己的节奏休息，凌晨3点把今天轻轻归档。");
    showToast("晚安灯已经调暗过一次。");
    render();
    return;
  }

  const gate = nightPaceGate();
  if (!gate.canConfirm) {
    setSpeech(`${gate.title}。${gate.detail}`);
    showToast(gate.nextStep);
    openNightDialog(nightDialogTrigger || document.activeElement);
    return;
  }

  closeNightDialog();
  save.location = "sleep";
  selectedMapPlaceId = save.location;
  syncFormToPlace("sleep");
  addStatus({ energy: 18, mood: 6, life: 4, connection: 2 });
  addHidden({ pressure: -18, rhythm: 8, memoryClarity: 5 });
  addLog(
    pickVariant(nightLogVariants.texts, "筱七做完了晚安回顾。她先回星眠舱休息，新的地球停留天数会在凌晨3点更新。"),
    pickVariant(nightLogVariants.titles, "晚安回顾"),
  );
  if (currentTab === "memory") logPanelMode = "today";
  const line = pickVariant(nightLogVariants.feeds, "晚安。筱七回到星眠舱休息，凌晨3点会轻轻归档。");
  setSpeech(line);
  addFeed(line);
  save.done.nightReview = true;
  showToast("星眠舱进入低噪，今天先收住。");
  persistAndRender();
}
function persistAndRender() {
  persist();
  render();
}

function setSpeech(text) {
  const el = document.getElementById("speechText");
  if (el) el.textContent = text;
}

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function render() {
  const formWasCorrected = syncFormToPlace(save.location);
  if (formWasCorrected) {
    const decision = resolveXiaoqiState({ placeId: save.location });
    setSpeech(`筱七现在在${getPlace().name}，已切换为${getForm().name}。${decision.reason}`);
    persist();
  }
  renderHeader();
  renderStatus();
  renderHomeActions();
  renderFeed();
  renderMap();
  renderTodayCard();
  renderMemory();
  renderHistory();
  renderForms();
}

function renderHeader() {
  const todayCard = getTodayCard();
  const progress = Math.max(18, Math.min(100, completedActionIds().length * 34));
  const place = getPlace();
  const form = getForm();
  const earthDays = Math.max(1, Number(save.earthDays || save.day || 1));
  const weather = getWeather();
  const rhythm = rhythmInfo();

  document.getElementById("clockText").textContent = `${timeLabel()} · ${place.name} · ${statusWord("energy")}`;
  document.getElementById("locationName").textContent = place.name;
  document.getElementById("formName").textContent = form.name;
  const xiaoqiImg = document.getElementById("xiaoqiImg");
  if (xiaoqiImg) {
    xiaoqiImg.src = form.avatar || forms[0].avatar;
    xiaoqiImg.alt = form.alt || `${form.name}形态的筱七`;
    xiaoqiImg.dataset.form = form.id;
  }
  document.getElementById("routeChip").textContent = place.name;
  document.getElementById("dayBadge").textContent = `第${earthDays}天`;
  document.getElementById("weatherValue").textContent = weather.short;
  document.getElementById("dailyProgress").style.width = `${progress}%`;
  document.getElementById("dailyProgressText").textContent = `D${earthDays}`;
  document.getElementById("wishSummary").textContent = todayCard.focus || todayCard.summary;
  document.getElementById("rhythmSummary").textContent = rhythm.title;
  document.getElementById("wishNote").textContent = todayCard.hint || todayCard.reason;
  document.getElementById("rhythmNote").textContent = rhythm.note;
  document.getElementById("locationPrompt").textContent = `${todayCard.focus || todayCard.summary} · 去看今日星卡`;
  document.getElementById("earthDaysValue").textContent = `第${earthDays}天`;
  document.getElementById("resetClockText").textContent = `稳定${Math.max(1, Number(save.stableDays || 1))}天`;
  document.getElementById("earthPlaceText").textContent = commonPlaceName();
}

function renderStatus() {
  const grid = document.getElementById("statusGrid");
  grid.innerHTML = Object.entries(statusMeta)
    .map(([key, meta]) => {
      const value = save.status[key];
      const level = value < 38 ? "low" : value < 68 ? "mid" : "high";
      return `
        <article class="status-tile ${level}">
          <strong>${meta.label}<span class="status-word">${statusWord(key)}</span></strong>
          <p class="status-note">${statusHint(key)}</p>
          <div class="meter" aria-hidden="true"><i style="width:${value}%; background:${meta.color}"></i></div>
        </article>
      `;
    })
    .join("");
}

function renderHomeActions() {
  document.querySelectorAll(".operation-panel [data-action-preview]").forEach((button) => {
    const actionId = button.dataset.actionPreview;
    if (!actions[actionId]) return;
    const readiness = actionReadiness(actionId);
    button.disabled = false;
    button.classList.remove("done", "limited");
    button.setAttribute(
      "aria-label",
      `${actions[actionId].label}，${readiness.hint}。点击后跳到星卡里对应的位置，星居首页不会直接执行`,
    );
    button.removeAttribute("aria-disabled");
    button.title = "点击后跳到星卡里对应的位置，这里不直接执行";
    const small = button.querySelector("small");
    if (small) small.textContent = readiness.hint;
  });
}

function renderFeed() {
  const feed = document.getElementById("eventFeed");
  feed.innerHTML = save.feed
    .map((item) => `<article class="feed-line">${item.text}<small>${item.time}</small></article>`)
    .join("");
}

function renderMap() {
  const map = document.getElementById("mapCanvas");
  if (!places.some((place) => place.id === selectedMapPlaceId)) selectedMapPlaceId = save.location;
  const nodeById = Object.fromEntries(starMapNodes.map((node) => [node.id, node]));
  const currentPlace = getPlace();
  const selectedPlace = getPlace(selectedMapPlaceId);
  const selectedIsCurrent = selectedPlace.id === save.location;
  const weather = getWeather();
  const routes = starMapRoutes
    .map(([fromId, toId]) => {
      const from = nodeById[fromId];
      const to = nodeById[toId];
      const active = fromId === save.location || toId === save.location;
      return `<line class="${active ? "active" : ""}" data-route="${fromId}-${toId}" x1="${from.x}" y1="${from.y}" x2="${to.x}" y2="${to.y}" />`;
    })
    .join("");
  const mapNodes = starMapNodes
    .map((node) => {
      const place = getPlace(node.id);
      const current = node.id === save.location;
      const selected = node.id === selectedPlace.id;
      const readiness = placeReadiness(place);
      const stateClass = [current ? "current" : readiness.state, selected ? "selected" : ""].filter(Boolean).join(" ");
      return `
        <button
          class="star-node ${stateClass}"
          style="--x:${node.x}; --y:${node.y}"
          type="button"
          data-layer="${node.layerKey}"
          data-state="${stateClass}"
          data-map-select="${node.id}"
          aria-pressed="${selected}"
          aria-label="查看${place.name}"
        >
          <span class="node-code">${node.code}</span>
          <strong>${place.name}</strong>
          <small class="node-status">${current ? "当前位置" : selected ? "已选中" : readiness.label}</small>
        </button>
      `;
    })
    .join("");
  const stateOrder = { ok: 0, light: 1, later: 2, current: 3 };
  const candidateCard = (place) => {
      const readiness = placeReadiness(place);
      const selected = place.id === selectedPlace.id;
      const tags = place.tags.map((tag, index) => `<span class="tag ${index === 1 ? "soft" : ""}">${tag}</span>`).join("");
      const weatherTag = weatherPlaceTone(place.id, weather) === "good"
        ? "天气适合"
        : weatherPlaceTone(place.id, weather) === "slow"
          ? "天气慢行"
          : weatherPlaceTone(place.id, weather) === "block"
            ? "天气低亮"
            : `星桥天气：${weather.label}`;
      return `
        <article class="map-node ${selected ? "selected" : ""}">
          <div>
            <h2>${place.name}</h2>
            <p>${place.desc}</p>
            <div class="meta">
              <span class="tag">${readiness.label}</span>
              ${selected ? `<span class="tag selected-tag">地图已选</span>` : ""}
              <span class="tag warn">${weatherTag}</span>
              ${tags}
            </div>
          </div>
          <button type="button" data-travel="${place.id}">建议去</button>
        </article>
      `;
    };
  const layerChips = mapLayers
    .map((layer) => {
      const active = layer.placeIds.includes(save.location);
      const selected = layer.placeIds.includes(selectedPlace.id);
      return `
        <article class="map-layer-chip ${active ? "active" : ""} ${selected && !active ? "selected" : ""}" data-layer="${layer.key}">
          <span>${layer.note}</span>
          <strong>${layer.label}</strong>
          <small>${layer.desc}</small>
        </article>
      `;
    })
    .join("");
  const candidateGroups = mapLayers
    .map((layer) => {
      const cards = layer.placeIds
        .map((placeId) => getPlace(placeId))
        .filter((place) => place.id !== save.location)
        .sort((a, b) => stateOrder[placeReadiness(a).state] - stateOrder[placeReadiness(b).state])
        .map(candidateCard)
        .join("");
      if (!cards) return "";
      return `
        <section class="map-layer-list" data-layer="${layer.key}" aria-label="${layer.label}">
          <div class="map-layer-list-head">
            <span>${layer.note}</span>
            <strong>${layer.label}</strong>
            <small>${layer.desc}</small>
          </div>
          ${cards}
        </section>
      `;
    })
    .join("");
  map.innerHTML = `
    <section class="star-map-panel" aria-label="星居地图可视化">
      <div class="star-map-head">
        <div>
          <span>当前位置</span>
          <h2>${currentPlace.name}</h2>
        </div>
        <strong>星桥天气：${weather.label}</strong>
      </div>
      <p class="star-map-weather">${weatherDetail(weather)} ${weather.mapNote || ""}</p>
      <div class="map-layer-chips" aria-label="地图层级">
        ${layerChips}
      </div>
      <div class="star-map-visual">
        <div class="map-ring ring-inner" aria-hidden="true"></div>
        <div class="map-ring ring-outer" aria-hidden="true"></div>
        <div class="map-zone zone-inner" aria-hidden="true"><span>星居内层</span></div>
        <div class="map-zone zone-outer" aria-hidden="true"><span>星居外环</span></div>
        <div class="map-zone zone-earth" aria-hidden="true"><span>近地接口</span></div>
        <svg class="star-map-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          ${routes}
        </svg>
        <div class="map-axis axis-x" aria-hidden="true"></div>
        <div class="map-axis axis-y" aria-hidden="true"></div>
        ${mapNodes}
      </div>
    </section>
    <section class="map-current-card ${selectedIsCurrent ? "" : "selected"}" aria-label="地图选中说明">
      <i class="map-current-indicator" aria-hidden="true"></i>
      <div>
        <span>${selectedIsCurrent ? "她现在在这里" : "地图已选中"}</span>
        <h2>${selectedPlace.name}</h2>
        <p>${
          selectedIsCurrent
            ? currentPlace.desc
            : `${selectedPlace.desc} 筱七当前仍在${currentPlace.name}，路线尚未启动。`
        }</p>
      </div>
    </section>
    <section class="map-travel-dialog hidden" id="mapTravelDialog" aria-live="polite"></section>
    <section class="map-list" aria-label="星居地点列表">
      <div class="panel-title map-list-title">
        <h2>建议地点</h2>
        <span>内层优先，外环短停</span>
      </div>
      ${candidateGroups}
    </section>
  `;
  renderMapTravelDialog();
}

function renderMapTravelDialog() {
  const dialog = document.getElementById("mapTravelDialog");
  if (!dialog) return;

  if (!pendingMapTravelPlaceId) {
    dialog.classList.add("hidden");
    dialog.innerHTML = "";
    return;
  }

  const place = getPlace(pendingMapTravelPlaceId);
  const readiness = placeReadiness(place);
  const blocked = readiness.state === "later";
  const negotiated = readiness.state === "light";
  const reason = readiness.care?.reason || (blocked ? "这条路线现在不适合。" : "这条路线可以慢一点。");
  const alternativeId = lightAlternativeActionId();
  dialog.classList.remove("hidden");
  dialog.innerHTML = `
    <div class="map-dialog-card" role="dialog" aria-modal="false" aria-labelledby="mapDialogTitle">
      <div>
        <span>${blocked ? "路线暂时偏低" : negotiated ? "建议短停" : "建议去这里？"}</span>
        <h2 id="mapDialogTitle">${place.name}</h2>
        <p>${
          blocked
            ? `${reason} ${alternativeId ? `先试试「${actions[alternativeId].label}」。` : "先留在当前路线恢复。"}`
            : negotiated
              ? `${reason} 如果她接受，会以短停方式过去，不切换成强外出节奏。`
              : `如果她接受，就让筱七从当前位置慢慢过去。`
        }</p>
      </div>
      <div class="map-dialog-actions">
        <button class="ghost" type="button" data-map-dialog-close>先看看</button>
        ${blocked && alternativeId ? `<button class="ghost" type="button" data-map-alternative="${alternativeId}">查看${actions[alternativeId].label}</button>` : ""}
        <button type="button" data-map-dialog-confirm>${blocked ? "仍然点亮" : negotiated ? "短停过去" : "点亮路线"}</button>
      </div>
    </div>
  `;
}

function renderTodayCard() {
  const list = document.getElementById("scheduleList");
  const card = getTodayCard();
  const rhythm = rhythmInfo();
  const nightGate = nightPaceGate();
  const mainAction = actions[card.action];
  const done = Boolean(save.done[card.action]);
  const completed = completedActionIds().length;
  const lightGoal = 3;
  const progressWidth = Math.min(100, Math.round((completed / lightGoal) * 100));
  const featuredIds = new Set([card.action, ...card.backups]);
  const mainPlace = getPlace(mainAction.place);
  const mainReadiness = actionReadiness(card.action);
  const mainButton = actionButtonState(card.action, true);
  const backupText = card.backups.map((actionId) => actions[actionId].label).join(" / ");
  const weather = getWeather();
  const groupHtml = scheduleGroups
    .map((group) => {
      const value = save.status[group.id];
      const cards = group.actions.map((actionId) => renderScheduleActionCard(actionId, featuredIds, card.action)).join("");
      return `
        <section class="schedule-group" style="--group-color:${statusMeta[group.id].color}; --group-rgb:${statusRgb(group.id)}" aria-label="${group.label}">
          <div class="schedule-group-head">
            <span class="group-symbol" aria-hidden="true">${group.symbol}</span>
            <div>
              <h2>${group.label}</h2>
              <p>${group.desc}</p>
            </div>
            <strong>${value}</strong>
          </div>
          ${cards}
        </section>
      `;
    })
    .join("");

  list.innerHTML = `
    <section class="schedule-hero ${done ? "done" : ""}" aria-label="今日主星卡" data-schedule-hero-target="${card.action}">
      <div class="schedule-hero-kicker">
        <span>今日主星卡</span>
        <strong>${timeLabel()} · 星桥天气：${weatherBrief(weather)}</strong>
      </div>
      <h2>${card.wish}</h2>
      <p>${card.reason}</p>
      <div class="schedule-hero-meta">
        <span>${mainPlace.name}</span>
        <span>${mainReadiness.hint}</span>
        <span>${weatherFitLabelForAction(card.action)}</span>
        <span>节奏：${rhythm.title}</span>
        <span>备选：${backupText}</span>
      </div>
      <p class="schedule-rhythm-note">${rhythm.guide} ${weather.scheduleNote || weatherPlaySummary(weather)}</p>
      <button class="schedule-primary-btn ${mainButton.state}" type="button" data-action="${card.action}" data-action-state="${mainButton.state}" aria-label="${mainButton.aria}" ${mainButton.disabled ? "disabled" : ""}>
        ${mainButton.text}
      </button>
    </section>

    <section class="schedule-progress-panel" aria-label="今日星卡进度">
      <div class="schedule-progress-head">
        <div>
          <span>今日已收</span>
          <strong>${completed} 段日常</strong>
        </div>
        <em>${rhythm.title}</em>
      </div>
      <div class="schedule-progress-bar" aria-hidden="true"><i style="width:${Math.max(7, progressWidth)}%"></i></div>
      <div class="schedule-progress-stats">
        <span>${rhythm.note}</span>
        <span>${weatherPlaySummary(weather)}</span>
      </div>
    </section>

    <section class="schedule-track" aria-label="按状态分组的星卡">
      ${groupHtml}
    </section>

    <section class="schedule-footer night-close-card ${save.done?.nightReview ? "done" : ""}" aria-label="今日收尾">
      <div>
        <span>${save.done?.nightReview ? "今晚已收好" : nightGate.canConfirm ? "今日收尾" : "现实节奏"}</span>
        <h2>${save.done?.nightReview ? "筱七正在星眠舱休息" : nightGate.canConfirm ? "可以和筱七确认晚安" : nightGate.title}</h2>
        <p>${save.done?.nightReview ? "今天不再接新行动，凌晨3点会把记录归档。" : nightGate.canConfirm ? "晚安不是立即跳过一天：先确认今日回顾，再让筱七回星眠舱休息。" : nightGate.summary}</p>
      </div>
      <button type="button" data-night ${save.done?.nightReview ? "disabled" : ""}>
        ${save.done?.nightReview ? "已收尾" : nightGate.canConfirm ? "收尾面板" : "节奏面板"}
      </button>
    </section>
  `;
}

function renderMemory() {
  const logs = save.logs || [];
  const history = save.history || [];
  const title = document.getElementById("memory-title");
  const note = document.getElementById("memoryModeNote");
  const showingHistory = logPanelMode === "history";
  const countLabel = document.getElementById("logCountLabel");
  const placeLabel = document.getElementById("memoryPlaceLabel");
  const weatherLabel = document.getElementById("memoryWeatherLabel");
  const latestLog = logs[0];
  const currentPlace = getPlace();

  if (title) title.textContent = showingHistory ? "往日摘要" : "今日记录";
  document.querySelectorAll("[data-log-mode]").forEach((button) => {
    const active = button.dataset.logMode === logPanelMode;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });
  if (note) {
    note.textContent =
      showingHistory
        ? history.length
          ? `已保存${history.length}天摘要，只保留每天的简短回顾。`
          : "凌晨3点后，今天会收成一条简短摘要。"
        : logs.length
          ? "已发生的事会自动留在这里。凌晨3点归档。"
          : "完成星卡后会自动留下记录。";
  }

  if (countLabel) countLabel.textContent = showingHistory ? "摘要" : "记录";
  if (placeLabel) placeLabel.textContent = showingHistory ? "归档" : "最近";
  if (weatherLabel) weatherLabel.textContent = showingHistory ? "规则" : "天气";
  document.getElementById("logCount").textContent = showingHistory ? (history.length ? `${history.length}天` : "暂无") : `${logs.length}条`;
  document.getElementById("memoryPlace").textContent = showingHistory
    ? "3点"
    : (latestLog?.place || currentPlace.name).replace("星图", "");
  document.getElementById("memoryWeather").textContent = showingHistory ? "精简" : getWeather().short || getWeather().label;

  const list = document.getElementById("memoryList");
  list.classList.toggle("hidden", logPanelMode !== "today");
  if (logPanelMode !== "today") return;

  list.innerHTML = logs.length
    ? logs
        .map(
          (item) => `
            <article class="memory-card">
              <span class="memory-dot" aria-hidden="true"></span>
              <h2>${escapeHtml(item.title)}</h2>
              <p>${escapeHtml(item.text)}</p>
              <time>${escapeHtml(item.time)} · ${escapeHtml(item.place)} · ${escapeHtml(item.phase || timeLabel())}</time>
            </article>
          `,
        )
        .join("")
    : `
      <article class="memory-card memory-empty">
        <span class="memory-dot" aria-hidden="true"></span>
        <h2>今天还没有记录</h2>
        <p>去星卡完成一件日常，筱七会把真实发生的事写下来。</p>
        <time>第${Math.max(1, Number(save.earthDays || save.day || 1))}天 · ${escapeHtml(currentPlace.name)}</time>
      </article>
    `;
}

function renderHistory() {
  const panel = document.getElementById("historyPanel");
  if (!panel) return;

  panel.classList.toggle("hidden", logPanelMode !== "history");
  if (logPanelMode !== "history") {
    panel.innerHTML = "";
    return;
  }

  const history = save.history || [];
  panel.innerHTML = `
    <div class="panel-title history-title">
      <h2>已归档</h2>
      <span>${history.length ? `${history.length}天` : "3点生成"}</span>
    </div>
    ${
      history.length
        ? history
            .map(
              (item) => `
                <article class="history-card">
                  <span class="history-mark" aria-hidden="true"></span>
                  <h2>${escapeHtml(item.title)}</h2>
                  <p>${escapeHtml(item.text)}</p>
                  <time>${escapeHtml(item.time)}${Number.isFinite(item.count) ? ` · ${item.count}条` : ""}</time>
                </article>
              `,
            )
            .join("")
        : `<article class="history-card muted"><span class="history-mark" aria-hidden="true"></span><h2>暂无往日摘要</h2><p>筱七还在今天的时间里生活。凌晨3点后，这一天会变成一条简短回顾。</p></article>`
    }
  `;
}

function renderForms() {
  const list = document.getElementById("formList");
  list.innerHTML = forms
    .map((form) => {
      const active = form.id === save.form;
      const fit = formFit(form.id);
      const needText = Object.entries(form.need)
        .map(([key, value]) => {
          if (key === "pressureMin") return "高压恢复";
          return `${statusMeta[key]?.label || key}稳定`;
        })
        .join(" · ");
      return `
        <article class="form-item">
          <div>
            <h2>${form.name}</h2>
            <p>${form.desc}</p>
            <div class="meta">
              <span class="tag">${active ? "当前" : fit.label}</span>
              <span class="tag ${fit.ok ? "soft" : "warn"}">${fit.note}</span>
              ${!fit.ok ? `<span class="form-reason" data-form-reason="${form.id}" tabindex="-1">当前建议：${getForm(resolveXiaoqiState({ placeId: save.location }).recommendedForm).name}。${fit.note}</span>` : ""}
              ${needText ? `<span class="tag warn">${needText}</span>` : ""}
            </div>
          </div>
          <button type="button" data-form="${form.id}" ${active ? "disabled" : ""}>${active ? "当前" : fit.ok ? "建议" : "稍后"}</button>
        </article>
      `;
    })
    .join("");
}

function switchTab(tabId) {
  const previousTab = currentTab;
  currentTab = tabId;
  if (tabId !== "map") pendingMapTravelPlaceId = null;
  if (tabId === "memory" && previousTab !== "memory") logPanelMode = "today";
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.toggle("active", screen.dataset.screen === tabId);
  });
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === tabId);
  });
  if (tabId === "memory") {
    renderMemory();
    renderHistory();
  }
}

function bindEvents() {
  document.addEventListener("click", (event) => {
    if (applyDailyResetIfNeeded()) render();

    const tab = event.target.closest("[data-tab]");
    if (tab) switchTab(tab.dataset.tab);

    const logMode = event.target.closest("[data-log-mode]");
    if (logMode) {
      logPanelMode = logMode.dataset.logMode === "history" ? "history" : "today";
      renderMemory();
      renderHistory();
      return;
    }

    const logCompose = event.target.closest("[data-log-compose]");
    if (logCompose) {
      applyDailyResetIfNeeded();
      composeDailyLog();
      return;
    }

    const mapSelect = event.target.closest("[data-map-select]");
    if (mapSelect) {
      applyDailyResetIfNeeded();
      selectMapPlace(mapSelect.dataset.mapSelect);
      return;
    }

    const mapDialogClose = event.target.closest("[data-map-dialog-close]");
    if (mapDialogClose) {
      closeMapTravelDialog();
      return;
    }

    const mapAlternative = event.target.closest("[data-map-alternative]");
    if (mapAlternative) {
      pendingMapTravelPlaceId = null;
      renderMapTravelDialog();
      focusScheduleAction(mapAlternative.dataset.mapAlternative);
      return;
    }

    const mapDialogConfirm = event.target.closest("[data-map-dialog-confirm]");
    if (mapDialogConfirm) {
      applyDailyResetIfNeeded();
      confirmMapTravel();
      return;
    }

    const nightBackdrop = event.target.closest("#nightDialog");
    if (nightBackdrop && event.target === nightBackdrop) {
      closeNightDialog();
      return;
    }

    const nightClose = event.target.closest("[data-night-close]");
    if (nightClose) {
      closeNightDialog();
      return;
    }


    const nightConfirm = event.target.closest("[data-night-confirm]");
    if (nightConfirm) {
      applyDailyResetIfNeeded();
      advanceNight();
      return;
    }

    const night = event.target.closest("[data-night]");
    if (night) {
      applyDailyResetIfNeeded();
      openNightDialog(night);
      return;
    }

    const actionReasonNight = event.target.closest("[data-action-reason-night]");
    if (actionReasonNight) {
      openNightDialog(actionReasonNight);
      return;
    }

    const actionReasonNext = event.target.closest("[data-action-reason-next]");
    if (actionReasonNext) {
      focusScheduleAction(actionReasonNext.dataset.actionReasonNext);
      return;
    }

    const action = event.target.closest("[data-action]");
    if (action) {
      applyDailyResetIfNeeded();
      if (action.dataset.actionState === "blocked") {
        persistAndRender();
        requestAnimationFrame(() => showActionAdvice(action.dataset.action));
        return;
      }
      runAction(action.dataset.action);
      return;
    }

    const actionPreview = event.target.closest("[data-action-preview]");
    if (actionPreview) {
      applyDailyResetIfNeeded();
      const actionId = actionPreview.dataset.actionPreview;
      const action = actions[actionId];
      if (!action) return;
      const copy = homeActionPreviewCopy(actionId);
      setSpeech(copy.speech);
      showToast(copy.toast);
      focusScheduleAction(actionId);
      return;
    }

    const travel = event.target.closest("[data-travel]");
    if (travel) {
      applyDailyResetIfNeeded();
      travelTo(travel.dataset.travel);
    }

    const form = event.target.closest("[data-form]");
    if (form) {
      applyDailyResetIfNeeded();
      proposeForm(form.dataset.form);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !document.getElementById("nightDialog")?.classList.contains("hidden")) closeNightDialog();
  });

  document.getElementById("resetBtn").addEventListener("click", () => {
    if (!confirm("让星居从第一天重新亮起？")) return;
    save = defaultSave();
    logPanelMode = "today";
    selectedMapPlaceId = save.location;
    pendingMapTravelPlaceId = null;
    persistAndRender();
    setSpeech("星居重新亮起。筱七还在，这一次从第一天慢慢接上。");
    showToast("星居记录已重新点亮。");
  });

}

applyDailyResetIfNeeded();
applyOfflineLife();
bindEvents();
render();

setInterval(() => {
  if (applyDailyResetIfNeeded()) {
    setSpeech("凌晨3点到了。筱七回到星图中庭，星际连接已经重新接好。");
    showToast("3点星居归档完成。");
    render();
  } else {
    renderHeader();
  }
}, 60000);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register(`sw.js?v=${BUILD_VERSION}`, { updateViaCache: "none" })
      .then((registration) => registration.update())
      .catch(() => {});
  });
}
