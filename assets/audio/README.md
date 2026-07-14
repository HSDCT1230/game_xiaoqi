# 筱七音频配置库

本目录用于离线试听、来源审计和游戏运行音频。当前真实接入游戏的是 7 类 BGM 和 5 类 SFX；`audio-preview.html` 只展示这些已经接入 `app.js` / `sw.js` 的音频，并按运行音量初始化播放器。

## 目录

- `bgm/relaxed-places/`：星图中庭、营养舱、情绪花园的轻松 BGM。
- `bgm/home-night/`：星眠舱、晚安、低噪休息 BGM。
- `bgm/map-space/`：观测台、星桥外环、短观测 BGM。
- `bgm/hidden-route/`：地球窗口、远处城市、空灵环境 BGM。
- `bgm/earth-window/`：星桥气象台临时覆盖 BGM。
- `bgm/home-daily/`：历史候选目录，当前不参与运行和预缓存。
- `sfx/ui-interface/`：按钮、选择、关闭、确认等 UI 反馈。
- `sfx/map-sci-fi/`：地图路线、舱门、引擎、力场、空间反馈候选。
- `sfx/digital-feedback/`：轻型电子提示、点亮、收束、跳转反馈候选。
- `sfx/route-jingles/`：短促完成音、收藏音、阶段提示音候选。
- `sfx/open-game-art-ui/`：当前星螺收藏音效所在的 UI 音效包。
- `sfx/open-game-art-sci-fi/`：更抽象的科幻短音效候选。
- `audio-preview.html`：本地离线试听页。

## 当前真实接入

| 场景 | 文件 | 运行音量 | 说明 |
| --- | --- | ---: | --- |
| 星图中庭 / 稳居钢琴 | `bgm/relaxed-places/elevate-soft-piano.ogg` | 0.20 | 默认首页、星卡、日志、形态与没有专属曲目的日常位置。 |
| 星桥气象台 / 空城低频 | `bgm/earth-window/emptycity.ogg` | 0.95，4.2s 起播 | 打开天气界面时临时播放，关闭后回到筱七当前位置 BGM；音量已大幅提高。 |
| 星眠晚间 | `bgm/home-night/heavenly-loop.ogg` | 0.18 | 筱七位于星眠舱时播放。 |
| 营养舱 | `bgm/relaxed-places/elevate-soft-piano.ogg` | 0.15 | 筱七位于营养舱时播放，同曲保持更低音量。 |
| 情绪花园 / 叶间竖琴 | `bgm/relaxed-places/a-new-town.mp3` | 0.14 | 筱七位于情绪花园时播放。 |
| 观测台远鸣 | `bgm/map-space/out-there.ogg` | 0.17 | 筱七位于观测台时播放，地图查看本身不切歌。 |
| 地球窗口 | `bgm/hidden-route/cathedral-forest-ambient-loop.ogg` | 0.15 | 筱七位于远处城市 / 地球窗口时播放。 |
| 轻触按钮 / 玻璃轻点 | `sfx/ui-interface/Audio/glass_002.ogg` | 0.19 | 普通按钮、tab、地图选择、日志切换。 |
| 关闭弹窗 / 轻收起 | `sfx/ui-interface/Audio/minimize_009.ogg` | 0.15 | 路线弹窗、天气弹窗、晚安弹窗关闭。 |
| 柔和提示 | `sfx/ui-interface/Audio/drop_001.ogg` | 0.13 | Toast 温和提示。 |
| 星螺收藏 | `sfx/open-game-art-ui/ui_ogg/chimes.ogg` | 0.16 | 今日侧径或地点片刻落进星螺，收好小句子、贴纸和光点。 |
| 路线打开 | `sfx/ui-interface/Audio/confirmation_004.ogg` | 0.17 | 地图路线按钮与路线确认弹窗。 |

## BGM 规则

默认情况下，BGM 只按筱七当前所在位置切换。切到地图页、日志页或星卡页不会单独改变 BGM。

星桥气象台是例外：它是一个临时覆盖层。打开天气界面时播放 `emptycity.ogg`，从 4.2s 的有效段起播并使用更高独立音量；关闭、Esc 关闭或弹窗结束后，立刻恢复当前位置对应 BGM。

浏览器会限制自动播放，游戏会在首次用户点击后解锁 BGM；SFX 按具体交互直接触发。

## 已整理但暂未接入运行

- `bgm/home-daily/slow-stride-loop.ogg`：原星居日常曲，当前已从 `app.js` 与 `sw.js` 运行配置中移除，不再预缓存。保留为历史候选，便于回退对比。
- 其他 SFX 候选包仍保留在本地，主要用于后续替换试听；未写入 `app.js` 的文件不会出现在真实配置试听页中。

## 来源与许可证

所有当前接入与保留候选均优先选择 CC0 / Public Domain 素材。项目内保留素材包自带的许可证文本，原始下载 zip 不参与运行。

| 素材 | 来源 | 许可证 |
| --- | --- | --- |
| Elevate The Game Music Pack | https://opengameart.org/content/elevate-the-game-music-pack | CC0 |
| EmptyCity: Background Music | https://opengameart.org/content/emptycity-background-music | CC0 |
| Heavenly Loop | https://opengameart.org/content/heavenly-loop | CC0 |
| A New Town | https://opengameart.org/content/a-new-town-rpg-theme | CC0 |
| Space Music: Out There | https://opengameart.org/content/space-music-out-there | CC0 |
| Cathedral in the forest ambient loop | https://opengameart.org/content/cathedral-in-the-forest-ambient-loop | CC0 |
| Slow Stride | https://opengameart.org/content/slow-stride | CC0 |
| Kenney Interface Sounds | https://kenney.nl/assets/interface-sounds | CC0 |
| Kenney Sci-fi Sounds | https://kenney.nl/assets/sci-fi-sounds | CC0 |
| Kenney Digital Audio | https://kenney.nl/assets/digital-audio | CC0 |
| Kenney Music Jingles | https://kenney.nl/assets/music-jingles | CC0 |
| UI Sound Effects | https://opengameart.org/content/ui-sound-effects-button-clicks-user-feedback-notifications | CC0 |
| 60 CC0 Sci-Fi SFX | https://opengameart.org/content/60-cc0-sci-fi-sfx | CC0 |

CC0 说明：https://creativecommons.org/publicdomain/zero/1.0/
