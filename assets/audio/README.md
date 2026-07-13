# 小栖音频候选库

本目录用于离线试听、来源审计和游戏运行音效。当前已接入轻触按钮、关闭弹窗、柔和提示、短句收藏和路线打开 5 类 SFX，以及按地点切换的 6 类 BGM。

## 目录

- `bgm/home-daily/`：星居日常、稳定节奏候选。
- `bgm/home-night/`：星眠、晚安、轻陪伴候选。
- `bgm/map-space/`：观测台、星桥外环、短观测候选。
- `bgm/hidden-route/`：隐藏地点、收光路线、暗光侧径候选。
- `bgm/earth-window/`：地球窗口、远处城市感候选。
- `bgm/relaxed-places/`：营养舱和情绪花园轻松 BGM。
- `sfx/ui-interface/`：按钮、选择、关闭、确认等 UI 反馈。
- `sfx/map-sci-fi/`：地图路线、舱门、引擎、力场、空间反馈。
- `sfx/digital-feedback/`：轻型电子提示、点亮、收束、跳转反馈。
- `sfx/route-jingles/`：短促完成音、收藏音、阶段提示音。
- `sfx/open-game-art-ui/`：另一组 UI 点击、提示、正负反馈。
- `sfx/open-game-art-sci-fi/`：更抽象的科幻短音效。
- `audio-preview.html`：本地离线试听页。

## 当前试听建议

- 首页日常：`bgm/home-daily/slow-stride-loop.ogg`，当前运行音量 0.22，建议范围 0.20-0.26。
- 星眠晚安：`bgm/home-night/heavenly-loop.ogg`，当前运行音量 0.18，建议范围 0.16-0.22。
- 营养舱：`bgm/relaxed-places/elevate-soft-piano.ogg`，当前运行音量 0.15，建议范围 0.13-0.18。替换理由：柔软、不催促，适合轻补给和温热日常。
- 情绪花园：`bgm/relaxed-places/a-new-town.mp3`，当前运行音量 0.14，建议范围 0.12-0.17。替换理由：竖琴感更轻松，像叶影和风，适合短路线散步。
- 观测台远鸣：`bgm/map-space/out-there.ogg`，当前运行音量 0.17，建议范围 0.15-0.20。仅在筱七位于观测台时使用，地图页不单独切歌。
- 隐藏侧径 / 收光地点：`bgm/home-night/heavenly-loop.ogg`，音量建议 0.12-0.18。替换理由：更柔和空灵，不走宏大空间感。
- 地球窗口：`bgm/hidden-route/cathedral-forest-ambient-loop.ogg`，当前运行音量 0.15，建议范围 0.13-0.18。替换理由：承接原隐藏侧径 BGM，更像隔窗看远处。
- 轻触按钮：最终使用 `sfx/ui-interface/Audio/glass_002.ogg`，对应试听页“轻触按钮（备选：玻璃轻点）”，当前运行音量 0.19，建议范围 0.15-0.24。替换理由：比普通 click 更轻盈，适合小光点式轻触。
- 关闭弹窗：最终使用 `sfx/ui-interface/Audio/minimize_009.ogg`，对应试听页“关闭弹窗（备选：轻收起）”，当前运行音量 0.15，建议范围 0.12-0.20。替换理由：更像界面轻轻收回去，不抢情绪。
- 柔和提示：`sfx/ui-interface/Audio/drop_001.ogg`，当前运行音量 0.13，建议范围 0.10-0.16。替换理由：轻落下感更柔和，不像完成奖励。
- 路线打开：`sfx/ui-interface/Audio/confirmation_004.ogg`，当前运行音量 0.17，建议范围 0.14-0.20。替换理由：短、轻、确认感明确，比 open 系列更不尖锐。
- 路线受阻：`sfx/map-sci-fi/Audio/forceField_001.ogg` 或 `sfx/ui-interface/Audio/error_003.ogg`。
- 点亮路线：`sfx/digital-feedback/Audio/powerUp7.ogg`。
- 侧径回声：`sfx/digital-feedback/Audio/phaserUp5.ogg`，音量建议 0.10-0.16。替换理由：更短、更柔和，有一点回声上扬。
- 隐藏地点闪现：`sfx/open-game-art-sci-fi/sfx_08b.ogg`，音量建议 0.10-0.18。替换理由：比原短促闪点更有尾音。
- 收藏短句 / 光点：主推 `sfx/open-game-art-ui/ui_ogg/chimes.ogg`，备选 `sfx/open-game-art-ui/ui_ogg/ding_deep.ogg`、`sfx/ui-interface/Audio/confirmation_004.ogg`，当前运行音量 0.16，建议范围 0.12-0.20。替换理由：从游戏化 jingle 改成更治愈、更像把珍贵短句收进记忆里的声音。

