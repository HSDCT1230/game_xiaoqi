const BUILD_VERSION = "20260715-v3-space-ui-v164";
const STORAGE_KEY = "xiaoqi-star-home-save-v3-lite";
const DAILY_RESET_HOUR = 3;
const NIGHT_OPEN_HOUR = 20;
const NIGHT_MIN_SESSION_MS = 12 * 60 * 1000;
const NIGHT_MIN_ACTION_GAP_MS = 5 * 60 * 1000;
const AUDIO_BASE_PATH = "assets/audio/";
const audioSettings = {
  uiTap: {
    label: "轻触按钮",
    file: "sfx/ui-interface/Audio/glass_002.ogg",
    volume: 0.19,
  },
  dialogClose: {
    label: "关闭弹窗",
    file: "sfx/ui-interface/Audio/minimize_009.ogg",
    volume: 0.15,
  },
  softPrompt: {
    label: "柔和提示",
    file: "sfx/ui-interface/Audio/drop_001.ogg",
    volume: 0.13,
  },
  phraseCollect: {
    label: "偷听收句",
    file: "sfx/open-game-art-ui/ui_ogg/chimes.ogg",
    volume: 0.16,
  },
  routeOpen: {
    label: "路线打开",
    file: "sfx/ui-interface/Audio/confirmation_004.ogg",
    volume: 0.17,
  },
};
const bgmSettings = {
  homeDaily: {
    label: "星图中庭",
    file: "bgm/relaxed-places/elevate-soft-piano.ogg",
    volume: 0.2,
  },
  homeNight: {
    label: "星眠晚间",
    file: "bgm/home-night/heavenly-loop.ogg",
    volume: 0.18,
  },
  nutritionCabin: {
    label: "营养舱",
    file: "bgm/relaxed-places/elevate-soft-piano.ogg",
    volume: 0.15,
  },
  emotionGarden: {
    label: "情绪花园",
    file: "bgm/relaxed-places/a-new-town.mp3",
    volume: 0.14,
  },
  mapSpace: {
    label: "观测台远鸣",
    file: "bgm/map-space/out-there.ogg",
    volume: 0.17,
  },
  earthWindow: {
    label: "地球窗口",
    file: "bgm/hidden-route/cathedral-forest-ambient-loop.ogg",
    volume: 0.15,
  },
  weatherStation: {
    label: "星桥气象台",
    file: "bgm/earth-window/emptycity.ogg",
    volume: 0.95,
    startAt: 4.2,
    restartOnEnter: true,
  },
};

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
    daily: "星桥天气：暗域静场。远端通信层主动收束，外环和近地接口收光，适合留在星居内层恢复和整理。",
    note: "远端通信层收束，外环和近地接口会暂时收光。",
    effect: "外环路线偏低，内层整理和休息更合适。",
    scheduleNote: "今天不适合追远端消息，先照顾星居内侧。",
    mapNote: "外环和近地接口收光，内层路线更稳。",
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
    mapNote: "外环收光，内层整理和记录更稳定。",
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
    event: "等离子雪让内层记录更稳，外环和地球窗口先收光。",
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
const weatherStationGroups = [
  {
    id: "daily",
    label: "日常轨道",
    note: "让生活更顺的稳定天气",
    weatherIds: ["quietOrbit", "solarThread", "thermalDrift", "neutrinoWhisper"],
  },
  {
    id: "rest",
    label: "静养天气",
    note: "让路线放慢或向内收束",
    weatherIds: ["darkfield", "gravityVeil", "coldLumen", "plasmaSnow"],
  },
  {
    id: "signal",
    label: "观测异象",
    note: "短时增强外环与近地信号",
    weatherIds: ["jumpGlimmer", "stardustTide", "magneticArc", "cometWake", "tidalLens", "auroraRift"],
  },
];

const WEATHER_ART_BASE = "assets/ui/weather/";
const weatherArtAssets = {
  quietOrbit: "quiet-orbit.webp",
  jumpGlimmer: "jump-glimmer.webp",
  stardustTide: "stardust-tide.webp",
  darkfield: "darkfield.webp",
  magneticArc: "magnetic-arc.webp",
  gravityVeil: "gravity-veil.webp",
  cometWake: "comet-wake.webp",
  coldLumen: "cold-lumen.webp",
  tidalLens: "tidal-lens.webp",
  solarThread: "solar-thread.webp",
  plasmaSnow: "plasma-snow.webp",
  neutrinoWhisper: "neutrino-whisper.webp",
  auroraRift: "aurora-rift.webp",
  thermalDrift: "thermal-drift.webp",
};

function weatherArtSrc(weatherId = "") {
  const fileName = weatherArtAssets[weatherId];
  return fileName ? `${WEATHER_ART_BASE}${encodeURIComponent(fileName)}` : "";
}