## 游戏内最终映射

| 场景 | 主音效 | 备选/说明 |
| --- | --- | --- |
| 轻触按钮 | `sfx/ui-interface/Audio/glass_002.ogg` | 对应试听页“轻触按钮（备选：玻璃轻点）” |
| 关闭弹窗 | `sfx/ui-interface/Audio/minimize_009.ogg` | 对应试听页“关闭弹窗（备选：轻收起）” |
| 柔和提示 | `sfx/ui-interface/Audio/drop_001.ogg` | 用于 toast，刚播放过点击音时会自动避让，避免叠音 |
| 短句收藏 | `sfx/open-game-art-ui/ui_ogg/chimes.ogg` | 用于今日侧径留下地点回声 |
| 路线打开 | `sfx/ui-interface/Audio/confirmation_004.ogg` | 用于地图路线按钮打开确认弹窗 |

## 游戏内 BGM 映射

| 场景 | BGM | 说明 |
| --- | --- | --- |
| 星居日常 | `bgm/home-daily/slow-stride-loop.ogg` | 默认首页、星卡、日志和形态氛围 |
| 星眠晚间 | `bgm/home-night/heavenly-loop.ogg` | 筱七位于星眠舱时播放 |
| 营养舱 | `bgm/relaxed-places/elevate-soft-piano.ogg` | 筱七位于营养舱时播放 |
| 情绪花园 | `bgm/relaxed-places/a-new-town.mp3` | 筱七位于情绪花园时播放 |
| 观测台远鸣 | `bgm/map-space/out-there.ogg` | 筱七位于观测台时播放，地图页不再单独切歌 |
| 地球窗口 | `bgm/hidden-route/cathedral-forest-ambient-loop.ogg` | 筱七位于远处城市 / 地球窗口时播放 |

BGM 受浏览器自动播放限制，游戏会在首次用户点击后解锁；之后只按筱七当前位置同步当前曲目，切换到地图页不会单独改变 BGM。

## 来源与许可证

所有候选均按 CC0 / Public Domain 优先选择。项目内保留已解压可运行音频、素材包内的许可证文本和本文件里的原始链接；原始下载 zip 不参与运行，已清理以减少项目体积。

| 素材 | 来源 | 许可证 |
| --- | --- | --- |
| Slow Stride | https://opengameart.org/content/slow-stride | CC0 |
| Heavenly Loop | https://opengameart.org/content/heavenly-loop | CC0 |
| Space Music: Out There | https://opengameart.org/content/space-music-out-there | CC0 |
| Cathedral in the forest ambient loop | https://opengameart.org/content/cathedral-in-the-forest-ambient-loop | CC0 |
| EmptyCity: Background Music | https://opengameart.org/content/emptycity-background-music | CC0 |
| Elevate The Game Music Pack | https://opengameart.org/content/elevate-the-game-music-pack | CC0 |
| A New Town | https://opengameart.org/content/a-new-town-rpg-theme | CC0 |
| Kenney Interface Sounds | https://kenney.nl/assets/interface-sounds | CC0 |
| Kenney Sci-fi Sounds | https://kenney.nl/assets/sci-fi-sounds | CC0 |
| Kenney Digital Audio | https://kenney.nl/assets/digital-audio | CC0 |
| Kenney Music Jingles | https://kenney.nl/assets/music-jingles | CC0 |
| UI Sound Effects | https://opengameart.org/content/ui-sound-effects-button-clicks-user-feedback-notifications | CC0 |
| 60 CC0 Sci-Fi SFX | https://opengameart.org/content/60-cc0-sci-fi-sfx | CC0 |

CC0 说明：https://creativecommons.org/publicdomain/zero/1.0/