const weatherHiddenPlay = {
  quietOrbit: "星眠舱信号增强时，缓息走廊可能从内层路线显现。",
  jumpGlimmer: "短观测后留下日志，观测台的地点星螺会更清楚。",
  stardustTide: "观测后记录生活，更容易留下清晰的记忆碎片。",
  darkfield: "缓息走廊更容易出现；外环已有星螺时，也可能遇见静音观测台。",
  magneticArc: "只接一段短信号可以留下特殊星螺，停留过久会额外耗能。",
  gravityVeil: "路线放慢时，缓息走廊可能从中庭或星眠舱边缘显现。",
  cometWake: "傍晚连接稳定且到访过地球窗口时，地球窗口侧栏可能显现。",
  coldLumen: "缓息走廊更容易出现；符合观测条件时，静音观测台也可能显现。",
  tidalLens: "知识塔与观测台的细节更清楚，地点星螺更容易收住小句子。",
  solarThread: "先完成补给或整理，今日状态更容易回到稳定节奏。",
  plasmaSnow: "外环收光时，缓息走廊或静音观测台更容易从安静路线显现。",
  neutrinoWhisper: "记录生活时，小句子和小发现更容易被清楚保存。",
  auroraRift: "短观测或遥望地球会留下更亮的地点星螺，但不适合久留。",
  thermalDrift: "星眠舱恢复顺利时，缓息走廊可能在内层路线出现。",
};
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
    desc: [
      "星居核心区，筱七在这里确认今日状态、记录生活节奏，并接入星桥信号。",
      "星居最安稳的中心点，灯带会把今天的心情、体能和连接状态排成一小圈。",
      "所有路线都会回到这里。筱七常在中庭停一下，确认今天不用急着做很多事。",
      "这里像一张很小的生活坐标纸，记录ta醒来、整理、写下今日第一句话。",
      "中庭不负责催促，只负责把今天的节奏轻轻摆正。",
    ],
    tags: ["节奏校准", "生活记录"],
    travel: [
      "中庭灯带按序亮起，ta先把今天的状态校准好。",
      "ta回到星图中庭，先让状态栏慢慢稳定，再决定下一步。",
      "中庭把几条柔光线收成圆环，筱七在中心站了一会儿。",
      "ta轻轻点亮中庭记录，把今天的起点放在最容易找到的位置。",
    ],
  },
  {
    id: "sleep",
    name: "星眠舱",
    desc: [
      "低噪恢复舱，柔和声场会降低信息负荷，让筱七完成休息和夜间归档。",
      "这里会把外界提示声压到很远，只留下足够安心的白噪和边灯。",
      "星眠舱不等同离线，它只是让筱七把自己从高负荷里慢慢拿回来。",
      "舱壁像一层安静滤镜，适合短休、晚间收尾和不解释的沉默。",
      "如果今天太满，星眠舱会先替ta把灯降下来。",
    ],
    tags: ["低噪恢复", "夜间归档"],
    travel: [
      "星眠舱降到低噪，ta把外界讯号暂时调轻。",
      "ta走进星眠舱，舱门没有完全合上，只把噪声留在外面。",
      "星眠舱亮起一圈很淡的边灯，提示今天可以先恢复。",
      "ta把通知调成低频，靠着舱壁坐了一会儿。",
    ],
  },
  {
    id: "nutrition",
    name: "营养舱",
    desc: [
      "生命补给区，会根据筱七的体能曲线提示轻食、水分和能量补给。",
      "这里不会给ta排满菜单，只会把今天最适合的一口热饮递出来。",
      "营养舱像一个很会看时机的小厨房，先照顾身体，再谈远方。",
      "当生命能量偏低时，补给光会从杯底慢慢亮起。",
      "这里负责提醒ta：起居不是任务，是能量回来的入口。",
    ],
    tags: ["生命补给", "水分同步"],
    travel: [
      "营养舱完成轻补给校准，ta先把身体节奏接稳。",
      "ta接过温杯，小口喝完，再把杯沿对齐放回托盘。",
      "补给光亮了一小段，筱七的动作比刚才从容一点。",
      "营养舱只开了轻量模式，今天从不催促的早餐开始。",
    ],
  },
  {
    id: "garden",
    name: "情绪花园",
    desc: [
      "情绪调频区，暗光带和缓步路线会削弱外界噪声，让心情电波慢慢稳定。",
      "花园不追求漂亮事件，只提供一条可以慢慢走完的安静路线。",
      "这里的叶片会过滤掉尖锐提示，留下适合独处的一点风。",
      "心情电波起伏时，花园会把路线缩短，让ta走到刚好为止。",
      "花园边缘有一排暗光带，适合把今天放松一点。",
    ],
    tags: ["情绪调频", "暗光步道"],
    travel: [
      "花园光带降到低频，ta沿着安静路线慢慢同步呼吸。",
      "ta走进情绪花园，先让脚步变慢，再让心情跟上。",
      "花园没有安排终点，筱七只沿着光带走了一小圈。",
      "ta在叶影旁停了一会儿，把今天的噪声放低。",
    ],
  },
  {
    id: "knowledge",
    name: "知识塔",
    desc: [
      "轻量资料塔，筱七在这里读取地球样本，系统会控制信息量避免过载。",
      "知识塔不是刷题区，只打开一面资料屏，让ta读一点就够。",
      "这里收藏地球词汇、生活样本和一小段可以明天再看的注释。",
      "资料会被切成很薄的片，避免一下子落满整个房间。",
      "当好奇心亮起时，知识塔会递来一页清楚但不沉重的内容。",
    ],
    tags: ["地球样本", "轻量读取"],
    travel: [
      "知识塔只开启一面资料屏，读取量保持在轻负荷。",
      "ta把资料屏调到半亮，只读今天能接住的一小段。",
      "知识塔递出一张薄薄的资料页，筱七看完就收好。",
      "ta把新词存进资料夹，没有继续打开更多窗口。",
    ],
  },
  {
    id: "observatory",
    name: "观测台",
    desc: [
      "外环观测位，通过短时星桥窗口接收微光与远端讯号，适合短暂停留。",
      "这里能看到远处信号亮一下，但不会要求ta一直守着。",
      "观测台适合收一段微光、听一小截低鸣，然后及时回到星居。",
      "外环风声更清楚，所以系统会提醒ta把停留时间缩短。",
      "当星桥有回应时，观测台只开一扇很窄的窗。",
    ],
    tags: ["星桥微光", "远端讯号"],
    travel: [
      "观测窗短暂展开，ta只接收一段清晰的远端讯号。",
      "ta来到观测台，窗沿亮了一瞬，又主动降回低频。",
      "远处信号像一根细线经过，筱七只把它记下来，没有追。",
      "观测台打开短时窗口，ta看见微光后就准备返回。",
    ],
  },
  {
    id: "city",
    name: "地球窗口",
    desc: [
      "近地影像接口，短暂打开地球画面，让筱七观察真实生活样本再返回星居。",
      "窗口里不一定有大事件，可能只是一盏路灯、一条街和普通天气。",
      "这里连接得更远，也更容易过载，所以每次只打开一小会儿。",
      "地球窗口会把真实生活切成轻样本，让ta看见后还能顺利回来。",
      "如果今天信号太满，窗口会主动收光，只留下侧栏影像。",
    ],
    tags: ["近地影像", "地球样本"],
    travel: [
      "地球窗口暗光开启，ta看完一段真实影像就收回连接。",
      "ta打开窗口一角，看见街灯和云层，然后把连接折回星居。",
      "地球影像只停留了很短一会儿，筱七把它存成今日见闻。",
      "窗口边框亮了一下，ta看完普通街景就关掉高频连接。",
    ],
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

const placeEchoMeta = {
  hall: {
    sticker: "中庭小贴",
    visit: [
      "中庭替今天留了一粒很小的早安。",
      "ta在入口停了两秒，像把鞋尖上的光放平。",
      "星图中庭收好一句没说出口的“慢慢来”。",
      "今天的第一圈光没有催ta，只在地上轻轻绕了一圈。",
      "中庭灯带亮了一小格，像有人把窗帘拉开一点点。",
      "ta把手放在中庭边栏上，今天就从这点温度开始。",
    ],
    familiar: [
      "中庭已经认得ta开场前的那点安静。",
      "这里会先把节奏摆低，再等ta自己靠近。",
      "中庭知道ta不必马上精神很好，也可以慢慢开始。",
      "灯带没有问ta准备好了没有，只把路铺得软一点。",
      "这里熟悉ta发呆的间隙，也熟悉ta重新抬头的样子。",
      "中庭把日常收成一圈浅光，留给ta回来的时候看。",
    ],
  },
  sleep: {
    sticker: "低噪小贴",
    visit: [
      "星眠舱把灯降下来，像替ta把肩膀放低。",
      "低噪边灯亮了一圈，今天的疲惫被好好接住。",
      "ta没有解释为什么累，星眠舱也没有追问。",
      "舱壁保存了一段短休的温度，像口袋里的热糖。",
      "被子边缘轻轻鼓起，像一朵不需要证明的云。",
      "ta在这里闭了一会儿眼，世界就小声了一点。",
    ],
    familiar: [
      "星眠舱知道什么时候该把外界声音调低。",
      "它已经熟悉ta需要安静时的呼吸频率。",
      "这里会先降噪，再慢慢问ta还要不要多待一会儿。",
      "恢复在这里不用排队，也不用说理由。",
      "星眠舱把“再休息一下”说得很轻，像怕吵醒ta。",
      "它懂得有些力气不是找回来的，是睡醒后自己回来。",
    ],
  },
  nutrition: {
    sticker: "温杯小贴",
    visit: [
      "营养舱留下了一点温热的补给光。",
      "杯沿亮了一下，记录ta今天照顾过身体。",
      "补给台把这一小口早餐收成柔和光点。",
      "ta没有急着开始下一件事，先把自己放回身体里。",
      "一勺温热慢慢落下，像今天给ta递来第一把小伞。",
      "营养舱记住了这顿不隆重但很要紧的早餐。",
    ],
    familiar: [
      "营养舱熟悉了筱七慢慢吃东西的节奏。",
      "它会把补给做得更轻，不把早餐变成任务。",
      "这里知道ta更适合先喝一点温热的东西。",
      "身体的小灯亮起来时，今天就不算空着。",
      "营养舱会把“照顾自己”切成刚好一口。",
      "它懂得有些勇气，是从一杯热饮底部升上来的。",
    ],
  },
  garden: {
    sticker: "花径小贴",
    visit: [
      "情绪花园记住了一圈很短的步伐。",
      "一片叶影落在ta袖口，像提醒ta散步也算完成。",
      "花园收好ta停下来看花的那一秒。",
      "ta没有急着把心情说清楚，只让风先经过。",
      "花径边的小灯亮了一下，像有谁轻轻点头。",
      "ta绕过一朵花，今天就多了一条不必解释的小路。",
    ],
    familiar: [
      "花园会把路线放慢一点，等ta走完。",
      "这里知道ta不需要走很远，只要能慢下来。",
      "花园熟悉ta安静时的步速，会自动缩短路线。",
      "它会替ta留一段没有目标的散步时间。",
      "这里不会要求心情立刻开花，只先给它一点空气。",
      "花园知道小小绕一圈，也是在认真生活。",
    ],
  },
  knowledge: {
    sticker: "页角小贴",
    visit: [
      "知识塔只亮起一面轻资料屏。",
      "资料页翻开一角，记录ta今天读过一点点。",
      "知识塔保存了一枚很薄的地球样本。",
      "它没有把整面资料墙打开，只留下今日关键词。",
      "ta读到一个词时停住，像在口袋里摸到一颗纽扣。",
      "一行资料被折到页角，等ta以后再慢慢认出来。",
    ],
    familiar: [
      "知识塔学会了只递给ta一点点资料。",
      "它熟悉ta读到刚好时停下来的方式。",
      "知识塔会把好奇心切成轻页，不让信息漫出来。",
      "这里懂得把学习做成短暂停留。",
      "它不急着把答案推近，只把问题擦亮一点。",
      "知识塔知道，好奇有时像种子，放着也会慢慢发芽。",
    ],
  },
  observatory: {
    sticker: "微光小贴",
    visit: [
      "观测台把短暂信号收进边缘光里。",
      "观测窗亮了一瞬，像远处轻轻回了一句。",
      "外环玻璃保存了一段很淡的微光。",
      "ta没有久留，只看见一点亮就回来了。",
      "一条信号从很远处经过，像有人在夜里开了半扇窗。",
      "观测台替ta记住：看见微光，也算和远方打过招呼。",
    ],
    familiar: [
      "观测台知道ta更适合短观测。",
      "它会把窗口开得更窄，让远方不要涌进来。",
      "观测台熟悉ta只接一段信号的节奏。",
      "这里会提醒ta：看到微光就已经够了。",
      "它懂得远方很大，所以只递来一小片。",
      "观测台把未知放轻，让ta可以看一眼就回来。",
    ],
  },
  city: {
    sticker: "窗口小贴",
    visit: [
      "地球窗口保存了一小段远处光影。",
      "窗口边框亮了一下，记录一段普通街景。",
      "地球窗口留下了路灯、云层和一小块人间颜色。",
      "近地影像被折成很薄的一页，放进今日见闻。",
      "ta看见一扇小窗亮着，忽然觉得远处也有人在好好吃饭。",
      "城市没有讲大道理，只把一盏晚灯递给ta看。",
    ],
    familiar: [
      "地球窗口会自己把影像开得短一点。",
      "它熟悉ta看一眼就回来的方式。",
      "地球窗口会先过滤掉太满的消息，只留普通生活。",
      "这里知道远方很亮，所以更要轻轻打开。",
      "它把城市缩成一枚小小贴纸，不让喧闹跑出来。",
      "地球窗口懂得，普通日子也会在夜里发一点光。",
    ],
  },
};
const mapSidePaths = [
  {
    id: "dim-corridor",
    name: "缓息走廊",
    tone: "breath",
    placeId: "sleep",
    anchorIds: ["hall", "sleep"],
    x: 26,
    y: 8,
    label: "缓息",
    sticker: "缓息走廊",
    quote: [
      "灯小一点，心也能看见路。",
      "今天的安静可以先走在前面。",
      "远处先放远，脚边先亮着。",
      "不用把自己点得很亮。",
      "慢下来时，影子也会变温柔。",
      "有些路只通向一口轻轻的气。",
    ],
    text: [
      "走廊只开了脚边的灯，筱七把步子放慢，像怕惊动一粒灰尘。",
      "侧廊低低亮着，ta从那里经过，没带走什么，只带走一点轻。",
      "墙面把声音收得很软，像把一句晚安放进口袋。",
      "这条路不通向新的任务，只通向一个可以把肩膀放下来的角落。",
      "ta在走廊尽头停住，发现今天不必把所有灯都打开。",
    ],
  },
  {
    id: "earth-window-rail",
    name: "地球窗口侧栏",
    placeId: "city",
    anchorIds: ["city"],
    x: 77,
    y: 8,
    label: "侧栏",
    sticker: "地球侧栏",
    quote: [
      "远处也有人正在过普通的一天。",
      "普通街景也会发光。",
      "不用靠近，也能看见生活。",
      "世界很远，但今天只要一小格。",
      "一盏晚灯，也能替远方说你好。",
      "人间有时只是窗边的一点热气。",
    ],
    text: [
      "地球窗口没有完全打开，只在侧栏露出一段普通街景。",
      "窗口右侧亮出一条窄窄的街景栏，像偷偷折起的一页地球。",
      "ta没有打开完整影像，只看见路灯、雨棚和慢慢移动的人影。",
      "侧栏把远处城市缩成安静小样本，不让消息涌进来。",
      "一个小店的灯亮着，像有人把今天认真放在桌上。",
    ],
  },
  {
    id: "silent-observatory",
    name: "静音观测台",
    placeId: "observatory",
    anchorIds: ["observatory"],
    x: 91,
    y: 51,
    label: "静音",
    sticker: "静音观测台",
    quote: [
      "没有消息，也是一种平静。",
      "远方安静时，也算回应。",
      "今天先听见空白。",
      "不亮的信号也在场。",
      "安静不是空的，它只是坐得很远。",
      "有些答案会迟到，但风已经先到了。",
    ],
    text: [
      "观测台把提示音关掉，只留下很淡的一圈信号边缘。",
      "外环没有新消息，玻璃边缘却亮着一层很轻的蓝光。",
      "ta把观测台调成静音，只让远处的空白慢慢经过。",
      "这一次观测没有结果提示，只有一段刚好够安静的停留。",
      "ta没有追着信号跑，只把手放在窗边，等夜色自己说完。",
    ],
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
    memory: "筱七补充了早餐。ta说生命能量慢慢回来了。",
    lines: {
      accept: [
        "好呀。筱七把营养杯接过去，先补一点能量，再决定今天去哪里。",
        "ta点点头，把温杯捧在手心。今天先让身体醒过来，其他事慢慢排。",
        "营养舱亮起轻补给模式。筱七说先吃一点，星居就不会空转。",
        "ta接受了这段小早餐，把第一口留给自己，也把今天的节奏放稳。",
      ],
      lighter: [
        "ta把早餐改成短路线，只喝一点温水，不做复杂选择。",
        "筱七说今天先不打开完整菜单，一杯温热补给就够。",
        "ta把补给量调小，只接住身体需要的那一点，不把早餐变成任务。",
        "营养舱只亮了一格，ta小口喝完，给后面的安排留出余地。",
      ],
      later: [
        "ta想先把星居灯调亮，再去营养舱。",
        "筱七摸了摸杯沿，说再等一下，等状态栏从睡意里醒过来。",
        "ta还没有准备好吃东西，想先在中庭坐一会儿。",
        "早餐没有被取消，只是被放到下一段更舒服的时间。",
      ],
      refuse: [
        "ta现在不饿，想先安静坐一会儿。",
        "筱七摇摇头，说身体还没发出早餐信号，先不勉强。",
        "营养舱保持待机。ta想保留一点空白，不马上开始补给。",
        "ta拒绝得很轻，只是说：等真正想吃的时候再去。",
      ],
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
      accept: [
        "好呀。筱七把桌面和星居灯整理了一下，房间舒服多了。",
        "ta把散开的资料合上，又把中庭灯带调回常亮。星居呼吸顺了些。",
        "筱七接受了整理建议，只收必要的地方，让房间重新适合停留。",
        "ta把小物件放回原位，像给今天腾出一块安静空地。",
      ],
      lighter: [
        "ta只收拾桌面，不做大整理，让房间先轻一点。",
        "筱七把整理缩成三分钟，只归位最碍眼的东西。",
        "ta不做完整清扫，只把中庭入口留出来，让路线变清楚。",
        "今天的整理被压成轻量模式：收一角，停一下，就好。",
      ],
      later: [
        "ta想先坐一会儿，再慢慢整理。",
        "筱七看了一眼桌面，说可以整理，但现在先让自己安静几分钟。",
        "房间还没有糟到必须立刻处理，ta想晚一点再动手。",
        "ta把整理放进稍后清单，先不打断当前节奏。",
      ],
      refuse: [
        "ta想让房间先保持现在的样子。",
        "筱七说这点凌乱暂时不碍事，今天先不把它改掉。",
        "ta拒绝了整理，但没有逃避，只是想保留房间正在生活的样子。",
        "中庭灯保持原状。ta说，舒服不一定等于完全整齐。",
      ],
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
    memory: "你没有催ta，筱七在情绪花园走了一小圈。",
    lines: {
      accept: [
        "好呀。筱七说花园今天很安静，可以慢慢走一会儿。",
        "ta把步道调成暗光模式，沿着叶影走了一小圈。",
        "花园风声很轻。筱七愿意出去，让心情电波慢慢放平。",
        "ta接受了散步，只走到光带边缘，不给自己设终点。",
      ],
      lighter: [
        "ta愿意去，但只走一小圈，今天别安排太满。",
        "筱七把散步缩成短路线，走到花园入口就可以回来。",
        "ta说花园可以去，不过今天只留十分钟给风和叶影。",
        "步道亮起一段很短的暗光，ta慢慢走完，没有继续延长。",
      ],
      later: [
        "ta想先把呼吸调平，再去花园。",
        "筱七现在还不想移动，想等心情电波从尖处落下来。",
        "花园没有关闭，只是ta想稍后再让自己走进去。",
        "ta先把通知调低，等身体愿意起身时再去散步。",
      ],
      refuse: [
        "ta想留一点独处时间，晚点再说。",
        "筱七说今天不一定需要散步，也可以只在原地安静一下。",
        "ta没有接下花园路线，想把这段时间留给不被安排的自己。",
        "花园保持暗光。ta轻轻拒绝，说现在想待在室内。",
      ],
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
      accept: [
        "好呀。筱七把观测窗打开一小会儿，我们只看一眼。",
        "ta把外环窗口开到窄缝，等星桥微光从边缘经过。",
        "观测台接住一段短信号。筱七说看见就好，不用追远。",
        "ta愿意去观测台，但提前把停留时间设得很短。",
      ],
      lighter: [
        "ta只想看三十秒，看到微光就回来。",
        "筱七把观测改成轻触模式，只收一段信号边缘。",
        "ta不打开完整观测窗，只看一线微光经过。",
        "观测台短暂亮起。ta说今天只确认远方还在。",
      ],
      later: [
        "星桥现在不稳，筱七想等信号亮一点。",
        "ta看了看外环噪声，觉得等一会儿再开窗更稳。",
        "观测台可以稍后。筱七不想在信号杂的时候消耗自己。",
        "ta把这段微光放进待看列表，等连接清楚一些再去。",
      ],
      refuse: [
        "ta今天有点累，不想追着信号跑。",
        "筱七拒绝了外环观测，说远方会等，不必现在追问。",
        "观测窗保持收光。ta想先把注意力留在星居内侧。",
        "ta没有打开星桥窗口，只说今天先不接远端消息。",
      ],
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
    memory: "筱七好好休息了一会儿。你没有把ta当成一直在线的人。",
    lines: {
      accept: [
        "好呀。星眠舱开始降噪，筱七把今天的灯调暗了一格。",
        "ta走进星眠舱，外界提示音被慢慢推远，恢复先被接住。",
        "筱七接受了休息。舱壁亮起柔和边灯，像替ta把疲惫放下。",
        "星眠舱进入低噪，ta没有立刻睡着，只先把自己放松下来。",
      ],
      lighter: [
        "ta先闭眼十分钟，不立刻入睡。",
        "筱七把休息改成短暂停留，只让星眠舱降噪一小段。",
        "ta不进入完整睡眠，只靠着舱壁把能量慢慢接回一点。",
        "星眠舱只亮半圈边灯，给ta一个轻量恢复。",
      ],
      later: [
        "ta还想把一条日志写完，再回星眠舱。",
        "筱七说可以休息，但想先把刚才那句记录放好。",
        "ta把休息排到稍后，等星居灯收低一点再进去。",
        "星眠舱已经准备好，只是ta还想在中庭停几分钟。",
      ],
      refuse: [
        "ta还不困，但会把通知调低。",
        "筱七暂时不想回舱，说现在更像需要安静，而不是睡觉。",
        "ta拒绝了休息安排，却主动把高频提示关掉。",
        "星眠舱待机。ta说不困的时候强行休息也会变成负担。",
      ],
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
      accept: [
        "好呀。知识塔只亮起一小面，今天学一点就够了。",
        "ta打开一页薄资料，读到刚好清楚的地方就停下。",
        "知识塔递出一个地球样本。筱七接受了，但没有展开整面资料墙。",
        "ta愿意学习一点，把好奇心收成一条可以明天接着看的注释。",
      ],
      lighter: [
        "ta只整理一个词，不开长资料。",
        "筱七把知识充能改成轻页模式，只看一个关键词。",
        "资料屏只亮暗光一面，ta读完一小段就合上。",
        "ta不做长阅读，只把今天最清楚的那句保存起来。",
      ],
      later: [
        "ta现在精力不够，想先吃点东西或休息。",
        "筱七看着资料屏停了一下，说等能量回升再读会更好。",
        "知识塔暂时不打开。ta想先把身体节奏接稳。",
        "这页资料被放到稍后，避免在疲惫时硬塞进脑子里。",
      ],
      refuse: [
        "筱七说学习不是打卡，ta需要停一下。",
        "ta拒绝了知识塔，认真地说今天不想把好奇心变成压力。",
        "资料屏保持收光。筱七需要空白，不需要新的输入。",
        "ta没有接这页内容，只把书签留在那里，等想读的时候再回来。",
      ],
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
      accept: [
        "好呀。地球窗口短暂打开，筱七遥望了一段城市影像。",
        "ta把窗口开成一小格，看见街灯、云层和普通人间。",
        "地球影像接入成功。筱七只看一会儿，把远处生活收进日志。",
        "ta愿意遥望地球，但提前把连接设成短时模式。",
      ],
      lighter: [
        "ta只看一条气象样本和一段影像，不接太多信息。",
        "筱七把窗口缩成侧栏，只保存一段安静街景。",
        "ta不打开完整城市流，只看一小块地球颜色。",
        "近地接口低频连接。ta看见就收住，不让消息铺满房间。",
      ],
      later: [
        "城市消息有点杂，等连接稳一点再去。",
        "ta看见近地接口在跳噪，决定稍后再打开窗口。",
        "地球还在那里，但今天这会儿的信息太满，先等一等。",
        "筱七把城市影像延后，想先确认自己的连接不会被冲散。",
      ],
      refuse: [
        "ta今天不想看太多城市消息。",
        "地球窗口保持收光。筱七说远处很亮，但现在不想靠近。",
        "ta拒绝了遥望地球，想把注意力留在星居里。",
        "近地接口没有打开。ta说普通生活也可以明天再看。",
      ],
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
      accept: [
        "好呀。筱七把今天的一句话记下来。",
        "ta打开生活日志，只写最清楚的一句，让明天还能接上。",
        "筱七接受了记录建议，把今天的小事轻轻归档。",
        "星居日志亮起一页新纸。ta把刚才发生的事收好。",
      ],
      lighter: [
        "ta只记一句话，不写长篇。",
        "筱七把记录缩成小句子，不做总结，也不解释太多。",
        "ta只留下一个能接上的线索，让今天不被写得太重。",
        "日志只开一小页。ta写完一句，就把笔放下。",
      ],
      later: [
        "ta想先把刚才的情绪放平，再写。",
        "筱七说这段内容还在晃，等它稳定一点再归档。",
        "记录可以稍后。ta想先读一遍今天，再决定留下哪一句。",
        "ta把日志页合上，等心情电波不那么急的时候再写。",
      ],
      refuse: [
        "ta想把这段记忆先留在心里，不马上归档。",
        "筱七拒绝了现在记录，说有些内容需要先被安静放着。",
        "日志没有打开。ta想保留一段不被命名的生活。",
        "ta没有写下这句话，只把它暂时收在自己那里。",
      ],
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
      "筱七接过营养杯，先小口喝了一点。ta说今天不用急，能量会慢慢回来。",
      "营养舱的灯亮成柔和的绿色。筱七吃完早餐后，把杯子放回原位。",
      "你建议ta先补充早餐，ta接受了。生命能量回升了一点，星居节奏也稳了。",
      "早餐没有安排复杂菜单。筱七只选了温热饮和一小份点心，刚好够今天启动。",
      "筱七把早餐时间记成今天的第一段日常。ta说先照顾身体，后面的安排才不会太满。",
      "营养杯的温度刚好。筱七喝完后，看了一眼状态栏，说可以继续慢慢过今天。",
      "ta没有边走边吃，而是在营养舱坐了一会儿。这个早晨因此变得更稳。",
      "早餐补给结束后，筱七把营养舱调回暗光模式。房间里留下很淡的柑橘味。",
      "你没有催ta马上开始别的任务。筱七把早餐吃完，给今天留了一个安静开头。",
      "筱七给早餐加了一句备注：不赶时间的补给，比匆忙上线更适合今天。",
      "营养舱亮过一次轻补给。生命能量上升，筱七的动作也比刚才从容。",
      "ta把空杯放好，回头确认了一下星居灯。今天的生活从这里慢慢接上。",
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
      "筱七整理了星居灯、桌面和几件小物件。房间变得舒服，ta也更容易进入今天的节奏。",
      "ta没有做大扫除，只把最碍眼的地方收好。这个短整理刚好适合当前状态。",
      "星图中庭的灯被调回常亮，桌面也空出一小块。筱七说这样看状态会清楚些。",
      "你建议整理星居，ta点头接受。几分钟后，房间从凌乱变成可停留的状态。",
      "筱七把散开的资料收进侧柜，又把星居灯调低一格。休闲星居变得更稳定。",
      "整理结束时，ta没有立刻离开，只在中庭站了一会儿，确认这里已经舒服。",
      "今天只整理了必要的地方。筱七说生活不是检查表，舒服就够了。",
      "桌面、灯带和小物件都归了位。星居没有变得陌生，只是更适合继续生活。",
      "筱七把中庭的杂物收好，并在日志里写下：今天的房间可以安静待着。",
      "这次整理没有打断ta的节奏。ta一边收拾，一边把接下来的小事想清楚。",
      "星居角落重新露出一点空白。筱七说，空出来的地方可以放今天的心情。",
      "ta把不用的通知折叠起来，桌面也清爽了。生活感回到房间里。",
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
      "你没有催ta，筱七在情绪花园走了一小圈。ta说心情电波平稳了一些。",
      "花园今天很安静。筱七沿着短路线慢慢走，走到灯带尽头就回来了。",
      "ta没有把散步当成任务，只是在花园里停了几次，看光线从叶片间落下来。",
      "这次散步没有终点要求。筱七的步速很慢，心情也跟着慢慢放平。",
      "情绪花园只开放了暗光路径。筱七走完后，把这段记成今天的放松时间。",
      "ta在花园边缘坐了一会儿，没有说太多。日志记录为：今天留了一点独处空间。",
      "你建议走短路线，ta接受了。没有新事件，但心情电波明显柔和了一点。",
      "花园的风很轻。筱七走完一圈后，说现在可以回星居继续慢慢安排。",
      "散步途中ta停下来整理呼吸。这个动作不大，却让今天不那么紧。",
      "筱七把花园路线缩短了一半。ta说短一点刚好，不需要把自己消耗完。",
      "花园灯带被调成暗光模式。筱七走过时，状态栏里的心情电波亮了一点。",
      "ta没有寻找特别的风景，只是走完一次普通散步。普通也可以被记住。",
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
      "观测窗只打开了一小会儿。ta看见远处有一点亮光，确认后就关上了窗口。",
      "星桥信号短暂稳定。筱七没有追着它跑，只把这次微光安静保存下来。",
      "ta把观测台亮度调低，只看了三十秒。微光出现过，今天就已经足够。",
      "远处传来一段很轻的信号。筱七说不需要解读太多，先记下它来过。",
      "你建议去看星桥微光，ta接受了。连接回升了一点，但ta没有停留太久。",
      "观测台外有一条薄荷色光线划过。筱七把它放进今天的星际连接记录。",
      "ta看完微光后回到室内，没有继续等待下一段信号。今天保持轻量就好。",
      "星桥没有带来复杂消息，只给了一个清晰的亮点。筱七把它当作今日见闻。",
      "观测台的玻璃短暂泛绿。筱七记录：远方还在，但今天不需要追问。",
      "ta把这段信号保存到资料夹，又立刻关闭高亮模式，避免连接过载。",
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
      "ta给自己留了休息",
      "休息被认真接住",
    ],
    texts: [
      "筱七好好休息了一会儿。你没有把ta当成一直在线的人。",
      "星眠舱开始降噪，灯光被调暗一格。筱七闭上眼睛，只休息了短短一会儿。",
      "ta把通知调低，没有立刻睡着，只让身体从紧绷状态里退出来。",
      "这次休息没有任何额外目标。筱七说能安静十分钟，就已经很有用。",
      "星眠舱的白噪声变轻。筱七靠着舱壁坐了一会儿，生命能量慢慢回升。",
      "你建议ta休息，ta没有拒绝。今天先照顾状态，比继续追加安排更重要。",
      "ta把当前安排暂停，给自己留出恢复时间。日志记录为：休息也是日常的一部分。",
      "星眠舱没有完全关闭，只进入低噪模式。筱七说这样不会和世界断开。",
      "短休结束后，ta重新打开星居灯。状态没有一下子满格，但已经稳定很多。",
      "筱七没有把疲惫藏起来。ta接受了休息，也把这件事认真写进日志。",
      "ta把外部提示音全部压低，只保留必要连接。这个夜间模式很适合今天。",
      "休息结束后，筱七先没有说话。几秒后，ta把能量恢复记录保存下来。",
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
      "知识塔暗光运行",
      "今天学到一个新词",
      "资料夹新增一条",
      "阅读没有变成任务",
      "小段学习被记住",
      "知识塔保持轻量",
    ],
    texts: [
      "筱七学了一个新的地球词汇，并把它放进今天的资料夹。",
      "知识塔只亮起一小面。ta读完一小段资料后，就把屏幕合上了。",
      "这次学习没有开长资料。筱七只整理一个词，避免让今天变得太重。",
      "ta把地球资料读到一半就停下，留下备注：明天还能接着看。",
      "你建议轻学习，ta接受了。知识塔保持暗光，状态没有被过度消耗。",
      "筱七把新词读了两遍，又给它配了一张小图标。资料夹多了一条清楚记录。",
      "ta没有追求读完全部内容，只把最感兴趣的一段摘出来保存。",
      "知识塔今天很安静。筱七读完后说，学习也可以像散步一样短。",
      "资料墙只显示一个窗口。ta看完就关掉，没有让信息继续涌进来。",
      "筱七把一个地球习惯写进笔记，说这可能会帮助ta理解你的生活。",
      "轻学习结束后，ta回到星图中庭。日志里留下一个新的关键词。",
      "ta把资料夹命名为今天的小发现。内容不多，但足够清晰。",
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
      "地球窗口只开了一小会儿。ta看见一条街、一盏灯，还有一条很普通的气象样本。",
      "城市消息有点多，筱七只取一段影像。ta说今天不需要接太满的信息。",
      "你建议遥望地球，ta接受了。窗口短暂亮起，又很快回到低频连接。",
      "筱七看见地球街区的傍晚光线，把它命名为今天的城市样本。",
      "ta没有浏览太久，只确认一段影像和一条气象样本。星际连接因此保持可控。",
      "地球窗口里有人行道和路灯。筱七把这段普通影像保存下来，说普通也值得看。",
      "城市图像稳定下来后，ta主动关掉窗口。今天看一眼就足够。",
      "ta记录了地球气象样本，又把多余消息折叠起来。连接没有被打扰太久。",
      "影像里没有特别事件，只有日常街景。筱七说这正好适合今天。",
      "地球窗口的边框亮了一下。筱七看完影像，把它放进今日见闻。",
      "ta只保存了一段低噪影像。没有新闻，没有提醒，只有城市的光。",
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
      "ta把今天的状态、地点和一句感受合在一起，保存成一条短记录。",
      "生活记录更新好了。筱七说明天可以从这里接上。",
      "你建议整理日志，ta接受了。今天的小事被放进星居记录里。",
      "筱七把刚才发生的事重新读了一遍，只留下最轻的一句话。",
      "ta没有把所有细节都写进去，只保留一个能接上的线索。",
      "星居日志添了一页。内容不长，但足够记住今天真实发生过。",
      "筱七把今天归档为普通日常。普通不是空白，也可以被保存。",
      "ta把一段感受写完后停笔，没有继续扩写。短日志更适合今天。",
      "日志保存成功。筱七说，下次看到这句话，就能想起今天从哪里开始。",
      "ta把今天轻轻收好，没有强行总结成大事件。生活本来就可以很小。",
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
    "筱七做完了晚安回顾。ta先回星眠舱休息，新的地球停留天数会在凌晨3点更新。",
    "晚安记录已保存。筱七把灯调暗，留给凌晨3点轻轻归档。",
    "ta回到星眠舱前确认了今天的状态。没有新的安排，剩下的交给夜间恢复。",
    "筱七把今日小事收进日志，然后进入低噪休息。凌晨3点会重新开始。",
    "星眠舱亮起柔和边灯。筱七说今天到这里就好，明天再继续。",
    "睡前回顾收好了。ta没有清空自己，只是把今天放到合适的位置。",
    "筱七把通知调低，保留必要连接。今天的生活记录等待3点归档。",
    "晚间日志已经写好。ta回到星眠舱，状态会在夜里慢慢恢复。",
  ],
  feeds: [
    "晚安。筱七回到星眠舱休息，凌晨3点会轻轻归档。",
    "晚安记录收好了。ta把星居灯调暗，今天先到这里。",
    "筱七进入低噪休息，3点会回到星图中庭重新开始。",
    "今天的回顾已经保存。ta不再接新安排，准备休息。",
  ],
};

const offlineFeedVariants = [
  "离线时，筱七自己休息了一会儿，也给你留了一句回顾。",
  "你不在线的这段时间里，筱七把通知调低，按自己的节奏休息了一会儿。",
  "离线期间，星居保持暗光。筱七没有等待指令，而是自己短休了一会儿。",
  "重新连接前，筱七已经整理过状态。ta给今天留了一句简单回顾。",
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
  placeEchoes: {
    hall: {
      visited: true,
      familiar: false,
      glow: true,
      phrase: "中庭替今天留了一粒很小的早安。",
      sticker: "",
      sidePathId: "",
      updatedAt: Date.now(),
    },
  },
  dailyMap: {
    sessionKey: currentCycleKey(),
    sidePathId: "",
    sidePathUsed: false,
  },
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
  loginDays: [],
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
let mapReturnActionId = "";
let nightDialogTrigger = null;
let weatherStationTrigger = null;
let stayArchiveTrigger = null;
let voiceBoxTrigger = null;
let stayCalendarMonth = save.sessionKey.slice(0, 7);
let stayCalendarSelectedKey = save.sessionKey;
let scheduleFocusTimer = null;
let audioCache = {};
let bgmCache = {};
let lastGameSfxAt = 0;
let bgmUnlocked = false;
let currentBgmKey = "";
let activeBgmOverrideKey = "";

function audioPath(file = "") {
  return `${AUDIO_BASE_PATH}${file}`;
}

function getGameAudio(key) {
  const setting = audioSettings[key];
  if (!setting || typeof Audio === "undefined") return null;
  if (!audioCache[key]) {
    const audio = new Audio(audioPath(setting.file));
    audio.preload = "auto";
    audio.volume = setting.volume;
    if (setting.fallback) {
      audio.addEventListener(
        "error",
        () => {
          if (audio.dataset.fallbackUsed) return;
          audio.dataset.fallbackUsed = "true";
          audio.src = audioPath(setting.fallback);
          audio.load();
        },
        { once: true },
      );
    }
    audioCache[key] = audio;
  }
  return audioCache[key];
}

function playGameSfx(key, options = {}) {
  const audio = getGameAudio(key);
  if (!audio) return;
  const now = Date.now();
  if (!options.allowOverlap && now - lastGameSfxAt < 45) return;
  lastGameSfxAt = now;
  try {
    audio.pause();
    audio.currentTime = 0;
    audio.volume = audioSettings[key]?.volume ?? 0.14;
    const played = audio.play();
    if (played?.catch) played.catch(() => {});
  } catch (error) {
    // 音效不能影响主流程；浏览器未授权或格式异常时安静跳过。
  }
}

function playToastSfx(key = "softPrompt") {
  if (Date.now() - lastGameSfxAt < 180) return;
  playGameSfx(key, { allowOverlap: true });
}

function playClickSfxFromEvent(event) {
  const target = event.target.closest("button, [data-tab], [data-map-select], [data-log-mode], [data-wish-flip]");
  if (!target || target.disabled || target.getAttribute("aria-disabled") === "true") return;
  if (target.closest("[data-map-dialog-close], [data-night-close]")) return;
  if (target.closest("[data-side-path]")) return;
  if (target.closest("[data-travel]")) {
    playGameSfx("routeOpen");
    return;
  }
  playGameSfx("uiTap");
}

function getBgmAudio(key) {
  const setting = bgmSettings[key];
  if (!setting || typeof Audio === "undefined") return null;
  if (!bgmCache[key]) {
    const audio = new Audio(audioPath(setting.file));
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = setting.volume;
    bgmCache[key] = audio;
  }
  return bgmCache[key];
}

function resolveBgmKey() {
  if (activeBgmOverrideKey && bgmSettings[activeBgmOverrideKey]) return activeBgmOverrideKey;
  const placeBgmKey =
    {
      city: "earthWindow",
      sleep: "homeNight",
      nutrition: "nutritionCabin",
      garden: "emotionGarden",
      observatory: "mapSpace",
    }[save.location] || "";
  if (placeBgmKey) return placeBgmKey;
  return "homeDaily";
}

function playBgmAudio(audio) {
  if (!audio) return;
  try {
    const played = audio.play();
    if (played?.catch) played.catch(() => {});
  } catch (error) {
    // 背景音乐受浏览器授权限制时，等下一次用户操作再尝试。
  }
}

function applyBgmStartOffset(audio, key, options = {}) {
  const setting = bgmSettings[key];
  const startAt = Number(setting?.startAt) || 0;
  if (!audio || startAt <= 0) return;
  const shouldSeek = options.force || !Number.isFinite(audio.currentTime) || audio.currentTime < 0.35;
  if (!shouldSeek) return;
  const seek = () => {
    try {
      if (Number.isFinite(audio.duration) && audio.duration <= startAt + 0.5) return;
      audio.currentTime = startAt;
    } catch (error) {}
  };
  seek();
  if (audio.currentTime < startAt - 0.25) {
    audio.addEventListener("loadedmetadata", seek, { once: true });
  }
}
function syncBgm() {
  if (!bgmUnlocked) return;
  const nextKey = resolveBgmKey();
  if (nextKey === currentBgmKey) {
    const active = getBgmAudio(nextKey);
    if (active?.paused) {
      applyBgmStartOffset(active, nextKey);
      playBgmAudio(active);
    }
    return;
  }

  const previous = bgmCache[currentBgmKey];
  if (previous) previous.pause();
  currentBgmKey = nextKey;

  const next = getBgmAudio(nextKey);
  if (!next) return;
  const setting = bgmSettings[nextKey] || {};
  next.volume = setting.volume ?? 0.14;
  applyBgmStartOffset(next, nextKey, { force: Boolean(setting.restartOnEnter) });
  playBgmAudio(next);
}

function unlockBgm() {
  if (bgmUnlocked) {
    syncBgm();
    return;
  }
  bgmUnlocked = true;
  syncBgm();
}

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
    if (!raw) {
      const initial = defaultSave();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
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
    placeEchoes:
      parsed.placeEchoes && typeof parsed.placeEchoes === "object" ? parsed.placeEchoes : base.placeEchoes,
    dailyMap:
      parsed.dailyMap && typeof parsed.dailyMap === "object"
        ? {
            ...base.dailyMap,
            ...parsed.dailyMap,
            sessionKey: parsed.dailyMap.sessionKey || parsed.sessionKey || base.dailyMap.sessionKey,
            sidePathUsed: Boolean(parsed.dailyMap.sidePathUsed),
          }
        : base.dailyMap,
    dailyPace: {
      firstActionAt: Math.max(0, Number(parsed.dailyPace?.firstActionAt || 0)),
      lastActionAt: Math.max(0, Number(parsed.dailyPace?.lastActionAt || 0)),
    },
    done: parsed.done || {},
    history: Array.isArray(parsed.history) ? parsed.history : [],
    loginDays: Array.isArray(parsed.loginDays) ? parsed.loginDays : [],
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
    placeEchoes: sanitizePlaceEchoes(data.placeEchoes),
    dailyMap: sanitizeDailyMap(data.dailyMap, data.sessionKey),
    loginDays: sanitizeLoginDays(data.loginDays, data.history),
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

function sanitizePlaceEchoes(items = {}) {
  const result = {};
  Object.entries(items || {}).forEach(([placeId, item]) => {
    if (!places.some((place) => place.id === placeId) || !item || typeof item !== "object") return;
    result[placeId] = {
      visited: Boolean(item.visited),
      familiar: Boolean(item.familiar),
      glow: Boolean(item.glow),
      phrase: sanitizeCopy(item.phrase || ""),
      sticker: sanitizeCopy(item.sticker || ""),
      sidePathId: sanitizeCopy(item.sidePathId || ""),
      updatedAt: Math.max(0, Number(item.updatedAt || 0)),
      weather: normalizeWeatherId(item.weather || item.weatherId || ""),
      weatherLabel: sanitizeCopy(item.weatherLabel || ""),
      phase: sanitizeCopy(item.phase || ""),
      earthDay: Math.max(0, Number(item.earthDay || 0)),
    };
  });
  return result;
}

function sanitizeDailyMap(item = {}, sessionKey = currentCycleKey()) {
  return {
    sessionKey: sanitizeCopy(item.sessionKey || sessionKey || currentCycleKey()),
    sidePathId: sanitizeCopy(item.sidePathId || ""),
    sidePathUsed: Boolean(item.sidePathUsed),
  };
}

function sanitizeLoginDays(items = [], history = []) {
  const records = new Map();
  const addRecord = (item = {}) => {
    const historyDate = String(item.time || "").match(/\d{4}-\d{2}-\d{2}/)?.[0] || "";
    const sessionKey = String(item.sessionKey || item.date || historyDate);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(sessionKey)) return;
    const earthDayFromTitle = Number(String(item.title || "").match(/第(\d+)天/)?.[1] || 0);
    const earthDay = Math.max(1, Number(item.earthDay || earthDayFromTitle || 1));
    const weather = normalizeWeatherId(item.weather || item.weatherId || "");
    const seenAt = Math.max(0, Number(item.firstSeenAt || item.seenAt || 0));
    const previous = records.get(sessionKey);
    records.set(sessionKey, {
      sessionKey,
      earthDay: Math.max(previous?.earthDay || 1, earthDay),
      weather: weather || previous?.weather || "",
      firstSeenAt: previous?.firstSeenAt || seenAt,
    });
  };

  (Array.isArray(items) ? items : []).forEach(addRecord);
  (Array.isArray(history) ? history : []).forEach(addRecord);
  return [...records.values()]
    .sort((a, b) => a.sessionKey.localeCompare(b.sessionKey))
    .slice(-400);
}

function rememberLoginDay(record = {}) {
  if (!save) return false;
  const sessionKey = String(record.sessionKey || save.sessionKey || currentCycleKey());
  if (!/^\d{4}-\d{2}-\d{2}$/.test(sessionKey)) return false;
  const earthDay = Math.max(1, Number(record.earthDay || save.earthDays || save.day || 1));
  const weather = normalizeWeatherId(record.weather || save.weather) || "";
  const firstSeenAt = Math.max(0, Number(record.firstSeenAt || Date.now()));
  if (!Array.isArray(save.loginDays)) save.loginDays = [];
  const existing = save.loginDays.find((item) => item.sessionKey === sessionKey);
  if (existing) {
    let changed = false;
    if (!existing.weather && weather) {
      existing.weather = weather;
      changed = true;
    }
    if (!existing.earthDay && earthDay) {
      existing.earthDay = earthDay;
      changed = true;
    }
    return changed;
  }
  save.loginDays.push({ sessionKey, earthDay, weather, firstSeenAt });
  save.loginDays = sanitizeLoginDays(save.loginDays).slice(-400);
  return true;
}

function recordLoginDay(options = {}) {
  const changed = rememberLoginDay();
  if (changed && options.persist !== false) persist();
  return changed;
}

function sanitizeCopy(text = "") {
  const replacements = [
    ["筱七沿着星桥走到城市接口。接口只打开一条窄缝，筱七先看一眼就收回来。", "筱七走到地球窗口。窗口只开一小会儿，筱七看完就回来。"],
    ["ta不是待机玩具，是正在生活的数字伙伴", "ta在按自己的节奏生活"],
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
    ["星桥\u7559\u58f0匣", "星螺"],
    ["\u7559\u58f0匣", "星螺"],
    ["\u7559\u58f0", "星螺"],
    ["中庭灯带记住了今天的起点。", "中庭替今天留了一粒很小的早安。"],
    ["中庭把今天的第一圈光收进记录里。", "星图中庭收好一句没说出口的“慢慢来”。"],
    ["星图中庭留下了一个很小的起点亮斑。", "今天的第一圈光没有催ta，只在地上轻轻绕了一圈。"],
    ["叶影保存了ta停下来的几秒钟。", "花园收好ta停下来看花的那一秒。"],
    ["花园灯带在ta走过后留下了一条暗光细线。", "一片叶影落在ta袖口，像提醒ta散步也算完成。"],
    ["花园把今天的心情电波收得更柔和了一点。", "ta没有急着把心情说清楚，只让风先经过。"],
    ["地球窗口保存了一小段远处光影。", "地球窗口保存了一小段远处光影。"],
    ["ta从中庭旁边的小走廊经过，声音被软软地吸进墙面。", "墙面把声音收得很软，像把一句晚安放进口袋。"],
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

function firstCopy(value, fallback = "") {
  if (Array.isArray(value)) return value.find(Boolean) || fallback;
  return value || fallback;
}

function pickStableVariant(items, key = "", fallback = "") {
  if (!Array.isArray(items) || !items.length) return fallback;
  const seed = String(key)
    .split("")
    .reduce((sum, char, index) => sum + char.charCodeAt(0) * (index + 3), 0);
  return items[Math.abs(seed) % items.length] || fallback;
}

function copyOption(value, fallback = "", key = "") {
  if (Array.isArray(value)) {
    return key ? pickStableVariant(value, key, fallback) : pickVariant(value, fallback);
  }
  return value || fallback;
}

function placeCopy(placeId = save.location, field = "desc") {
  const place = getPlace(placeId);
  const fallback = firstCopy(place[field], "");
  return copyOption(place[field], fallback, `${save.sessionKey}-${save.weather}-${place.id}-${field}`);
}

function sidePathCopy(sidePath, field = "text") {
  if (!sidePath) return "";
  const fallback = firstCopy(sidePath[field], "");
  return copyOption(sidePath[field], fallback, `${save.sessionKey}-${save.weather}-${sidePath.id}-${field}`);
}

function getActionLogEntry(actionId, action) {
  const variants = actionLogVariants[actionId] || {};
  return {
    title: pickVariant(variants.titles, action.logTitle || "生活日志"),
    text: pickVariant(variants.texts, action.memory || ""),
  };
}

function actionLineCopy(actionId, result) {
  const action = actions[actionId];
  const value = action?.lines?.[result];
  return copyOption(value, firstCopy(value, ""));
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
    sessionKey: previousKey,
    earthDay: Math.max(1, Number(save.earthDays || save.day || 1)),
    weather: normalizeWeatherId(save.weather),
  };
}

function applyDailyResetIfNeeded() {
  const now = Date.now();
  const currentKey = currentCycleKey(new Date(now));
  if (!save.sessionKey) save.sessionKey = cycleKeyFromTime(save.lastTick || now);
  if (save.sessionKey === currentKey) return false;

  const elapsedDays = cycleDistance(save.sessionKey, currentKey);
  rememberLoginDay({
    sessionKey: save.sessionKey,
    earthDay: save.earthDays || save.day || 1,
    weather: save.weather,
    firstSeenAt: save.lastTick || now,
  });
  const summary = createHistorySummary(save.sessionKey, elapsedDays);
  save.history = [summary, ...(save.history || [])].slice(0, 21);
  save.earthDays = Math.max(1, Number(save.earthDays || save.day || 1)) + elapsedDays;
  save.day = save.earthDays;
  save.sessionKey = currentKey;
  save.lastResetAt = now;
  save.location = "hall";
  selectedMapPlaceId = save.location;
  mapReturnActionId = "";
  save.form = "standard";
  save.weather = pickWeather(save.earthDays, save.weather);
  rememberLoginDay({
    sessionKey: currentKey,
    earthDay: save.earthDays,
    weather: save.weather,
    firstSeenAt: now,
  });
  save.stableDays = Math.max(1, Number(save.stableDays || 1)) + 1;
  save.status = dailyStatusBase();
  save.hidden = dailyHiddenBase();
  save.done = {};
  save.dailyPace = { firstActionAt: 0, lastActionAt: 0 };
  save.dailyMap = createDailyMap(currentKey);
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

function createDailyMap(sessionKey = save?.sessionKey || currentCycleKey()) {
  return {
    sessionKey,
    sidePathId: "",
    sidePathUsed: false,
  };
}

function ensureMapMemory() {
  if (!save.placeEchoes || typeof save.placeEchoes !== "object") save.placeEchoes = {};
  if (!save.dailyMap || typeof save.dailyMap !== "object" || save.dailyMap.sessionKey !== save.sessionKey) {
    save.dailyMap = createDailyMap(save.sessionKey);
  }
  recordPlaceEcho(save.location, { silent: true });
}

function placeEcho(placeId = save.location) {
  ensureMapMemory();
  return save.placeEchoes[placeId] || null;
}

function placeEchoStage(placeId = save.location) {
  const echo = placeEcho(placeId);
  if (echo?.sidePathId && echo.phrase) return { key: "voice", label: "耳语" };
  if (echo?.familiar) return { key: "familiar", label: "熟悉" };
  if (echo?.visited) return { key: "visited", label: "来过" };
  return { key: "none", label: "未到" };
}

function recordPlaceEcho(placeId = save.location, options = {}) {
  if (!places.some((place) => place.id === placeId)) return false;
  if (!save.placeEchoes || typeof save.placeEchoes !== "object") save.placeEchoes = {};
  const meta = placeEchoMeta[placeId] || {};
  const current = save.placeEchoes[placeId] || {};
  const next = {
    visited: Boolean(current.visited),
    familiar: Boolean(current.familiar),
    glow: Boolean(current.glow),
    phrase: current.phrase || "",
    sticker: current.sticker || "",
    sidePathId: current.sidePathId || "",
    updatedAt: Math.max(0, Number(current.updatedAt || 0)),
    weather: normalizeWeatherId(current.weather || current.weatherId || ""),
    weatherLabel: current.weatherLabel || "",
    phase: current.phase || "",
    earthDay: Math.max(0, Number(current.earthDay || 0)),
  };
  let changed = false;

  if (!next.visited) {
    next.visited = true;
    next.glow = true;
    next.phrase = copyOption(meta.visit, next.phrase);
    changed = true;
  }

  if (options.familiar && !next.familiar) {
    next.familiar = true;
    next.glow = true;
    next.phrase = copyOption(meta.familiar, next.phrase);
    changed = true;
  }

  if (options.sidePathId) {
    next.familiar = true;
    next.glow = true;
    next.sidePathId = options.sidePathId;
    next.phrase =
      options.phrase ||
      next.phrase ||
      copyOption(meta.familiar, copyOption(meta.visit, ""));
    next.sticker = options.sticker || meta.sticker || next.sticker;
    changed = true;
  }

  if (changed) {
    const weather = getWeather();
    next.updatedAt = Date.now();
    next.weather = weather.id;
    next.weatherLabel = weather.label;
    next.phase = timeLabel();
    next.earthDay = Math.max(1, Number(save.earthDays || save.day || 1));
  }
  save.placeEchoes[placeId] = next;
  return changed;
}

function voiceBoxRecordType(record = {}) {
  const echo = record.echo || {};
  if (echo.sidePathId) return "偷听到";
  if (record.stage?.key === "familiar") return "又听见";
  return "初听见";
}

function voiceBoxRecordReaction(record = {}) {
  const placeId = record.place?.id || "";
  const sidePathId = record.echo?.sidePathId || "";
  if (sidePathId === "dim-corridor") return "ta把这粒小光轻轻塞进罐口，像把声音也放低一点。";
  if (sidePathId === "earth-window-rail") return "ta贴着窗边听了一下，就把远处的灯折成一颗小点。";
  if (sidePathId === "silent-observatory") return "ta没有追问，只让空白在小罐里慢慢亮起来。";
  if (placeId === "garden") return "这是一小段没有目的的路，刚好够心情透口气。";
  if (placeId === "city") return "远处的生活被折得很小，还是暖得像贴着掌心。";
  if (placeId === "sleep") return "低噪把这一刻垫软了，像一只刚好合手的小枕头。";
  if (placeId === "nutrition") return "温热从杯沿落下来，替今天补上一点力气。";
  if (placeId === "observatory") return "ta只接住一小段信号，没有把远方拽得太近。";
  if (placeId === "knowledge") return "这句话像页角的小折痕，先藏在罐口边，等以后再看。";
  return "ta把这一刻轻轻旋进小罐里，留给稍后的自己。";
}

function voiceBoxRecords() {
  ensureMapMemory();
  return Object.entries(save.placeEchoes || {})
    .map(([placeId, echo]) => {
      const place = getPlace(placeId);
      const stage = placeEchoStage(placeId);
      const phrase =
        echo?.phrase ||
        copyOption(placeEchoMeta[placeId]?.visit, "", `${save.sessionKey}-${placeId}-voice-fallback`);
      return {
        place,
        echo,
        stage,
        phrase,
        sticker: echo?.sticker || placeEchoMeta[placeId]?.sticker || "",
        weatherLabel: echo?.weatherLabel || (echo?.weather ? weatherMeta[echo.weather]?.label : "") || getWeather().label,
        phase: echo?.phase || "星居某刻",
        earthDay: Math.max(1, Number(echo?.earthDay || save.earthDays || save.day || 1)),
        updatedAt: Math.max(0, Number(echo?.updatedAt || 0)),
        isNew: Boolean(echo?.glow),
      };
    })
    .filter((record) => record.echo?.visited && record.phrase)
    .sort((a, b) => b.updatedAt - a.updatedAt);
}

function voiceBoxNewCount() {
  return voiceBoxRecords().filter((record) => record.isNew).length;
}

function renderVoiceBoxTrigger() {
  const trigger = document.getElementById("voiceBoxTrigger");
  if (!trigger) return;
  const records = voiceBoxRecords();
  const fresh = records.filter((record) => record.isNew).length;
  const latest = records[0];
  trigger.classList.toggle("has-new", fresh > 0);
  trigger.classList.toggle("is-empty", records.length === 0);
  trigger.setAttribute(
    "aria-label",
    fresh
      ? `去偷听星螺里的悄悄话，有${fresh}句新耳语`
      : records.length
        ? `去偷听星螺里的悄悄话，已收好${records.length}句`
        : "去偷听星螺里的悄悄话",
  );
  trigger.title = fresh ? "星螺里有新耳语" : "去偷听";
  const count = document.getElementById("voiceBoxCount");
  if (count) count.textContent = records.length ? String(records.length) : "0";
  const preview = document.getElementById("voiceBoxPreview");
  if (preview) {
    preview.textContent = latest
      ? `${latest.place.name.replace("星图", "")} · ${fresh ? "刚偷到一句" : "还在偷听"}`
      : "耳朵贴墙等一句";
  }
}

function markVoiceBoxSeen() {
  let changed = false;
  Object.values(save.placeEchoes || {}).forEach((echo) => {
    if (echo?.glow) {
      echo.glow = false;
      changed = true;
    }
  });
  if (changed) persist();
}

function voiceBoxSourceLine(record = {}) {
  return `${(record.place?.name || "星居").replace("星图", "")}边的耳语 · ${record.weatherLabel || "星桥天气"} · 第${record.earthDay || 1}天 · ${record.phase || "星居某刻"}`;
}

function voiceBoxRecordHtml(record, index = 0) {
  const type = voiceBoxRecordType(record);
  const reaction = voiceBoxRecordReaction(record);
  return `
    <article class="voice-record ${record.isNew ? "is-new" : ""}" data-voice-record-card="${record.place.id}" tabindex="-1">
      <span class="voice-record-dot" aria-hidden="true"></span>
      <div class="voice-record-copy">
        <div class="voice-record-top"><span>${escapeHtml(type)}</span><em>${String(index + 1).padStart(2, "0")}</em></div>
        <h2>${escapeHtml(record.phrase)}</h2>
        <p>${escapeHtml(reaction)}</p>
        <small>${escapeHtml(voiceBoxSourceLine(record))}</small>
        ${record.sticker ? `<strong>${escapeHtml(record.sticker)}</strong>` : ""}
      </div>
      <button type="button" data-voice-place="${record.place.id}" aria-label="顺着${escapeHtml(record.place.name)}的声音去">顺着声音去</button>
    </article>
  `;
}

function renderVoiceMemoryAnchor() {
  const panel = document.getElementById("voiceMemoryAnchor");
  if (!panel) return;
  const records = voiceBoxRecords();
  const fresh = records.filter((record) => record.isNew).length;
  panel.classList.toggle("is-empty", records.length === 0);
  panel.innerHTML = `
    <header>
      <div>
        <span>偷听小罐</span>
        <strong>${records.length ? `${records.length}句悄悄话` : "等第一句悄悄话"}</strong>
      </div>
      <button type="button" data-voice-box-open>${fresh ? "去偷听" : "打开罐口"}</button>
    </header>
    <div class="voice-memory-ribbon" aria-label="偷听小罐耳语带">
      ${
        records.length
          ? records
              .slice(0, 4)
              .map(
                (record) => `
                  <button type="button" class="${record.isNew ? "is-new" : ""}" data-voice-box-open data-voice-focus="${record.place.id}">
                    <i aria-hidden="true"></i>
                    <span>${escapeHtml(record.place.name.replace("星图", ""))}</span>
                    <small>${escapeHtml(record.phrase)}</small>
                  </button>
                `,
              )
              .join("")
          : `<p>完成一次星卡、靠近一个地点，或发现隐藏侧径后，小罐口就会自己长出第一句悄悄话。</p>`
      }
    </div>
  `;
}

function renderVoiceBox(options = {}) {
  const dialog = document.getElementById("voiceBoxDialog");
  if (!dialog) return;
  const records = voiceBoxRecords();
  const fresh = records.filter((record) => record.isNew).length;
  const latest = records[0];
  dialog.innerHTML = `
    <div class="voice-box-shell" role="dialog" aria-modal="true" aria-labelledby="voiceBoxTitle">
      <header class="voice-box-head">
        <button type="button" data-voice-box-close aria-label="合上小罐" title="合上小罐"><span aria-hidden="true">×</span></button>
        <div>
          <span>偷听小罐</span>
          <h1 id="voiceBoxTitle">星螺</h1>
        </div>
        <strong>${records.length ? `${records.length}` : "0"}</strong>
      </header>
      <div class="voice-box-scroll">
        <section class="voice-box-intro ${fresh ? "has-new" : ""}">
          <div class="voice-box-orb has-image" aria-hidden="true">
            <img class="voice-box-logo-image" src="assets/ui/star-snail-jar.webp" width="381" height="512" decoding="async" alt="" />
            <span class="voice-box-logo-copy"><strong>星螺</strong></span>
          </div>
          <div>
            <span>${fresh ? `新悄悄话 ${fresh}` : "小罐贴着墙"}</span>
            <h2>${latest ? escapeHtml(latest.phrase) : "第一句悄悄话还没钻进来"}</h2>
            <p>${latest ? escapeHtml(voiceBoxRecordReaction(latest)) : "星螺会收起那些不必写进日志的小声响：一盏灯、一口热饮、一次短短的停留。它更像个爱偷听的小罐子。"}</p>
          </div>
        </section>
        <section class="voice-records" aria-label="星螺里听来的悄悄话">
          ${records.length ? records.map(voiceBoxRecordHtml).join("") : `<article class="voice-record is-empty"><span class="voice-record-dot" aria-hidden="true"></span><div class="voice-record-copy"><div class="voice-record-top"><span>空罐</span><em>00</em></div><h2>第一句悄悄话还在路上。</h2><p>今天可以先去星卡接一件轻日常，或到地图上靠近一个地点，让小罐子先听一会儿。</p><small>星居 · 等待中</small></div></article>`}
        </section>
      </div>
    </div>
  `;
  if (options.focusPlaceId) {
    requestAnimationFrame(() => focusVoiceBoxRecord(options.focusPlaceId));
  }
}
function focusVoiceBoxRecord(placeId = "") {
  const dialog = document.getElementById("voiceBoxDialog");
  const target = [...(dialog?.querySelectorAll("[data-voice-record-card]") || [])].find((item) => item.dataset.voiceRecordCard === placeId);
  if (!target) return;
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.classList.add("is-focused");
  target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
  target.focus({ preventScroll: true });
  setTimeout(() => target.classList.remove("is-focused"), prefersReducedMotion ? 900 : 1800);
}

function openVoiceBox(trigger = document.activeElement, options = {}) {
  const dialog = document.getElementById("voiceBoxDialog");
  if (!dialog) return;
  voiceBoxTrigger = trigger instanceof HTMLElement ? trigger : null;
  renderVoiceBox(options);
  setSceneHudExpanded(false);
  dialog.classList.remove("hidden");
  dialog.setAttribute("aria-hidden", "false");
  document.body.classList.add("voice-box-open");
  markVoiceBoxSeen();
  renderVoiceBoxTrigger();
  renderVoiceMemoryAnchor();
  const records = voiceBoxRecords();
  setSpeech(records.length ? "星螺小罐打开了。筱七把今天的悄悄话放得很轻。" : "星螺小罐还空着。等一件真实发生的小事慢慢落进来。每一句悄悄话都不用急着出现。");
  requestAnimationFrame(() => dialog.querySelector("[data-voice-box-close]")?.focus());
}

function closeVoiceBox(options = {}) {
  const dialog = document.getElementById("voiceBoxDialog");
  if (!dialog || dialog.classList.contains("hidden")) return;
  if (options.sound) playGameSfx("dialogClose");
  dialog.classList.add("hidden");
  dialog.setAttribute("aria-hidden", "true");
  dialog.innerHTML = "";
  document.body.classList.remove("voice-box-open");
  const trigger = voiceBoxTrigger;
  voiceBoxTrigger = null;
  if (trigger?.isConnected) requestAnimationFrame(() => trigger.focus());
}

function goToVoicePlace(placeId = "") {
  closeVoiceBox({ sound: false });
  switchTab("map");
  requestAnimationFrame(() => viewPlaceEcho(placeId));
}

function currentHour() {
  return new Date().getHours();
}

function isEveningOrNight() {
  const hour = currentHour();
  return hour >= 17 || hour < 6;
}

function mapSidePathFits(sidePath) {
  const weather = getWeather();
  const visits = save.placeVisits || {};
  const completed = completedActionIds().length;
  if (sidePath.id === "dim-corridor") {
    return (
      isNight() ||
      save.status.energy < 46 ||
      save.hidden.pressure >= 52 ||
      Boolean(weather.quiet) ||
      weatherPlaceTone("sleep", weather) === "good" ||
      completed >= 2
    );
  }
  if (sidePath.id === "earth-window-rail") {
    return (
      save.status.connection >= 54 &&
      isEveningOrNight() &&
      Number(visits.city || 0) > 0 &&
      weatherPlaceTone("city", weather) !== "block"
    );
  }
  if (sidePath.id === "silent-observatory") {
    return (
      (Boolean(weather.quiet) || weatherPlaceTone("observatory", weather) !== "good") &&
      Number(visits.observatory || 0) > 0 &&
      save.hidden.curiosity >= 46 &&
      save.status.connection >= 30 &&
      save.status.connection <= 72
    );
  }
  return false;
}

function deterministicPick(items = [], key = "") {
  if (!items.length) return null;
  const seed = String(key)
    .split("")
    .reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return items[seed % items.length];
}

function dailySidePath() {
  ensureMapMemory();
  if (save.dailyMap.sidePathUsed) return null;
  if (save.dailyMap.sidePathId) {
    return mapSidePaths.find((sidePath) => sidePath.id === save.dailyMap.sidePathId) || null;
  }
  const available = mapSidePaths.filter(mapSidePathFits);
  const picked = deterministicPick(available, `${save.sessionKey}-${save.weather}-${save.location}`);
  if (!picked) return null;
  save.dailyMap.sidePathId = picked.id;
  return picked;
}

function completedDailySidePath() {
  ensureMapMemory();
  if (!save.dailyMap.sidePathUsed || !save.dailyMap.sidePathId) return null;
  return mapSidePaths.find((sidePath) => sidePath.id === save.dailyMap.sidePathId) || null;
}

function todayIntentPlaceId() {
  const card = getTodayCard();
  return actions[card.action]?.place || save.location;
}

function placeMapState(placeId = save.location) {
  const weather = getWeather();
  const intentPlaceId = todayIntentPlaceId();
  const weatherTone = weatherPlaceTone(placeId, weather);
  const care = resolveXiaoqiState({ placeId });
  const farPlace = ["knowledge", "city", "observatory"].includes(placeId);
  if (weatherTone === "block" || (isNight() && farPlace) || (care.hardRecovery && farPlace)) {
    return { key: "low", className: "low", label: "信号校准中", note: "先看别处", order: 3 };
  }
  if (care.blocksOutdoor || weatherTone === "slow") {
    return { key: "slow", className: "slow", label: "信号偏轻", note: "适合短停", order: 2 };
  }
  if (placeId === intentPlaceId) {
    return { key: "bright", className: "bright intent", label: "信号增强", note: "今日建议", order: 0 };
  }
  if (weatherTone === "good") return { key: "bright", className: "bright", label: "信号增强", note: "天气顺路", order: 1 };
  return { key: "steady", className: "steady", label: "信号稳定", note: "安心慢走", order: 1.5 };
}

function mapRouteButtonText(readiness) {
  if (readiness.state === "later") return "看路线";
  if (readiness.state === "light") return "短停";
  return "点亮";
}

function mapStatusSummaryHtml(intentPlaceId = todayIntentPlaceId()) {
  const intentState = placeMapState(intentPlaceId);
  const counts = starMapNodes.reduce(
    (result, node) => {
      const state = placeMapState(node.id).key;
      result[state] = (result[state] || 0) + 1;
      return result;
    },
    { bright: 0, steady: 0, slow: 0, low: 0 },
  );
  const current = getPlace(save.location).name;
  const intent = getPlace(intentPlaceId).name;
  const items = [
    ["bright", "信号增强", counts.bright],
    ["steady", "信号稳定", counts.steady],
    ["slow", "信号偏轻", counts.slow],
    ["low", "校准中", counts.low],
  ];
  return `
    <div class="map-status-ribbon" aria-label="今日地图信号摘要">
      <span><em>当前</em>${current}</span>
      <span class="${intentState.key}"><em>今日建议</em>${intent} · ${intentState.label}</span>
      ${items
        .map(([key, label, count]) => `<span class="${key}"><em>${label}</em>${count}处</span>`)
        .join("")}
    </div>
  `;
}

function routeDialogCopy(place, readiness, alternativeId = "") {
  const blocked = readiness.state === "later";
  const negotiated = readiness.state === "light";
  const mapState = readiness.mapState || placeMapState(place.id);
  const reason = readiness.care?.reason ? `${readiness.care.reason}。` : blocked ? "这条信号还在校准。" : "这条信号适合轻一点接住。";
  const alternative = alternativeId ? `先看看「${actions[alternativeId].label}」，让今天轻一点。` : "先看看别处，或留在当前位置缓一会儿。";
  if (blocked) {
    return copyOption(
      [
        `${reason}${place.name}的信号正在校准，先看看别处。${alternative}`,
        `${place.name}暂时接不稳，不是关闭。先看看别处，等信号稳一点再回来。`,
        `这条路线今天还没对齐。筱七先不勉强，去更轻的地方坐一会儿。`,
        `星居把${place.name}留到稍后。现在先看看别处，不把今天推得太满。`,
      ],
      `${reason}${place.name}的信号正在校准，先看看别处。${alternative}`,
      `${save.sessionKey}-${save.weather}-${place.id}-route-blocked`,
    );
  }
  if (negotiated) {
    return copyOption(
      [
        `${reason}${place.name}的信号偏轻，适合短停，到了以后及时回来。`,
        `${place.name}可以过去，但只接一小段，先看一眼就好。`,
        `这段信号有点轻，短停比久留更合适。筱七看见就回来。`,
        `筱七可以试着去，但用短停节奏，不把自己推得太远。`,
      ],
      `${reason}${place.name}的信号偏轻，适合短停，到了以后及时回来。`,
      `${save.sessionKey}-${save.weather}-${place.id}-route-light`,
    );
  }
  const readyLabel = mapState.key === "bright" ? "信号增强" : "信号稳定";
  const readyGuide = mapState.key === "bright" ? "今天和主星卡对上了，适合先看这里。" : "可以按自己的步速过去。";
  return copyOption(
    [
      `${place.name}${readyLabel}，${readyGuide}`,
      `这段路线已经对齐，可以慢慢点亮，不需要赶。`,
      `${place.name}接得住今天的节奏，过去后会留下一粒地点小光。`,
      `星居已经把信号校准好，筱七可以按自己的步速过去。`,
    ],
    `${place.name}${readyLabel}，${readyGuide}`,
    `${save.sessionKey}-${save.weather}-${place.id}-route-ready`,
  );
}

function mapBlockedTravelLine(place) {
  return copyOption(
    [
      `${place.name}的信号还在校准。筱七先看看别处，把这段留给状态更稳的时候。`,
      `${place.name}暂时接不稳。ta不勉强打开，先去更轻的地方坐一会儿。`,
      `这条路线今天还没对齐。筱七先回到熟悉的地方，等信号稳一点再回来。`,
      `星居提示${place.name}需要稍后校准。ta先看看别处，不把今天推得太满。`,
    ],
    `${place.name}的信号还在校准。筱七先看看别处，把这段留给状态更稳的时候。`,
  );
}

function mapDialogSignalMark(readiness, mapState) {
  if (readiness.state === "later") return "校";
  if (readiness.state === "light") return "轻";
  if (mapState.key === "bright") return "增";
  return "稳";
}

function mapDialogSignalTitle(readiness, mapState) {
  if (readiness.state === "later") return "信号校准中";
  if (readiness.state === "light") return "信号偏轻，建议短停";
  if (mapState.key === "bright") return "信号增强";
  return "信号稳定";
}

function mapTravelLine(place, readiness) {
  const travel = placeCopy(place.id, "travel");
  if (readiness.state === "light") {
    return copyOption(
      [
        `筱七短停到${place.name}。${travel}`,
        `ta把路线压成短停模式，慢慢到了${place.name}。${travel}`,
        `${place.name}只亮起一小段路，ta看见以后就把步速放慢。${travel}`,
      ],
      `筱七走到${place.name}。${travel}`,
    );
  }
  return copyOption(
    [
      `筱七走到${place.name}。${travel}`,
      `路线亮起后，ta按自己的步速来到${place.name}。${travel}`,
      `${place.name}接住了这段移动。${travel}`,
      `ta从星居路线里慢慢走过去，最后停在${place.name}。${travel}`,
    ],
    `筱七走到${place.name}。${travel}`,
  );
}

function echoTagHtml(placeId = save.location) {
  const stage = placeEchoStage(placeId);
  const echo = placeEcho(placeId);
  const sidePathClass = echo?.sidePathId ? ` side-path-${echo.sidePathId}` : "";
  if (stage.key === "none") return `<span class="tag echo-tag none">未到</span>`;
  return `<span class="tag echo-tag ${stage.key}${sidePathClass}">星螺：${stage.label}</span>`;
}

function echoDetailHtml(placeId = save.location) {
  const echo = placeEcho(placeId);
  if (!echo?.visited) return "";
  const stage = placeEchoStage(placeId);
  const phrase =
    echo.phrase ||
    copyOption(placeEchoMeta[placeId]?.visit, "", `${save.sessionKey}-${placeId}-echo-visit`);
  const sticker = echo.sticker || (stage.key === "familiar" ? placeEchoMeta[placeId]?.sticker : "");
  const sidePathClass = echo.sidePathId ? ` side-path-${echo.sidePathId}` : "";
  return `
    <div class="map-echo-strip ${stage.key}${sidePathClass}">
      <span>${stage.label}</span>
      <p>${escapeHtml(phrase)}</p>
      ${sticker ? `<strong>${escapeHtml(sticker)}</strong>` : ""}
    </div>
  `;
}

function triggerMapSidePath(sidePathId = "") {
  ensureMapMemory();
  const sidePath = mapSidePaths.find((item) => item.id === sidePathId);
  if (!sidePath) return;
  if (save.dailyMap.sidePathUsed) {
    showToast("今天已经收好一粒地点小光。");
    return;
  }
  const place = getPlace(sidePath.placeId);
  const sidePathText = sidePathCopy(sidePath, "text");
  const sidePathQuote = sidePathCopy(sidePath, "quote");
  save.dailyMap.sidePathId = sidePath.id;
  save.dailyMap.sidePathUsed = true;
  save.location = place.id;
  selectedMapPlaceId = place.id;
  syncFormToPlace(place.id);
  notePlaceVisit(place.id);
  recordPlaceEcho(place.id, {
    familiar: true,
    sidePathId: sidePath.id,
    phrase: sidePathQuote,
    sticker: sidePath.sticker,
  });
  addHidden({ autonomy: 1, pressure: -2, memoryClarity: 3 });
  addStatus({
    mood: sidePath.id === "dim-corridor" ? 2 : 1,
    connection: sidePath.id === "earth-window-rail" ? -1 : 0,
  });
  addLog(`${sidePathText}「${sidePathQuote}」`, sidePath.name);
  if (currentTab === "memory") logPanelMode = "today";
  const line = `${sidePath.name}亮了一下。${sidePathText} ta把这粒小光旋进${place.name}旁边的星螺：${sidePathQuote}`;
  setSpeech(line);
  addFeed(line);
  showToast("有一粒小光落进星螺。", { sound: "phraseCollect" });
  persistAndRender();
}

function recoveryActionIds() {
  return ["rest", "meal", "garden", "tidy", "memory"];
}

const recoveryNeedRules = [
  {
    key: "energy",
    statusKey: "energy",
    active: () => save.status.energy < 38,
    summary: "补能",
    focus: "先补能量",
    hint: "生命能量偏低。",
    wish: "想先把生命能量接回来",
    reason: "筱七现在需要一个明确的恢复入口。先星眠、补给或短休一下，再看其他安排。",
    actions: ["rest", "meal"],
  },
  {
    key: "life",
    statusKey: "life",
    active: () => save.status.life < 38,
    summary: "整理",
    focus: "照顾星居",
    hint: "星居舒适度偏低。",
    wish: "想先把星居照顾舒服一点",
    reason: "房间和身体节奏还没接稳，先整理一小处、吃点东西或留下一句记录。",
    actions: ["tidy", "meal", "memory"],
  },
  {
    key: "mood",
    statusKey: "mood",
    active: () => save.status.mood < 38 || save.hidden.pressure > 68,
    summary: "放松",
    focus: "放慢一点",
    hint: "心情电波需要降噪。",
    wish: "想把今天的小光收轻一点",
    reason: "筱七现在更需要低噪和留白。散步、星眠或短记录都比继续追新内容更合适。",
    actions: ["garden", "rest", "memory"],
  },
  {
    key: "connection",
    statusKey: "connection",
    active: () => save.status.connection < 34,
    summary: "校准",
    focus: "接稳信号",
    hint: "星际连接偏弱。",
    wish: "想先把星际连接接稳一点",
    reason: "连接太弱时不适合开很远的窗口。先短观测、整理或记录一小段，让信号慢慢回到可用。",
    actions: ["observe", "memory", "tidy", "rest"],
  },
];

const repeatableRecoveryActionIds = ["rest", "meal", "garden", "tidy", "memory", "observe"];

function activeRecoveryNeeds() {
  if (save.done?.nightReview) return [];
  return recoveryNeedRules.filter((need) => need.active());
}

function actionSupportsRecoveryNeed(actionId, need) {
  const action = actions[actionId];
  if (!action || !need) return false;
  const impact = action.impact || {};
  const hidden = action.hidden || {};
  if (need.statusKey && Number(impact[need.statusKey] || 0) > 0) return true;
  if (need.key === "mood" && Number(hidden.pressure || 0) < 0) return true;
  return false;
}

function recoveryNeedForAction(actionId) {
  return activeRecoveryNeeds().find(
    (need) => need.actions.includes(actionId) && actionSupportsRecoveryNeed(actionId, need),
  );
}

function isActiveRecoveryAction(actionId) {
  return Boolean(recoveryNeedForAction(actionId));
}

function canRepeatRecoveryAction(actionId) {
  return (
    Boolean(save.done?.[actionId]) &&
    repeatableRecoveryActionIds.includes(actionId) &&
    isActiveRecoveryAction(actionId)
  );
}

function recoveryHintForAction(actionId) {
  const need = recoveryNeedForAction(actionId);
  if (!need) return "短线恢复";
  if (save.done?.[actionId]) return `${need.hint} 这张星卡可短线再接一次。`;
  return need.hint;
}

function recoveryCandidateScore(actionId) {
  return activeRecoveryNeeds().reduce((best, need, needIndex) => {
    const actionIndex = need.actions.indexOf(actionId);
    if (actionIndex < 0 || !actionSupportsRecoveryNeed(actionId, need)) return best;
    const donePenalty = save.done?.[actionId] ? 20 : 0;
    return Math.min(best, needIndex * 100 + actionIndex * 10 + donePenalty);
  }, 9999);
}

function recoveryCandidateActionIds(currentActionId = "", options = {}) {
  const includeDoneRepeats = options.includeDoneRepeats !== false;
  const seen = new Set();
  return activeRecoveryNeeds()
    .flatMap((need) => need.actions)
    .filter((actionId) => {
      if (seen.has(actionId) || actionId === currentActionId || !actions[actionId]) return false;
      seen.add(actionId);
      if (save.done?.[actionId] && (!includeDoneRepeats || !canRepeatRecoveryAction(actionId))) return false;
      if (!isActiveRecoveryAction(actionId)) return false;
      const result = evaluateAction(actions[actionId], actionId, { ignoreDailyLimit: true });
      return ["accept", "lighter", "move"].includes(result);
    })
    .sort((a, b) => recoveryCandidateScore(a) - recoveryCandidateScore(b));
}

function recoveryTodayCard() {
  const needs = activeRecoveryNeeds();
  if (!needs.length) return null;
  const primaryNeed = needs[0];
  const candidates = recoveryCandidateActionIds("", { includeDoneRepeats: true });
  const action = candidates.find((actionId) => primaryNeed.actions.includes(actionId)) || candidates[0];
  if (!action) return null;
  const backups = candidates.filter((actionId) => actionId !== action).slice(0, 2);
  const backupSet = new Set([action, ...backups]);
  const fallbackBackups = recoveryActionIds()
    .filter((actionId) => !backupSet.has(actionId) && actions[actionId] && (!save.done?.[actionId] || canRepeatRecoveryAction(actionId)))
    .slice(0, 2 - backups.length);
  return {
    summary: primaryNeed.summary,
    focus: primaryNeed.focus,
    hint: primaryNeed.hint,
    wish: primaryNeed.wish,
    reason: primaryNeed.reason,
    action,
    backups: [...backups, ...fallbackBackups].slice(0, 2),
  };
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
    ? "ta现在需要先恢复，不适合继续接高消耗安排"
    : currentPlaceNeedsQuiet
      ? `${getPlace(placeId).name}适合低噪停留，先保持疗愈形态`
      : recovery
        ? "ta今天更需要低噪和轻一点的节奏"
        : outdoorPlace && !outdoorReady
          ? "外环条件还没稳住，先留在日常路线更合适"
          : "ta现在能接住这段安排";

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
  const recoveryAction = recoveryCandidateActionIds("", { includeDoneRepeats: true })[0];
  if (recoveryAction) return recoveryAction;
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
  recordPlaceEcho(placeId);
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

function mapReturnActionMatchesPlace(placeId = save.location) {
  const action = actions[mapReturnActionId];
  if (!action || action.place !== placeId) return false;
  return !save.done?.[mapReturnActionId] || canRepeatRecoveryAction(mapReturnActionId);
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
  const repeatRecovery = canRepeatRecoveryAction(actionId);
  if (save.done?.[actionId] && !repeatRecovery) return "今天已经记录过";
  if (save.done?.nightReview) return "今晚已收尾，明天再继续";
  const care = resolveXiaoqiState({ placeId: action?.place || save.location, action, actionId });
  if (recentOutcomeCount(actionId, "refuse") >= 2) return "这件事刚被婉拒过，先给ta一点恢复时间";
  if (care.hardRecovery && !recoveryActionIds().includes(actionId)) return care.reason;
  if (isDailyFull() && !["rest", "memory", "tidy"].includes(actionId) && !isActiveRecoveryAction(actionId)) return "今天已经安排了三段日常，先留一点空白";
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
  const recoveryCandidate = recoveryCandidateActionIds(currentActionId, { includeDoneRepeats: true })[0];
  if (recoveryCandidate) return recoveryCandidate;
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
  if (save.done?.nightReview) {
    return {
      title: "收尾",
      note: "今天已经收好，星眠舱保持低噪。",
      guide: "只留日志、回看，或明天再继续。",
    };
  }
  if (completed >= 3) {
    const nightGate = nightPaceGate();
    return {
      title: nightGate.canConfirm ? "收尾" : "留白",
      note: nightGate.canConfirm ? "夜色到了，可以把今天温柔收住。" : "日常已经落下几段，后面给ta一点空白。",
      guide: nightGate.canConfirm ? "适合写日志、整理，或确认晚安。" : "看看日志、整理一小处，晚点再回来。",
    };
  }
  if (save.status.energy < 36) {
    return {
      title: "低电量",
      note: "先照顾身体，不把ta推向远路线。",
      guide: "早餐、星眠或短休息更合适。",
    };
  }
  if (save.hidden.pressure > 70 || save.status.mood < 42) {
    return {
      title: "慢慢来",
      note: "外界噪声有点多，今天轻声慢走。",
      guide: "短路线、整理或安静停留更合适。",
    };
  }
  if (save.status.connection > 68 && save.hidden.curiosity > 58 && save.status.energy > 48) {
    return {
      title: "好奇",
      note: "远端信号亮着，但只适合短看。",
      guide: "短观测、知识充能或遥望地球都可以。",
    };
  }
  if (save.hidden.rhythm > 70 && save.hidden.pressure < 58) {
    return {
      title: "日常",
      note: "星居稳住了，可以顺着一件小事慢慢走。",
      guide: "整理、记录、散步都不用赶。",
    };
  }
  return {
    title: "日常",
    note: "没有特别事件也很好，今天走轻一点。",
    guide: "适合整理、散步，或写下一句话。",
  };
}
function rhythmWord() {
  return rhythmInfo().title;
}

function setElementText(id, text) {
  const element = document.getElementById(id);
  if (element) element.textContent = text;
}

function trimSentenceEnd(text = "") {
  return String(text).trim().replace(/[。！？.!?]+$/u, "");
}

function homePlaceStickerLabel(placeId = save.location) {
  const labels = {
    hall: "中",
    sleep: "眠",
    nutrition: "补",
    garden: "叶",
    knowledge: "知",
    observatory: "观",
    city: "地",
  };
  return labels[placeId] || getPlace(placeId).name.slice(0, 1);
}

function homeSignalSkin(mapState) {
  if (mapState.key === "bright") return "bright";
  if (mapState.key === "slow") return "slow";
  if (mapState.key === "low") return "low";
  return "steady";
}

function homeRhythmSkin(rhythm) {
  if (["收尾", "留白"].includes(rhythm.title)) return "closing";
  if (rhythm.title === "低电量") return "low";
  if (rhythm.title === "慢慢来") return "slow";
  if (rhythm.title === "好奇") return "curious";
  return "daily";
}

function homeRhythmBadge(rhythm) {
  if (rhythm.title === "收尾") return "收灯";
  if (rhythm.title === "留白") return "留白";
  if (rhythm.title === "低电量") return "恢复";
  if (rhythm.title === "慢慢来") return "轻走";
  if (rhythm.title === "好奇") return "短看";
  return "安稳";
}

function homeWishActionTag(actionId) {
  const labels = {
    meal: "热补给",
    tidy: "整理一角",
    garden: "短散步",
    study: "轻资料",
    memory: "一句话",
    observe: "短观测",
    city: "短遥望",
    rest: "低噪",
  };
  return labels[actionId] || "轻日常";
}

function homeWishLine(todayCard, actionId, place) {
  const lines = {
    meal: "想先补一点热的，让身体慢慢醒来。",
    tidy: "想把星居收成舒服的样子。",
    garden: "想去花园走一小段，让心情落平。",
    study: "想读一页地球资料，看懂一点就好。",
    memory: "想把今天的一句话先写下来。",
    observe: "想去观测台看一眼微光，看见就回来。",
    city: "想隔着窗口看一会儿地球，再回星居。",
    rest: "想把灯调暗一点，先休息一会儿。",
  };
  return todayCard.wish || lines[actionId] || `想在${place.name}停一小会儿。`;
}

function homeWishRouteLine(actionId, place, mapState, readiness) {
  const actionLines = {
    meal: "先补一点热的，别急着开始。",
    tidy: "只整理一小处，让房间舒服。",
    garden: "走一小段，风和叶影够了。",
    study: "读一页就收，不把信息铺满。",
    memory: "写下一句话，让今天有个落点。",
    observe: "只看一段微光，看见就回来。",
    city: "隔窗看一会儿地球，再回星居。",
    rest: "把灯调低，短短休息一会儿。",
  };
  const actionLine = actionLines[actionId] || "慢慢靠近，不需要赶。";
  if (save.done?.nightReview) return "今天已经收好，星眠舱保持低噪就好。";
  if (readiness.tone === "done") return "这个小愿望已经放进日志，后面慢慢来。";
  if (["later", "hold"].includes(readiness.tone) || mapState.key === "low") {
    return `${place.name}还在校准，先换个更轻的方向。`;
  }
  if (readiness.tone === "move") return `${place.name}${mapState.label}，先从地图慢慢过去。`;
  if (readiness.tone === "light" || mapState.key === "slow") return `${place.name}适合短停，${actionLine}`;
  if (mapState.key === "bright") return `${place.name}信号增强，${actionLine}`;
  return `${place.name}信号稳定，${actionLine}`;
}

function homeWishSignalLabel(mapState, readiness) {
  if (save.done?.nightReview) return "已收好";
  if (readiness.tone === "done") return "已回应";
  if (["later", "hold"].includes(readiness.tone)) return "先缓缓";
  if (readiness.tone === "light") return "短停";
  return mapState.label;
}

const wishSpellPool = [
  "光在暗处有名字。",
  "沉默并非空白。",
  "影子记得光的形状。",
  "远方也住在此刻。",
  "星辰各有背面。",
  "时间从不直行。",
  "空白藏着方向。",
  "深处没有边界。",
  "小光先于答案抵达。",
  "门外仍是宇宙。",
  "未见之物仍在生长。",
  "每次停留都在远行。",
  "黑暗替微光保存名字。",
  "风停下，世界仍在移动。",
  "遗忘也会留下形状。",
  "路在脚步之后出现。",
  "答案醒在问题之后。",
  "此刻比永远更深。",
  "无声之处，也有潮汐。",
  "光穿过，也会停留。",
  "看不见的仍在转向。",
  "边界只是光的迟疑。",
  "星河从一粒尘埃开始。",
  "所有抵达都曾迷路。",
  "距离是另一种靠近。",
  "消失只是换了方向。",
  "夜色并不拒绝光。",
  "未知也在凝视我们。",
  "名字之外，万物相连。",
  "终点在起点里沉睡。",
  "微光知道黑暗的边界。",
  "世界在凝视中显形。",
  "失去的仍参与此刻。",
  "漂流也有自己的轨道。",
  "宇宙从不重复沉默。",
  "一瞬也能容下永恒。",
  "远处正从脚下开始。",
  "静止只是缓慢的远行。",
  "每颗星都在告别过去。",
  "无形之物最先抵达。",
  "夜晚替万物保存秘密。",
  "看见之前，光已出发。",
  "未完成，也是一种形状。",
  "一切经过，都留下引力。",
  "星光抵达时，星已远去。",
  "我们只借住在此刻。",
  "每一道门都通向未知。",
  "小光也曾拥有名字。",
  "秘密不需要被解开。",
];

const wishSpellEchoes = [
  "不必解释。",
  "让它停留片刻。",
  "答案正在更深处。",
  "读过，便已发生。",
  "它只向此刻显现。",
  "有些小光不必寻找。",
  "先听见沉默。",
  "把余义留给星空。",
];

const wishSpellSeals = ["无名星印", "寂光密语", "远潮残响", "暗轨箴言", "折光短章", "中庭秘句", "星桥谜语", "晨昏星印"];

function stableTextHash(key = "") {
  let hash = 2166136261;
  String(key).split("").forEach((char) => {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  });
  return hash >>> 0;
}

function pickDailyPart(items = [], key = "") {
  if (!items.length) return "";
  return items[stableTextHash(key) % items.length];
}

function dailyWishSpell(todayCard, actionId, place) {
  const day = Math.max(1, Number(save.earthDays || save.day || 1));
  const key = `${save.sessionKey}-${save.weather}-${day}-${actionId}-${place.id}`;
  const spellOffset = stableTextHash(`${save.sessionKey}-wish-spell`) % wishSpellPool.length;
  return {
    key,
    text: wishSpellPool[(spellOffset + day - 1) % wishSpellPool.length],
    hint: pickDailyPart(wishSpellEchoes, `${key}-echo`),
    seal: pickDailyPart(wishSpellSeals, `${key}-seal`),
    day,
  };
}

function setWishCardFlipped(card = document.getElementById("wishCard"), flipped = false) {
  if (!card) return;
  card.classList.toggle("is-flipped", flipped);
  card.setAttribute("aria-pressed", String(flipped));
  card.setAttribute("aria-label", flipped ? "今日小愿望背面，轻触回到愿望" : "今日小愿望，轻触翻看星际咒语");
  card.querySelector(".wish-face-front")?.setAttribute("aria-hidden", flipped ? "true" : "false");
  card.querySelector(".wish-face-back")?.setAttribute("aria-hidden", flipped ? "false" : "true");
}

function toggleWishCard(card = document.getElementById("wishCard")) {
  if (!card) return;
  setWishCardFlipped(card, !card.classList.contains("is-flipped"));
}

function homeRhythmNowLabel(rhythm) {
  const completed = completedActionIds().length;
  if (save.done?.nightReview) return "已经收灯";
  if (completed >= 3) return "只留轻记录";
  if (rhythm.title === "低电量") return "只接低噪恢复";
  if (rhythm.title === "慢慢来") return "一件轻事就好";
  if (rhythm.title === "好奇") return "短看，不追远";
  return completed ? "慢慢过下一件" : "从轻日常开始";
}

function homeRhythmCloseLabel(rhythm) {
  const completed = completedActionIds().length;
  const nightGate = nightPaceGate();
  if (save.done?.nightReview) return "明天再开灯";
  if (nightGate.canConfirm) return "可以说晚安";
  if (completed >= 3) return "给今天留白";
  if (rhythm.title === "低电量") return "有困意就停";
  if (rhythm.title === "慢慢来") return "松一点就好";
  if (rhythm.title === "好奇") return "看见就回来";
  return completed ? "做完就歇会儿" : "不用马上填满";
}

function renderHomeSummary(todayCard, rhythm) {
  const action = actions[todayCard.action] || actions.memory;
  const place = getPlace(action?.place || save.location);
  const mapState = placeMapState(place.id);
  const readiness = actionReadiness(todayCard.action);
  const actionMeta = actionScheduleMeta[todayCard.action] || {};
  const wishCard = document.getElementById("wishCard");
  const rhythmCard = document.getElementById("rhythmCard");
  const spell = dailyWishSpell(todayCard, todayCard.action, place);

  if (wishCard) wishCard.dataset.signal = homeSignalSkin(mapState);
  if (wishCard) wishCard.dataset.readiness = readiness.tone || "ok";
  if (wishCard) {
    if (wishCard.dataset.spellKey && wishCard.dataset.spellKey !== spell.key) {
      setWishCardFlipped(wishCard, false);
    }
    wishCard.dataset.spellKey = spell.key;
  }
  if (rhythmCard) rhythmCard.dataset.rhythm = homeRhythmSkin(rhythm);

  setElementText("wishSummary", action?.label || todayCard.focus || todayCard.summary);
  setElementText("wishNote", homeWishLine(todayCard, todayCard.action, place));
  setElementText("wishPlaceSticker", homePlaceStickerLabel(place.id));
  setElementText("wishSignalBadge", homeWishSignalLabel(mapState, readiness));
  setElementText("wishPlaceName", place.name);
  setElementText("wishActionTag", homeWishActionTag(todayCard.action) || actionMeta.role || "轻日常");
  setElementText("wishRouteMeta", homeWishRouteLine(todayCard.action, place, mapState, readiness));
  setElementText("wishSpell", spell.text);
  setElementText("wishSpellHint", spell.hint);
  setElementText("wishSpellPlace", place.name);
  setElementText("wishSpellSeed", `${spell.seal} · 第${spell.day}日`);

  setElementText("rhythmSummary", rhythm.title);
  setElementText("rhythmNote", rhythm.note);
  setElementText("rhythmStatusBadge", homeRhythmBadge(rhythm));
  setElementText("rhythmNowLabel", homeRhythmNowLabel(rhythm));
  setElementText("rhythmCloseLabel", homeRhythmCloseLabel(rhythm));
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

function weatherRouteSummary(weather = getWeather()) {
  const placeNames = (ids = [], limit = 3) =>
    ids
      .map((placeId) => places.find((place) => place.id === placeId)?.name.replace("星图", ""))
      .filter(Boolean)
      .slice(0, limit)
      .join("、");
  const good = placeNames(weather.goodPlaces);
  const slow = placeNames(weather.slowPlaces, 2);
  const blocked = placeNames(weather.blockPlaces, 2);
  const parts = [];
  if (good) parts.push(`增强：${good}`);
  if (slow) parts.push(`偏轻：${slow}`);
  if (blocked) parts.push(`收光：${blocked}`);
  return parts.length ? parts.join("；") : weather.mapNote || "常规路线保持稳定";
}

function weatherStationGroup(weatherId = "") {
  return weatherStationGroups.find((group) => group.weatherIds.includes(weatherId)) || weatherStationGroups[0];
}

function weatherArtHtml(weather, options = {}) {
  const src = weatherArtSrc(weather.id);
  const loading = options.eager ? "eager" : "lazy";
  const priority = options.eager ? ' fetchpriority="high"' : "";
  const image = src ? `<img src="${escapeHtml(src)}" alt="" loading="${loading}" decoding="async"${priority} />` : "";
  return `
    <div class="weather-art${src ? " has-image" : ""}" data-weather-art="${weather.id}" role="img" aria-label="${escapeHtml(weather.label)}示意图">
      ${image}
      <i aria-hidden="true"></i><span aria-hidden="true"></span><b aria-hidden="true"></b><em aria-hidden="true"></em>
    </div>
  `;
}

function weatherStationCardHtml(weather, currentId = "") {
  const group = weatherStationGroup(weather.id);
  const isCurrent = weather.id === currentId;
  return `
    <article class="weather-archive-card ${isCurrent ? "current" : ""}" data-weather-tone="${group.id}">
      ${weatherArtHtml(weather)}
      <div class="weather-archive-copy">
        <div class="weather-archive-title">
          <span>${escapeHtml(weather.summary || group.label)}</span>
          ${isCurrent ? "<em>今日</em>" : ""}
        </div>
        <h3>${escapeHtml(weather.label)}</h3>
        <p>${escapeHtml(weather.note || weather.effect)}</p>
        <dl>
          <div><dt>路线</dt><dd>${escapeHtml(weatherRouteSummary(weather))}</dd></div>
          <div><dt>隐藏观测</dt><dd>${escapeHtml(weatherHiddenPlay[weather.id] || "按地点状态留下不同回声。")}</dd></div>
        </dl>
      </div>
    </article>
  `;
}

function renderWeatherStation() {
  const dialog = document.getElementById("weatherStationDialog");
  if (!dialog) return;
  const current = getWeather();
  const currentGroup = weatherStationGroup(current.id);
  const groupsHtml = weatherStationGroups
    .map((group) => {
      const cards = group.weatherIds
        .map((weatherId) => weatherMeta[weatherId])
        .filter(Boolean)
        .map((weather) => weatherStationCardHtml(weather, current.id))
        .join("");
      return `
        <section class="weather-archive-group" id="weatherArchiveGroup-${group.id}" data-weather-group="${group.id}" aria-labelledby="weatherGroup-${group.id}">
          <header>
            <div><span>气象分区</span><h2 id="weatherGroup-${group.id}">${group.label}</h2></div>
            <p>${group.note}</p>
          </header>
          <div class="weather-archive-grid">${cards}</div>
        </section>
      `;
    })
    .join("");

  dialog.innerHTML = `
    <div class="weather-station-shell" role="dialog" aria-modal="true" aria-labelledby="weatherStationTitle">
      <header class="weather-station-head">
        <button type="button" data-weather-station-close aria-label="返回星居" title="返回星居"><span aria-hidden="true">←</span></button>
        <div><span>STARBRIDGE WEATHER</span><h1 id="weatherStationTitle">星桥气象台</h1></div>
        <strong>${weatherPool.length} 种</strong>
      </header>
      <div class="weather-station-scroll">
        <section class="weather-station-now" data-weather-tone="${currentGroup.id}" aria-labelledby="weatherNowTitle">
          ${weatherArtHtml(current, { eager: true })}
          <div class="weather-now-copy">
            <span class="weather-now-badge">今日 · ${currentGroup.label}</span>
            <h2 id="weatherNowTitle">${escapeHtml(current.label)}</h2>
            <p>${escapeHtml(current.note || current.effect)}</p>
          </div>
          <div class="weather-now-readout">
            <div><span>路线倾向</span><strong>${escapeHtml(current.mapNote || weatherRouteSummary(current))}</strong></div>
            <div><span>行动建议</span><strong>${escapeHtml(weatherPlaySummary(current))}</strong></div>
            <div><span>隐藏观测</span><strong>${escapeHtml(weatherHiddenPlay[current.id] || "按地点状态留下不同回声。")}</strong></div>
          </div>
        </section>
        <div class="weather-station-index" aria-label="跳转到气象档案分区">
          ${weatherStationGroups.map((group) => `<button type="button" data-weather-group-jump="${group.id}" data-weather-tone="${group.id}" aria-label="查看${group.label}，${group.weatherIds.length}种天气"><span>${group.label}</span><b>${group.weatherIds.length}</b></button>`).join("")}
        </div>
        <div class="weather-archive">${groupsHtml}</div>
      </div>
    </div>
  `;
}

function jumpToWeatherGroup(groupId = "") {
  const target = document.getElementById(`weatherArchiveGroup-${groupId}`);
  if (!target) return;
  target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  target.classList.remove("is-jump-target");
  requestAnimationFrame(() => target.classList.add("is-jump-target"));
  window.setTimeout(() => target.classList.remove("is-jump-target"), 900);
}

function openWeatherStation(trigger = document.activeElement) {
  const dialog = document.getElementById("weatherStationDialog");
  if (!dialog) return;
  weatherStationTrigger = trigger instanceof HTMLElement ? trigger : null;
  renderWeatherStation();
  setSceneHudExpanded(false);
  dialog.classList.remove("hidden");
  dialog.setAttribute("aria-hidden", "false");
  document.body.classList.add("weather-station-open");
  activeBgmOverrideKey = "weatherStation";
  syncBgm();
  requestAnimationFrame(() => dialog.querySelector("[data-weather-station-close]")?.focus());
}

function closeWeatherStation(options = {}) {
  const dialog = document.getElementById("weatherStationDialog");
  if (!dialog || dialog.classList.contains("hidden")) return;
  if (options.sound) playGameSfx("dialogClose");
  dialog.classList.add("hidden");
  dialog.setAttribute("aria-hidden", "true");
  dialog.innerHTML = "";
  document.body.classList.remove("weather-station-open");
  if (activeBgmOverrideKey === "weatherStation") {
    activeBgmOverrideKey = "";
    syncBgm();
  }
  const trigger = weatherStationTrigger;
  weatherStationTrigger = null;
  if (trigger?.isConnected) requestAnimationFrame(() => trigger.focus());
}

function shiftMonthKey(monthKey = currentCycleKey().slice(0, 7), amount = 0) {
  const [year, month] = monthKey.split("-").map(Number);
  const date = new Date(year || new Date().getFullYear(), (month || 1) - 1 + amount, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function stayDateLabel(dateKey = currentCycleKey()) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return `${year}年${month}月${day}日`;
}

function loginDayStreak(records = []) {
  const keys = new Set(records.map((item) => item.sessionKey));
  let cursor = currentCycleKey();
  let streak = 0;
  while (keys.has(cursor)) {
    streak += 1;
    const date = cycleDate(cursor);
    date.setDate(date.getDate() - 1);
    cursor = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }
  return streak;
}

function stayWeatherThumb(weather, className = "") {
  if (!weather) return `<span class="stay-weather-thumb ${className}" aria-hidden="true"><i></i></span>`;
  const src = weatherArtSrc(weather.id);
  const loading = className.includes("is-detail") ? "eager" : "lazy";
  return `
    <span class="stay-weather-thumb ${className}" data-weather-tone="${weatherStationGroup(weather.id).id}" aria-hidden="true">
      ${src ? `<img src="${escapeHtml(src)}" alt="" loading="${loading}" decoding="async" />` : "<i></i>"}
    </span>
  `;
}

function renderStayArchive() {
  const dialog = document.getElementById("stayArchiveDialog");
  if (!dialog) return;
  const records = sanitizeLoginDays(save.loginDays, save.history);
  const recordMap = new Map(records.map((item) => [item.sessionKey, item]));
  const currentKey = currentCycleKey();
  const currentMonth = currentKey.slice(0, 7);
  const earliestMonth = records[0]?.sessionKey.slice(0, 7) || currentMonth;
  if (!stayCalendarMonth || stayCalendarMonth > currentMonth) stayCalendarMonth = currentMonth;
  if (stayCalendarMonth < earliestMonth) stayCalendarMonth = earliestMonth;

  const [year, month] = stayCalendarMonth.split("-").map(Number);
  const daysInMonth = new Date(year, month, 0).getDate();
  const firstWeekday = new Date(year, month - 1, 1).getDay();
  const monthRecords = records.filter((item) => item.sessionKey.startsWith(`${stayCalendarMonth}-`));
  if (!stayCalendarSelectedKey.startsWith(`${stayCalendarMonth}-`)) {
    stayCalendarSelectedKey = monthRecords.at(-1)?.sessionKey || `${stayCalendarMonth}-01`;
  }
  const selectedRecord = recordMap.get(stayCalendarSelectedKey);
  const selectedWeather = selectedRecord ? weatherMeta[normalizeWeatherId(selectedRecord.weather)] : null;
  const selectedWeatherGroup = selectedWeather ? weatherStationGroup(selectedWeather.id) : null;
  const selectedWeatherRoute = selectedWeather
    ? selectedWeather.mapNote || weatherRouteSummary(selectedWeather)
    : "";
  const selectedIsFuture = stayCalendarSelectedKey > currentKey;
  const calendarCells = [];

  for (let index = 0; index < firstWeekday; index += 1) {
    calendarCells.push('<span class="stay-calendar-empty" aria-hidden="true"></span>');
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateKey = `${stayCalendarMonth}-${String(day).padStart(2, "0")}`;
    const record = recordMap.get(dateKey);
    const weather = record ? weatherMeta[normalizeWeatherId(record.weather)] : null;
    const tone = weather ? weatherStationGroup(weather.id).id : "";
    const classes = [
      "stay-calendar-day",
      record ? "is-logged" : "",
      dateKey === currentKey ? "is-today" : "",
      dateKey === stayCalendarSelectedKey ? "is-selected" : "",
      dateKey > currentKey ? "is-future" : "",
    ]
      .filter(Boolean)
      .join(" ");
    const stateLabel = dateKey > currentKey ? "尚未到来" : record ? `已登录，${weather?.label || "天气记录未存"}` : "未登录";
    calendarCells.push(`
      <button class="${classes}" type="button" data-stay-day="${dateKey}" ${tone ? `data-weather-tone="${tone}"` : ""} aria-label="${stayDateLabel(dateKey)}，${stateLabel}" title="${stateLabel}" ${dateKey > currentKey ? "disabled" : ""}>
        <b>${day}</b><i aria-hidden="true"></i>
      </button>
    `);
  }

  const weatherTrail = monthRecords.length
    ? monthRecords
        .map((record) => {
          const weather = weatherMeta[normalizeWeatherId(record.weather)];
          const day = Number(record.sessionKey.slice(-2));
          return `
            <button type="button" data-stay-day="${record.sessionKey}" class="${record.sessionKey === stayCalendarSelectedKey ? "is-selected" : ""}" aria-label="${day}日，${weather?.label || "天气记录未存"}">
              ${stayWeatherThumb(weather, "is-small")}
              <span><b>${day}日</b><small>${escapeHtml(weather?.label || "旧版记录")}</small></span>
            </button>
          `;
        })
        .join("")
    : '<p class="stay-weather-empty">这个月还没有点亮星居。</p>';

  const detailHtml = selectedIsFuture
    ? `<div class="stay-day-detail-copy"><span>尚未抵达</span><h2>${stayDateLabel(stayCalendarSelectedKey)}</h2><p>未来的天气会在那天登录星居后留下。</p></div>`
    : selectedRecord
      ? `
        ${stayWeatherThumb(selectedWeather, "is-detail")}
        <div class="stay-day-detail-copy">
          <span>第${selectedRecord.earthDay}日 · ${stayDateLabel(stayCalendarSelectedKey)}</span>
          <h2>${escapeHtml(selectedWeather?.label || "天气记录未存")}</h2>
          ${
            selectedWeather
              ? `<div class="stay-day-detail-tags"><span data-weather-tone="${selectedWeatherGroup.id}">${escapeHtml(selectedWeatherGroup.label)}</span><span>${escapeHtml(selectedWeather.summary || "星桥天气")}</span></div>`
              : ""
          }
          <p>${escapeHtml(selectedWeather?.note || selectedWeather?.effect || "这一天已经登录星居，但旧版本没有保存当日天气。")}</p>
          ${selectedWeatherRoute ? `<div class="stay-day-route"><b>路线记录</b><span>${escapeHtml(selectedWeatherRoute)}</span></div>` : ""}
        </div>
      `
      : `
        <span class="stay-day-rest-mark" aria-hidden="true"><i></i></span>
        <div class="stay-day-detail-copy">
          <span>${stayDateLabel(stayCalendarSelectedKey)}</span>
          <h2>这天没有点亮星居</h2>
          <p>没有登录就不会补写天气。空白也会原样留在停留册里。</p>
        </div>
      `;

  dialog.innerHTML = `
    <div class="stay-archive-shell" role="dialog" aria-modal="true" aria-labelledby="stayArchiveTitle">
      <header class="stay-archive-head">
        <button type="button" data-stay-archive-close aria-label="返回星居" title="返回星居">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div><span>EARTH STAY LOG</span><h1 id="stayArchiveTitle">地球停留册</h1></div>
        <strong>${records.length}日</strong>
      </header>
      <div class="stay-archive-scroll">
        <section class="stay-archive-summary" aria-label="登录记录概览">
          <div><span>点亮记录</span><strong>${records.length}日</strong></div>
          <div><span>连续相遇</span><strong>${loginDayStreak(records)}日</strong></div>
          <div><span>本月点亮</span><strong>${monthRecords.length}日</strong></div>
        </section>
        <section class="stay-calendar" aria-label="${year}年${month}月登录日历">
          <header>
            <div><span>登录日历</span><h2>${year}年 ${month}月</h2></div>
            <div class="stay-calendar-nav">
              <button type="button" data-stay-month-shift="-1" aria-label="上一个月" ${stayCalendarMonth <= earliestMonth ? "disabled" : ""}><span aria-hidden="true">‹</span></button>
              <button type="button" data-stay-month-shift="1" aria-label="下一个月" ${stayCalendarMonth >= currentMonth ? "disabled" : ""}><span aria-hidden="true">›</span></button>
            </div>
          </header>
          <div class="stay-calendar-week" aria-hidden="true"><span>日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span></div>
          <div class="stay-calendar-grid">${calendarCells.join("")}</div>
          <div class="stay-calendar-legend"><span><i></i>登录点亮</span><span><i></i>今日</span></div>
          <div class="stay-weather-legend" aria-label="天气分区颜色">
            ${weatherStationGroups.map((group) => `<span data-weather-tone="${group.id}"><i></i>${group.label}</span>`).join("")}
          </div>
        </section>
        <section class="stay-weather-records" aria-label="本月每日星桥天气记录">
          <header><span>本月气象轨迹</span><strong>${monthRecords.length ? "轻触日期查看" : "等待记录"}</strong></header>
          <div class="stay-weather-trail">${weatherTrail}</div>
        </section>
        <section class="stay-day-detail" aria-live="polite">${detailHtml}</section>
      </div>
    </div>
  `;
}

function openStayArchive(trigger = document.activeElement) {
  const dialog = document.getElementById("stayArchiveDialog");
  if (!dialog) return;
  recordLoginDay();
  stayArchiveTrigger = trigger instanceof HTMLElement ? trigger : null;
  stayCalendarMonth = currentCycleKey().slice(0, 7);
  stayCalendarSelectedKey = currentCycleKey();
  renderStayArchive();
  setSceneHudExpanded(false);
  dialog.classList.remove("hidden");
  dialog.setAttribute("aria-hidden", "false");
  document.body.classList.add("stay-archive-open");
  requestAnimationFrame(() => dialog.querySelector("[data-stay-archive-close]")?.focus());
}

function closeStayArchive(options = {}) {
  const dialog = document.getElementById("stayArchiveDialog");
  if (!dialog || dialog.classList.contains("hidden")) return;
  if (options.sound) playGameSfx("dialogClose");
  dialog.classList.add("hidden");
  dialog.setAttribute("aria-hidden", "true");
  dialog.innerHTML = "";
  document.body.classList.remove("stay-archive-open");
  const trigger = stayArchiveTrigger;
  stayArchiveTrigger = null;
  if (trigger?.isConnected) requestAnimationFrame(() => trigger.focus());
}

function changeStayCalendarMonth(amount = 0) {
  stayCalendarMonth = shiftMonthKey(stayCalendarMonth, Number(amount) || 0);
  const records = sanitizeLoginDays(save.loginDays, save.history).filter((item) => item.sessionKey.startsWith(`${stayCalendarMonth}-`));
  stayCalendarSelectedKey = records.at(-1)?.sessionKey || `${stayCalendarMonth}-01`;
  renderStayArchive();
}

function selectStayCalendarDay(dateKey = "") {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey) || dateKey > currentCycleKey()) return;
  stayCalendarSelectedKey = dateKey;
  renderStayArchive();
  requestAnimationFrame(() => document.querySelector(`[data-stay-day="${dateKey}"]`)?.focus({ preventScroll: true }));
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
  const recoveryCard = recoveryTodayCard();

  if (recoveryCard) return recoveryCard;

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
      hint: "ta的生命能量偏低。",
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
      hint: weather.effect || weather.scheduleNote || weather.note || "星桥天气有变化，只看一眼就回来。",
      wish: weather.wish || `想按${weather.label}安排一件轻日常`,
      reason: weather.reason || weather.scheduleNote || weather.effect || weather.note || "今天的星桥天气会影响路线，按适合的事来。",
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
      reason: "ta现在更需要放松。散步或安静坐一会儿都可以。",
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

function memoryMarkMeta(item = {}) {
  const text = `${item.title || ""} ${item.text || ""} ${item.place || ""}`;
  const matchers = [
    [/缓息走廊|缓息/u, { glyph: "息", tone: "breath", label: "缓息星螺" }],
    [/早餐|营养|补给|吃|能量/u, { glyph: "补", tone: "life", label: "补给记录" }],
    [/星眠|休息|晚安|低噪/u, { glyph: "眠", tone: "rest", label: "休息记录" }],
    [/花园|散步|叶影|心情/u, { glyph: "叶", tone: "mood", label: "心情记录" }],
    [/整理|星居|房间|中庭/u, { glyph: "居", tone: "home", label: "星居记录" }],
    [/知识|资料|学习|词汇/u, { glyph: "知", tone: "signal", label: "知识记录" }],
    [/观测|星桥|微光|信号/u, { glyph: "观", tone: "signal", label: "观测记录" }],
    [/地球|城市|窗口|街区/u, { glyph: "地", tone: "earth", label: "近地记录" }],
  ];
  return matchers.find(([pattern]) => pattern.test(text))?.[1] || { glyph: "记", tone: "daily", label: "生活记录" };
}

function setSceneHudExpanded(expanded) {
  const shell = document.querySelector(".scene-hud-shell");
  const toggle = shell?.querySelector("[data-scene-hud-toggle]");
  const panel = document.getElementById("sceneHudPanel");
  const scene = shell?.closest(".scene-band");
  if (!shell || !toggle || !panel || !scene) return;
  shell.classList.toggle("is-collapsed", !expanded);
  scene.classList.toggle("scene-hud-open", expanded);
  toggle.setAttribute("aria-expanded", String(expanded));
  toggle.setAttribute("aria-label", expanded ? "收起中庭状态" : "展开中庭状态");
  toggle.title = expanded ? "收起中庭状态" : "展开中庭状态";
  panel.setAttribute("aria-hidden", String(!expanded));
}

function renderSceneHud() {
  const scene = document.querySelector(".scene-band");
  if (!scene) return;
  Object.entries(save.status).forEach(([key, value]) => {
    scene.style.setProperty(`--scene-${key}`, `${clamp(value)}%`);
    scene.dataset[key] = value < 38 ? "low" : value < 68 ? "mid" : "high";
    const item = scene.querySelector(`.scene-hud-${key}`);
    if (item) item.setAttribute("aria-label", `${shortStatusLabel(key)}：${statusWord(key)}，${clamp(value)}点`);
  });
  setElementText("sceneEnergyWord", statusWord("energy"));
  setElementText("sceneMoodWord", statusWord("mood"));
  setElementText("sceneLifeWord", statusWord("life"));
  setElementText("sceneConnectionWord", statusWord("connection"));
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
  const repeatRecovery = canRepeatRecoveryAction(actionId);
  if (save.done?.[actionId] && !repeatRecovery) {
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
    refuse: { label: "先不接", tone: "hold", hint: reason || "尊重ta的节奏" },
  };
  if (repeatRecovery && ["accept", "lighter"].includes(result)) {
    return {
      label: "短线恢复",
      tone: "light",
      hint: recoveryHintForAction(actionId),
      reason: reason || recoveryHintForAction(actionId),
    };
  }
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
  if (!options.ignoreDailyLimit && isDailyFull() && !["rest", "memory", "tidy"].includes(actionId) && !isActiveRecoveryAction(actionId)) return "later";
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
  showToast(focused ? "已定位到本卡原因和下一步。" : "星卡轻轻亮起，先看ta的理由。");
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
      toast: "星卡已亮起，先看ta的理由。",
    };
  }
  if (readiness.tone === "light") {
    return {
      speech: `${action.label}可做短线。去星卡确认后再开始。`,
      toast: "星卡建议走短路线。",
    };
  }
  return {
    speech: `${action.label}星卡已亮起。先到星卡页确认，再让筱七接住这段安排。`,
    toast: "星卡亮起，去星卡页查看。",
  };
}

function touchScenePulse() {
  const place = getPlace();
  const rhythm = rhythmInfo();
  const weather = getWeather();
  const lines = [
    `${place.name}的微光回应了一下。筱七还在这里，不需要马上做决定。`,
    `星桥天气是${weather.label}。ta看了一眼中庭光线，确认今天可以慢慢来。`,
    `${rhythm.title}节奏保持着。筱七把提示音调轻，只留下一点陪伴感。`,
    `${placeCopy(place.id, "desc")} ta听见了这次轻触。`,
  ];
  const scene = document.querySelector("[data-scene-touch]");
  scene?.classList.add("scene-touched");
  setTimeout(() => scene?.classList.remove("scene-touched"), 700);
  setSpeech(pickVariant(lines, lines[0]));
  showToast("中庭脉冲轻轻亮了一下。", { sound: "softPrompt" });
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
  const repeatRecovery = canRepeatRecoveryAction(actionId);

  if (save.done?.[actionId] && !repeatRecovery) {
    if (mapReturnActionId === actionId) mapReturnActionId = "";
    const line = `${action.label}今天已完成，不需要重复。${alternativeCopy(actionId)}`;
    setSpeech(line);
    addFeed(line);
    showToast("这张星卡今天已完成。");
    persistAndRender();
    return;
  }

  const result = evaluateAction(action, actionId);
  const actionResult = repeatRecovery && result === "accept" ? "lighter" : result;
  const reason = actionLimitReason(action, actionId);
  if (result === "move") {
    selectedMapPlaceId = action.place;
    mapReturnActionId = actionId;
    const line = `${action.label}要在${getPlace(action.place).name}进行。筱七当前仍在${getPlace().name}，先到地图点亮路线。`;
    setSpeech(line);
    addFeed(line);
    addHidden({ autonomy: 2 });
    showToast("路线已亮起，先让ta走到合适地点。");
    persist();
    switchTab("map");
    return;
  }
  const baseLine = actionLineCopy(actionId, actionResult);
  const reasonCopy = reason ? `原因：${reason}。` : "";
  const line = actionResult === "later" || actionResult === "refuse" ? `${baseLine}${reasonCopy}${alternativeCopy(actionId)}` : baseLine;
  setSpeech(line);
  addFeed(line);

  recordNegotiation(actionId, actionResult, reason);

  if (actionResult === "accept" || actionResult === "lighter") {
    const scale = (actionResult === "lighter" ? (repeatRecovery ? 0.42 : 0.55) : 1) * formSupportForAction(action);
    notePlaceVisit(save.location);
    const voiceChanged = recordPlaceEcho(action.place || save.location, { familiar: action.place === save.location });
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
        actionResult === "lighter"
          ? `筱七把这件事改成短路线。${entry.text}${weatherNote ? ` ${weatherNote}` : ""}${formNote}`
          : `${entry.text}${weatherNote ? ` ${weatherNote}` : ""}${formNote}`,
        repeatRecovery ? `${entry.title}（恢复短线）` : actionResult === "lighter" ? `${entry.title}（短路线）` : entry.title,
      );
      if (currentTab === "memory") logPanelMode = "today";
    }
    if (!repeatRecovery) save.done[actionId] = true;
    const successToast = repeatRecovery
      ? "筱七短短恢复了一下。"
      : voiceChanged
        ? "有一粒小光落进星螺。"
        : actionResult === "accept"
          ? "筱七接住了这段安排，日志添了一笔。"
          : "筱七把安排改成短路线。";
    showToast(successToast, voiceChanged ? { sound: "phraseCollect" } : {});
  } else {
    addHidden({ autonomy: 1, pressure: actionResult === "refuse" ? -2 : 0 });
    showToast(actionResult === "later" ? "ta把节奏放轻了一点。" : "ta今天不想接这张星卡。");
  }

  if (mapReturnActionId === actionId) mapReturnActionId = "";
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
  const mapState = placeMapState(place.id);
  if (place.id === save.location) return { label: "当前位置", state: "current", care, mapState };
  if (weatherTone === "block") return { label: "信号校准中", state: "later", care, mapState };
  if (isNight() && ["knowledge", "city", "observatory"].includes(place.id)) return { label: "信号校准中", state: "later", care, mapState };
  if (care.hardRecovery && ["knowledge", "city", "observatory"].includes(place.id)) return { label: "信号校准中", state: "later", care, mapState };
  if (care.blocksOutdoor) return { label: "信号偏轻", state: "light", care, mapState };
  if (weatherTone === "slow") return { label: "信号偏轻", state: "light", care, mapState };
  return { label: mapState.label, state: "ok", care, mapState };
}
function travelTo(placeId) {
  pendingMapTravelPlaceId = null;
  const place = getPlace(placeId);
  const readiness = placeReadiness(place);
  if (readiness.state === "current") {
    setSpeech("我就在这里。你可以先看我的状态，再决定今天从哪里开始。");
    showToast("ta就在这片星居区域里。");
    render();
    return;
  }

  if (readiness.state === "later") {
    const line = mapBlockedTravelLine(place);
    setSpeech(line);
    addFeed(line);
    addHidden({ autonomy: 2 });
    showToast("这条信号还在校准，先看看别处。");
    persistAndRender();
    return;
  }

  save.location = place.id;
  selectedMapPlaceId = place.id;
  if (mapReturnActionId && !mapReturnActionMatchesPlace(place.id)) mapReturnActionId = "";
  syncFormToPlace(place.id);
  notePlaceVisit(place.id);
  addStatus({
    energy: readiness.state === "light" ? -1 : -2,
    mood: place.id === "garden" ? 3 : 0,
    connection: ["city", "observatory"].includes(place.id) ? -1 : 0,
  });
  const returnAction = actions[mapReturnActionId];
  const nextStep = returnAction ? ` 下一步回到星卡「${returnAction.label}」，再决定完整做还是走短路线。` : "";
  const line = `${mapTravelLine(place, readiness)}${nextStep}`;
  setSpeech(line);
  addFeed(line);
  if (returnAction) showToast("已到达目标地点，可以回星卡继续。");
  persistAndRender();
}

function selectMapPlace(placeId) {
  const place = getPlace(placeId);
  selectedMapPlaceId = place.id;
  renderMap();
}

function viewPlaceEcho(placeId) {
  const place = getPlace(placeId);
  selectedMapPlaceId = place.id;
  renderMap();
  const echo = placeEcho(place.id);
  const phrase = echo?.phrase ? `“${echo.phrase}”` : "这里还只有一圈很浅的地点光。";
  setSpeech(`${place.name}旁边的星螺亮了一下。${phrase}`);
  showToast(echo?.phrase ? "已定位到这粒小光。" : "已定位到地点光。");
  requestAnimationFrame(() => {
    const target = document.querySelector(".map-current-card");
    if (!target) return;
    const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.classList.add("map-echo-focus");
    target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
    target.focus({ preventScroll: true });
    setTimeout(() => target.classList.remove("map-echo-focus"), prefersReducedMotion ? 900 : 1800);
  });
}

function guideFromCurrentMapPlace(placeId = save.location) {
  const place = getPlace(placeId);
  const todayCard = getTodayCard();
  const todayAction = actions[todayCard.action];
  const intentPlace = getPlace(todayAction?.place || save.location);
  const returnAction = mapReturnActionMatchesPlace(place.id) ? actions[mapReturnActionId] : null;

  if (place.id !== save.location) {
    selectedMapPlaceId = place.id;
    renderMap();
    showToast(`已选中${place.name}。`);
    return;
  }

  if (returnAction) {
    setSpeech(`筱七已经到${place.name}。下一步回到星卡「${returnAction.label}」，再决定完整做还是走短路线。`);
    showToast("已带你回到对应星卡。");
    focusScheduleAction(mapReturnActionId);
    return;
  }

  if (todayAction && intentPlace.id === place.id) {
    setSpeech(`筱七已经在${place.name}，这段路线不用再点亮。下一步去星卡看「${todayAction.label}」，再决定完整做还是走短路线。`);
    showToast("已带你到今日星卡。");
    focusScheduleAction(todayCard.action);
    return;
  }

  selectedMapPlaceId = intentPlace.id;
  renderMap();
  setSpeech(`筱七已经在${place.name}，这里不用再点亮。今日信号增强在${intentPlace.name}，先看看那条路线，再决定要不要过去。`);
  showToast(`已选中${intentPlace.name}。`);
  requestAnimationFrame(() => {
    const target = document.querySelector(".map-current-card");
    if (!target) return;
    target.classList.add("map-echo-focus");
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => target.classList.remove("map-echo-focus"), 1400);
  });
}

function openMapTravelDialog(placeId) {
  const place = getPlace(placeId);
  if (place.id === save.location) {
    guideFromCurrentMapPlace(place.id);
    return;
  }
  pendingMapTravelPlaceId = place.id;
  renderMapTravelDialog();
}

function closeMapTravelDialog(options = {}) {
  if (options.sound) playGameSfx("dialogClose");
  pendingMapTravelPlaceId = null;
  document.body.classList.remove("dialog-open");
  renderMapTravelDialog();
}

function confirmMapTravel() {
  const placeId = pendingMapTravelPlaceId;
  pendingMapTravelPlaceId = null;
  document.body.classList.remove("dialog-open");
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
function closeNightDialog(options = {}) {
  const dialog = document.getElementById("nightDialog");
  if (!dialog) return;
  if (options.sound) playGameSfx("dialogClose");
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
    pickVariant(nightLogVariants.texts, "筱七做完了晚安回顾。ta先回星眠舱休息，新的地球停留天数会在凌晨3点更新。"),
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
  if (!el) return;
  const line = el.querySelector("[data-speech-line]");
  if (line) line.textContent = text;
  else el.textContent = text;
}

function showToast(text, options = {}) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");
  const sound = Object.prototype.hasOwnProperty.call(options, "sound") ? options.sound : "softPrompt";
  if (sound) playToastSfx(sound);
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
  if (currentTab === "home") {
    renderHeader();
    renderStatus();
    renderHomeActions();
    renderFeed();
  } else if (currentTab === "map") {
    renderMap();
  } else if (currentTab === "schedule") {
    renderTodayCard();
  } else if (currentTab === "memory") {
    renderMemory();
    renderHistory();
  } else if (currentTab === "wardrobe") {
    renderForms();
  }
  syncBgm();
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
  document.getElementById("dailyProgressText").textContent = `${earthDays}日`;
  const dailyProgressBadge = document.querySelector(".checkin-day-badge");
  if (dailyProgressBadge) {
    dailyProgressBadge.setAttribute("aria-label", `地球停留第${earthDays}日，查看登录日历和每日星桥天气`);
    dailyProgressBadge.title = "查看地球停留册";
  }
  renderSceneHud();
  renderHomeSummary(todayCard, rhythm);
  renderVoiceBoxTrigger();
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
    const hint = trimSentenceEnd(readiness.hint);
    button.setAttribute(
      "aria-label",
      `${actions[actionId].label}，${hint}。点击后跳到星卡里对应的位置，星居首页不会直接执行`,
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
  if (!map) return;
  ensureMapMemory();
  if (!places.some((place) => place.id === selectedMapPlaceId)) selectedMapPlaceId = save.location;
  const nodeById = Object.fromEntries(starMapNodes.map((node) => [node.id, node]));
  const currentPlace = getPlace();
  const selectedPlace = getPlace(selectedMapPlaceId);
  const selectedIsCurrent = selectedPlace.id === save.location;
  const weather = getWeather();
  const todayCard = getTodayCard();
  const todayAction = actions[todayCard.action];
  const intentPlace = getPlace(todayAction?.place || save.location);
  const intentActionLabel = todayAction?.label || todayCard.focus || intentPlace.name;
  const sidePath = dailySidePath();
  const completedSidePath = completedDailySidePath();
  const routes = starMapRoutes
    .map(([fromId, toId]) => {
      const from = nodeById[fromId];
      const to = nodeById[toId];
      const active = fromId === save.location || toId === save.location;
      return `<line class="${active ? "active" : ""}" data-route="${fromId}-${toId}" x1="${from.x}" y1="${from.y}" x2="${to.x}" y2="${to.y}" />`;
    })
    .join("");
  const sidePathRoutes = sidePath
    ? sidePath.anchorIds
        .map((anchorId) => {
          const anchor = nodeById[anchorId];
          if (!anchor) return "";
          return `<line class="side-path" data-side-path-tone="${sidePath.tone || "default"}" data-route="${anchorId}-${sidePath.id}" x1="${anchor.x}" y1="${anchor.y}" x2="${sidePath.x}" y2="${sidePath.y}" />`;
        })
        .join("")
    : "";
  const sidePathNode = sidePath
    ? `
      <button
        class="star-side-path"
        style="--x:${sidePath.x}; --y:${sidePath.y}"
        type="button"
        data-side-path="${sidePath.id}"
        data-side-path-tone="${sidePath.tone || "default"}"
        aria-label="触发今日侧径：${sidePath.name}"
      >
          <span>侧径</span>
          <strong>${sidePath.label}</strong>
      </button>
    `
    : "";
  const mapNodes = starMapNodes
    .map((node) => {
      const place = getPlace(node.id);
      const current = node.id === save.location;
      const selected = node.id === selectedPlace.id;
      const readiness = placeReadiness(place);
      const mapState = placeMapState(place.id);
      const echoStage = placeEchoStage(place.id);
      const stateClass = [
        current ? "current" : readiness.state,
        selected ? "selected" : "",
        mapState.className,
        echoStage.key !== "none" ? "has-echo" : "",
      ]
        .filter(Boolean)
        .join(" ");
      const statusDetail = current
        ? `${mapState.label}，当前位置`
        : place.id === intentPlace.id
          ? `${mapState.label}，今日建议`
          : `${mapState.label}，${mapState.note}`;
      const statusText = selected && !current ? "已选中" : mapState.label;
      return `
        <button
          class="star-node ${stateClass}"
          style="--x:${node.x}; --y:${node.y}"
          type="button"
          data-layer="${node.layerKey}"
          data-state="${stateClass}"
          data-map-select="${node.id}"
          aria-pressed="${selected}"
          aria-label="查看${place.name}，${statusDetail}"
        >
          ${echoStage.key !== "none" ? `<span class="node-echo-dot ${echoStage.key}" aria-hidden="true"></span>` : ""}
          <span class="node-place-mark" aria-hidden="true"><i></i></span>
          <span class="node-code">${node.code}</span>
          <strong>${place.name}</strong>
          <small class="node-status">${statusText}</small>
        </button>
      `;
    })
    .join("");
  const candidateCard = (place) => {
      const readiness = placeReadiness(place);
      const mapState = placeMapState(place.id);
      const selected = place.id === selectedPlace.id;
      const tags = place.tags.map((tag, index) => `<span class="tag ${index === 1 ? "soft" : ""}">${tag}</span>`).join("");
      const isIntent = place.id === intentPlace.id;
      const routeText = mapRouteButtonText(readiness);
      const placeDesc = placeCopy(place.id, "desc");
      return `
        <article class="map-node ${selected ? "selected" : ""} ${mapState.key} ${isIntent ? "intent" : ""}">
          <div>
            <h2>${place.name}</h2>
            <p>${placeDesc}</p>
            <div class="meta">
              <span class="tag map-state-tag ${mapState.key}">${mapState.label}</span>
              <span class="tag">${mapState.note}</span>
              ${echoTagHtml(place.id)}
              ${tags}
            </div>
            ${echoDetailHtml(place.id)}
          </div>
          <button type="button" data-travel="${place.id}" aria-label="${routeText}${place.name}路线">${routeText}</button>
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
        .sort((a, b) => placeMapState(a.id).order - placeMapState(b.id).order)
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
  const selectedReadiness = placeReadiness(selectedPlace);
  const selectedMapState = placeMapState(selectedPlace.id);
  const selectedRouteText = mapRouteButtonText(selectedReadiness);
  const selectedDesc = placeCopy(selectedPlace.id, "desc");
  const selectedIsIntent = selectedPlace.id === intentPlace.id;
  const selectedReturnAction = selectedIsCurrent && mapReturnActionMatchesPlace(selectedPlace.id) ? actions[mapReturnActionId] : null;
  const selectedStatusLine = selectedIsCurrent
    ? selectedReturnAction
      ? `${selectedMapState.label} · 路线已抵达。下一步回到「${selectedReturnAction.label}」星卡。`
      : selectedIsIntent
        ? `${selectedMapState.label} · 无需再点亮路线。下一步看今日星卡。`
        : `${selectedMapState.label} · 无需再点亮路线。下一步看${intentPlace.name}的信号。`
    : `${selectedMapState.label} · 筱七当前仍在${currentPlace.name}，信号尚未接入。`;
  const currentGuideLabel = selectedReturnAction ? "回星卡" : selectedIsIntent ? "看星卡" : "看今日路线";
  const selectedActionHtml = selectedIsCurrent
    ? `<button class="map-current-guide" type="button" data-map-current-guide="${selectedPlace.id}" aria-label="${currentGuideLabel}：${selectedPlace.name}">${currentGuideLabel}</button>`
    : `<button type="button" data-travel="${selectedPlace.id}" aria-label="${selectedRouteText}${selectedPlace.name}路线">${selectedRouteText}</button>`;
  const sidePathPanel = sidePath
    ? `
      <section class="map-side-path" data-side-path-tone="${sidePath.tone || "default"}" aria-label="今日侧径">
        <div>
          <span>今日侧径</span>
          <h2>${sidePath.name}</h2>
          <p>${sidePathCopy(sidePath, "text")}</p>
          <strong>“${sidePathCopy(sidePath, "quote")}”</strong>
        </div>
        <button type="button" data-side-path="${sidePath.id}">轻触星螺</button>
      </section>
    `
    : completedSidePath
      ? `
      <section class="map-side-path completed" data-side-path-tone="${completedSidePath.tone || "default"}" aria-label="今日侧径已进星螺">
        <div>
          <span>今日侧径</span>
          <h2>${completedSidePath.name}已进星螺</h2>
          <p>这条侧径今天已经被筱七轻轻收好，不会再次出现。去${getPlace(completedSidePath.placeId).name}旁边，可以看到星螺里的小光。</p>
          <strong>“${escapeHtml(placeEcho(completedSidePath.placeId)?.phrase || sidePathCopy(completedSidePath, "quote"))}”</strong>
        </div>
        <button type="button" data-voice-box-open data-voice-focus="${completedSidePath.placeId}">去星螺</button>
      </section>
    `
      : `
      <section class="map-side-path muted" aria-label="今日侧径">
        <div>
          <span>今日侧径</span>
          <h2>今天没有临时侧径</h2>
          <p>地图保持常规路线。先看信号增强的地点就好，不需要为了隐藏地点反复试探。</p>
        </div>
      </section>
    `;
  map.innerHTML = `
    <section class="map-intent-card" aria-label="今日地图建议">
      <div>
        <span>今日建议</span>
        <h2>${intentActionLabel}</h2>
        <p>${todayCard.wish} ${todayCard.reason}</p>
      </div>
      <strong>${intentPlace.name}</strong>
    </section>
    <section class="star-map-panel" aria-label="星居地图可视化">
      <div class="star-map-head">
        <div>
          <span>当前位置</span>
          <h2>${currentPlace.name}</h2>
        </div>
        <strong>星桥天气：${weather.label}</strong>
      </div>
      <p class="star-map-weather">${weatherDetail(weather)} ${weather.mapNote || ""}</p>
      ${mapStatusSummaryHtml(intentPlace.id)}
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
          ${sidePathRoutes}
        </svg>
        <div class="map-axis axis-x" aria-hidden="true"></div>
        <div class="map-axis axis-y" aria-hidden="true"></div>
        ${mapNodes}
        ${sidePathNode}
      </div>
    </section>
    <section class="map-current-card map-drawer ${selectedIsCurrent ? "" : "selected"}" aria-label="地图选中说明" tabindex="-1">
      <i class="map-current-indicator" aria-hidden="true"></i>
      <div>
        <h2>${selectedPlace.name}</h2>
        <p>${selectedDesc}</p>
        <small>${selectedStatusLine}</small>
        ${echoDetailHtml(selectedPlace.id)}
      </div>
      <div class="map-current-action">
        ${selectedActionHtml}
      </div>
    </section>
    ${sidePathPanel}
    <section class="map-travel-dialog hidden" id="mapTravelDialog" aria-live="polite"></section>
    <section class="map-list" aria-label="星居地点列表">
      <div class="panel-title map-list-title">
        <h2>地点信号带</h2>
        <span>沿星居层级慢慢查看</span>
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
    document.body.classList.remove("dialog-open");
    return;
  }

  const place = getPlace(pendingMapTravelPlaceId);
  const readiness = placeReadiness(place);
  const blocked = readiness.state === "later";
  const negotiated = readiness.state === "light";
  const alternativeId = lightAlternativeActionId();
  const mapState = placeMapState(place.id);
  const dialogCopy = routeDialogCopy(place, readiness, alternativeId);
  dialog.classList.remove("hidden");
  document.body.classList.add("dialog-open");
  dialog.innerHTML = `
    <div class="map-dialog-card ${blocked ? "blocked" : negotiated ? "light" : "ready"}" role="dialog" aria-modal="true" aria-labelledby="mapDialogTitle" aria-describedby="mapDialogCopy">
      <div class="map-dialog-head">
        <span class="map-dialog-mark" aria-hidden="true">${mapDialogSignalMark(readiness, mapState)}</span>
        <div>
          <span>${mapDialogSignalTitle(readiness, mapState)}</span>
          <h2 id="mapDialogTitle">${place.name}</h2>
        </div>
      </div>
      <p class="map-dialog-copy" id="mapDialogCopy">${dialogCopy}</p>
      <div class="map-dialog-route" aria-label="路线状态">
        <article>
          <span>信号状态</span>
          <strong>${mapState.label}</strong>
        </article>
        <article>
          <span>当前位置</span>
          <strong>${getPlace(save.location).name}</strong>
        </article>
        <article>
          <span>行动提示</span>
          <strong>${mapState.note}</strong>
        </article>
      </div>
      <div class="map-dialog-place">
        <span>地点说明</span>
        <h3>${place.name}</h3>
        <p>${placeCopy(place.id, "desc")}</p>
      </div>
      <div class="map-dialog-actions">
        <button class="ghost" type="button" data-map-dialog-close>先看看</button>
        ${
          blocked
            ? alternativeId
              ? `<button type="button" data-map-alternative="${alternativeId}">查看${actions[alternativeId].label}</button>`
              : ""
            : `<button type="button" data-map-dialog-confirm>${negotiated ? "短停过去" : "点亮路线"}</button>`
        }
      </div>
    </div>
  `;
  requestAnimationFrame(() => dialog.querySelector("[data-map-dialog-close]")?.focus());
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
  const mainMeta = actionScheduleMeta[card.action] || { symbol: "星" };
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
    <section class="schedule-deck" aria-label="今日星签卡组">
      <section class="schedule-hero ${done ? "done" : ""}" aria-label="今日主星卡" data-schedule-hero-target="${card.action}">
        <span class="schedule-card-mark" aria-hidden="true">${mainMeta.symbol || "星"}</span>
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
        </div>
        <p class="schedule-rhythm-note">${rhythm.guide} ${weather.scheduleNote || weatherPlaySummary(weather)}</p>
        <button class="schedule-primary-btn ${mainButton.state}" type="button" data-action="${card.action}" data-action-state="${mainButton.state}" aria-label="${mainButton.aria}" ${mainButton.disabled ? "disabled" : ""}>
          ${mainButton.text}
        </button>
      </section>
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
  renderVoiceMemoryAnchor();

  const list = document.getElementById("memoryList");
  list.classList.toggle("hidden", logPanelMode !== "today");
  if (logPanelMode !== "today") return;

  list.innerHTML = logs.length
    ? logs
        .map((item) => {
          const mark = memoryMarkMeta(item);
          return `
            <article class="memory-card ${mark.tone}">
              <span class="memory-dot" aria-hidden="true"></span>
              <span class="memory-seal ${mark.tone}" title="${mark.label}" aria-label="${mark.label}">${mark.glyph}</span>
              <h2>${escapeHtml(item.title)}</h2>
              <p>${escapeHtml(item.text)}</p>
              <time>${escapeHtml(item.time)} · ${escapeHtml(item.place)} · ${escapeHtml(item.phase || timeLabel())}</time>
            </article>
          `;
        })
        .join("")
    : `
      <article class="memory-card memory-empty">
        <span class="memory-dot" aria-hidden="true"></span>
        <span class="memory-seal daily" aria-label="生活记录">记</span>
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
      const buttonText = active ? "当前" : fit.ok ? "建议" : "稍后";
      const buttonAria = active
        ? `${form.name}是当前形态`
        : fit.ok
          ? `建议切换为${form.name}。${fit.note}`
          : `${form.name}暂时不适合。${fit.note}`;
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
          <button type="button" data-form="${form.id}" aria-label="${buttonAria}" ${active ? "disabled" : ""}>${buttonText}</button>
        </article>
      `;
    })
    .join("");
}

function switchTab(tabId) {
  if (!document.querySelector(`.screen[data-screen="${tabId}"]`)) return;
  const previousTab = currentTab;
  currentTab = tabId;
  if (tabId !== "map") closeMapTravelDialog();
  if (tabId === "memory" && previousTab !== "memory") logPanelMode = "today";
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.toggle("active", screen.dataset.screen === tabId);
  });
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === tabId);
  });
  render();
  if (previousTab !== tabId) {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }
}

function bindEvents() {
  document.addEventListener("click", (event) => {
    unlockBgm();
    playClickSfxFromEvent(event);
    if (applyDailyResetIfNeeded()) render();

    const stayArchiveOpen = event.target.closest("[data-stay-archive-open]");
    if (stayArchiveOpen) {
      openStayArchive(stayArchiveOpen);
      return;
    }

    const stayArchiveClose = event.target.closest("[data-stay-archive-close]");
    if (stayArchiveClose) {
      closeStayArchive({ sound: true });
      return;
    }

    const stayMonthShift = event.target.closest("[data-stay-month-shift]");
    if (stayMonthShift) {
      changeStayCalendarMonth(stayMonthShift.dataset.stayMonthShift);
      return;
    }

    const stayDay = event.target.closest("[data-stay-day]");
    if (stayDay) {
      selectStayCalendarDay(stayDay.dataset.stayDay);
      return;
    }

    const stayBackdrop = event.target.closest("#stayArchiveDialog");
    if (stayBackdrop && event.target === stayBackdrop) {
      closeStayArchive({ sound: true });
      return;
    }

    const weatherStationOpen = event.target.closest("[data-weather-station-open]");
    if (weatherStationOpen) {
      openWeatherStation(weatherStationOpen);
      return;
    }

    const weatherStationClose = event.target.closest("[data-weather-station-close]");
    if (weatherStationClose) {
      closeWeatherStation({ sound: true });
      return;
    }

    const weatherGroupJump = event.target.closest("[data-weather-group-jump]");
    if (weatherGroupJump) {
      jumpToWeatherGroup(weatherGroupJump.dataset.weatherGroupJump);
      return;
    }

    const voiceBoxOpen = event.target.closest("[data-voice-box-open]");
    if (voiceBoxOpen) {
      openVoiceBox(voiceBoxOpen, { focusPlaceId: voiceBoxOpen.dataset.voiceFocus || "" });
      return;
    }

    const voiceBoxClose = event.target.closest("[data-voice-box-close]");
    if (voiceBoxClose) {
      closeVoiceBox({ sound: true });
      return;
    }

    const voicePlace = event.target.closest("[data-voice-place]");
    if (voicePlace) {
      goToVoicePlace(voicePlace.dataset.voicePlace);
      return;
    }

    const voiceBackdrop = event.target.closest("#voiceBoxDialog");
    if (voiceBackdrop && event.target === voiceBackdrop) {
      closeVoiceBox({ sound: true });
      return;
    }
    const wishFlip = event.target.closest("[data-wish-flip]");

    if (wishFlip) {
      toggleWishCard(wishFlip);
      return;
    }

    const tab = event.target.closest("[data-tab]");
    if (tab) {
      switchTab(tab.dataset.tab);
      return;
    }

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

    const viewEcho = event.target.closest("[data-view-echo]");
    if (viewEcho) {
      applyDailyResetIfNeeded();
      viewPlaceEcho(viewEcho.dataset.viewEcho);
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
      closeMapTravelDialog({ sound: true });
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

    const mapBackdrop = event.target.closest("#mapTravelDialog");
    if (mapBackdrop && event.target === mapBackdrop) {
      closeMapTravelDialog({ sound: true });
      return;
    }

    const mapSidePath = event.target.closest("[data-side-path]");
    if (mapSidePath) {
      applyDailyResetIfNeeded();
      triggerMapSidePath(mapSidePath.dataset.sidePath);
      return;
    }

    const nightBackdrop = event.target.closest("#nightDialog");
    if (nightBackdrop && event.target === nightBackdrop) {
      closeNightDialog({ sound: true });
      return;
    }

    const nightClose = event.target.closest("[data-night-close]");
    if (nightClose) {
      closeNightDialog({ sound: true });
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

    const sceneHudToggle = event.target.closest("[data-scene-hud-toggle]");
    if (sceneHudToggle) {
      setSceneHudExpanded(sceneHudToggle.getAttribute("aria-expanded") !== "true");
      return;
    }

    if (event.target.closest("[data-scene-hud-panel]")) return;

    const sceneTouch = event.target.closest("[data-scene-touch]");
    if (sceneTouch) {
      applyDailyResetIfNeeded();
      touchScenePulse();
      return;
    }

    const mapCurrentGuide = event.target.closest("[data-map-current-guide]");
    if (mapCurrentGuide) {
      applyDailyResetIfNeeded();
      guideFromCurrentMapPlace(mapCurrentGuide.dataset.mapCurrentGuide);
      return;
    }

    const travel = event.target.closest("[data-travel]");
    if (travel) {
      applyDailyResetIfNeeded();
      if (mapReturnActionId && actions[mapReturnActionId]?.place !== travel.dataset.travel) mapReturnActionId = "";
      selectedMapPlaceId = travel.dataset.travel;
      openMapTravelDialog(travel.dataset.travel);
      renderMap();
      return;
    }

    const form = event.target.closest("[data-form]");
    if (form) {
      applyDailyResetIfNeeded();
      proposeForm(form.dataset.form);
    }
  });

  document.addEventListener("keydown", (event) => {
    const stayDialog = document.getElementById("stayArchiveDialog");
    const stayDialogOpen = stayDialog && !stayDialog.classList.contains("hidden");
    const weatherDialog = document.getElementById("weatherStationDialog");
    const weatherDialogOpen = weatherDialog && !weatherDialog.classList.contains("hidden");
    const voiceDialog = document.getElementById("voiceBoxDialog");
    const voiceDialogOpen = voiceDialog && !voiceDialog.classList.contains("hidden");
    const wishFlip = event.target?.closest?.("[data-wish-flip]");
    if ((event.key === "Enter" || event.key === " ") && wishFlip) {
      event.preventDefault();
      unlockBgm();
      playGameSfx("uiTap");
      toggleWishCard(wishFlip);
      return;
    }
    const activeModal = stayDialogOpen ? stayDialog : weatherDialogOpen ? weatherDialog : voiceDialogOpen ? voiceDialog : null;
    if (event.key === "Tab" && activeModal) {
      const focusable = [...activeModal.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])")].filter(
        (element) => !element.disabled && element.getClientRects().length,
      );
      if (!focusable.length) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
      return;
    }
    if (event.key !== "Escape") return;
    if (stayDialogOpen) {
      closeStayArchive({ sound: true });
      return;
    }
    if (weatherDialogOpen) {
      closeWeatherStation({ sound: true });
      return;
    }
    if (voiceDialogOpen) {
      closeVoiceBox({ sound: true });
      return;
    }
    if (!document.getElementById("mapTravelDialog")?.classList.contains("hidden")) {
      closeMapTravelDialog({ sound: true });
      return;
    }
    if (!document.getElementById("nightDialog")?.classList.contains("hidden")) {
      closeNightDialog({ sound: true });
      return;
    }
    const sceneHudToggle = document.querySelector("[data-scene-hud-toggle][aria-expanded='true']");
    if (sceneHudToggle) setSceneHudExpanded(false);
  });

  document.getElementById("resetBtn").addEventListener("click", () => {
    if (!confirm("让星居从第一天重新亮起？")) return;
    save = defaultSave();
    logPanelMode = "today";
    selectedMapPlaceId = save.location;
    pendingMapTravelPlaceId = null;
    mapReturnActionId = "";
    recordLoginDay({ persist: false });
    persistAndRender();
    setSpeech("星居重新亮起。筱七还在，这一次从第一天慢慢接上。");
    showToast("星居记录已重新点亮。");
  });

}

applyDailyResetIfNeeded();
applyOfflineLife();
recordLoginDay();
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
  syncBgm();
}, 60000);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register(`sw.js?v=${BUILD_VERSION}`, { updateViaCache: "none" })
      .then((registration) => registration.update())
      .catch(() => {});
  });
}
