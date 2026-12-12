> 当前抽卡规则已更新：同等级内未获得权重 1、已获得 0.25，十连整批冻结；不启用累计或十连保底。配置与修改方法见 [抽卡权重维护](docs/抽卡权重维护.md)。

> 第 5 批更新：当前曲库 480 首，全部可抽取（37 首原有检索已核验 + 443 首手动入池）。[本轮新增 100 首](docs/新增歌曲-20261212-第5批100首.md) 已逐首核对歌名、歌手与来源动画名称，其中 56 首恢复日文曲名，100 首稀有度均为 UR，沿用原有阈值。[新增前 380 首快照](docs/新增前歌曲ID对照-20261212-第5批.md)、[当前 ID 对照](docs/歌曲ID对照表.md)、[全库稀有度分组清单](docs/歌曲稀有度统计.md) 和 [ID、歌名、稀有度 JSON](docs/歌曲ID与稀有度对照表.json) 已更新。下段为本轮新增前的 380 首核对记录。

> 2026-12-12 更新：本地卡池共 380 首，全部可抽取（37 首原有检索已核验 + 343 首手动入池、待核对）。[最新歌名核对](docs/歌曲歌名日文原文核对-380首.md) 已将 129 首英文译名或罗马字转写改为日文原名，官方字母曲名保留，旧名保留为别名。[最新歌手与动画名称复核](docs/歌手与动画日文名称复核-380首.md) 修正了 105 个艺人名、257 个动画名。[全曲库 380 首 ID 对照](docs/歌曲ID对照表.md) 与 [全曲库 JSON](docs/歌曲ID对照表.json) 为当前名称；[第 4 批新增 100 首](docs/新增歌曲-20261212-第4批100首.md)、[该批 ID—歌名 JSON](docs/新增歌曲-20261212-第4批100首ID对照.json)、[新增前 280 首 ID 对照](docs/新增前歌曲ID对照-20261212-第4批.md) 和 [早期名称核对](docs/歌手与动画日文名称核对.md) 保留当时快照；更早批次见 docs/，下文 36 首预览数据为早期开发记录。

# Anisong 抽卡

React + TypeScript + Vite 的免费动漫歌曲抽卡网页。按 `AnisongGacha-制作文档.md` 的 v0.2 基线实现，当前为**本地可试玩的预览版**，不是已完成全部数据核验的正式发行版。

## 启动

需要 Node.js 22.12+（数据快照检查推荐 Node.js 24）和 pnpm 11。

```sh
pnpm install
pnpm dev
```

浏览器打开 **http://127.0.0.1:5173/**。本地存档按站点地址隔离；`localhost` 和 `127.0.0.1` 的进度不互通，建议始终使用同一个地址。更换地址前可导出 JSON 备份。

```sh
pnpm test             # 业务、存档、写入保护与容量测试
pnpm validate         # 曲库、关联、出率、成就及模板校验
pnpm build            # TypeScript 检查 + 静态构建，输出 dist/
pnpm preview          # 预览静态构建，默认 127.0.0.1:4173
```

`scripts/run-vite.mjs` 在 macOS 桌面应用内置 Node 无法加载 Rollup 原生模块时，会选用已存在的独立 Node 运行时；普通 Node 环境保持原样。它不修改系统设置或原生模块签名。

## 当前可以使用

- 抽卡、收藏、成就、记录、关于五个页面，桌面与手机布局。
- 无限免费单抽和十连，六档出率 `1 / 2.5 / 6 / 12 / 30 / 48.5 %`；先抽等级，再按批次开始时的拥有状态加权抽歌；单抽和十连无保底。
- 逐张翻开、全部翻开、跳过动画、再抽、复制战绩；结果先事务保存，再展示。
- NEW 去重、持有数量、首次与最近获得时间，历史等级保持抽取时事实。
- 歌名、艺人、动画搜索；稀有度、用途、艺人、动画、年份组合筛选；五种排序与分页。
- 歌曲详情、完整歌名复制、歌名＋歌手复制、YouTube 搜索；复制失败可手动选择文本。
- 完整抽取历史，实际命中率与理论概率分开展示。
- IndexedDB 自动保存，完整 JSON 导出、校验与替换式导入预览、重置确认。
- Web Locks 单标签页写入；不支持时采用 IndexedDB 租约。事务版本比较防止过时页面覆盖进度。
- 成就条件引擎、4 个停用模板，以及指定单曲和歌曲集合的 2 个正式成就示例。
- 所有界面无音效、无背景音乐；键盘对话框与系统减少动态效果支持。

## 曲库现状与边界

首次检查了 AnisongDB 的真实公开 SQLite 快照：

| 项目 | 结果 |
| --- | ---: |
| 原始用途记录 | 38,344 |
| 上游不同 AMQ 歌曲 ID | 34,085 |
| 排除配音、重播、缺少艺人关联等记录 | 1,079 |
| 同一上游歌曲 ID 合并的用途记录 | 4,124 |
| 本地待核验候选歌曲 | 33,141 |
| 有效难度字段记录 | 38,245（99.74%） |
| 原文歌名字段非空 | 0 |
| 当前预览歌曲 | 36 |
| 完成正式入池检索核验 | 0 |

当前 36 首取自真实来源元数据，部分名称以独立预览覆盖配置补齐，**全部保留 pending 检索状态和 `availableInPool: false`**。`mode: preview` 明确启用独立演示卡池；页面提示等级为演示配置。图片为本地 CSS 唱片占位插画，未下载音乐、歌词或未经确认的动画封面。

原文歌名、原唱对应关系、难度方向和数据再发布条件仍需核验，不能把 33,141 个候选实体当作已可发布歌曲，也不能把预览评级当作 AMQ 实测等级。源码仓库的 MIT 许可证不等于已经完成上游数据链与媒体内容的使用条件核查。

实际数值和来源哈希见 [数据检查报告](data/reports/source-report.json)。制作文档第 16 节记录了阶段状态和后续工作。

## 数据维护

遵循四层结构：源快照 → 自动处理 → 手工覆盖 → 生效曲库。**不要直接编辑 `data/catalog/catalog.json`，它会被重新生成。**

| 文件 | 用途 |
| --- | --- |
| `data/source/preview.json` | 从上游提取的预览源数据，保留来源和稳定 ID |
| `data/source/preview-overrides.json` | 演示用名称与等级，不冒充正式核验 |
| `data/overrides/songs.json` | 以歌曲 ID 为键覆盖任意可维护字段 |
| `data/overrides/artists.json` | 以艺人 ID 为键修改名称与别名 |
| `data/overrides/anime.json` | 以动画 ID 为键修改原名、中文名和年份 |
| `data/overrides/additions.json` | `songs`、`artists`、`anime` 三个数组，手工新增完整条目 |
| `data/overrides/merges.json` | `forceMerge: {"旧 ID":"目标 ID"}` 和 `keepSeparate: ["ID"]` |
| `data/catalog/id-migrations.json` | 构建生成的旧歌曲 ID 迁移映射 |
| `data/catalog/automatic.json` | 上次自动层，用于变更对比 |
| `data/rules/gacha.json` | 六档概率与版本号 |
| `data/rules/rating.json` | 自动评级准备状态；当前尚未批准有效阈值 |
| `data/achievements.json` | 正式成就列表，包含指定单曲和歌曲集合示例 |

歌曲结构见 `src/domain/types.ts` 和 `data/source/preview.json` 的完整实例。覆盖使用对象递归合并、数组整体替换；`null` 是显式清空，删除覆盖字段是恢复自动管理。稳定 ID 不允许直接改写，用合并映射处理。

例如调整歌曲原文、评级及搜索词：

```json
{
  "amq_73733": {
    "title": { "original": "アイドル", "aliases": ["Idol"] },
    "rating": { "manualRarity": "SSR", "manualReason": "维护者调整" },
    "search": { "queryOverride": "アイドル YOASOBI" }
  }
}
```

修改名称、艺人 ID 或版本会使检索状态重新变成 pending，除非同时提交新的完整核验记录。仅修改 `queryOverride` 不会把身份核验恢复为有效。改艺人名称也会使关联歌曲待重新核验。核验记录至少包括 `status`、`checkedAt`、`titleQuery`、`artistQuery` 和 `evidenceUrls`。

```sh
pnpm catalog:preview  # 仅写 data/reports/changes.json，不覆盖生效曲库
pnpm catalog:build    # 应用手工配置、合并、生成曲库与迁移表
pnpm validate
pnpm build
```

变更报告保留旧自动值、新自动值、旧生效值、手工值、最终值与合并冲突。合并冲突保留目标条目的评级并列入报告，维护者应复核。自动去重采用规范名称＋艺人身份 ID＋版本的严格匹配，不使用模糊歌名合并。

可以用 `pnpm catalog:build --source /absolute/path/catalog.json` 处理同一模型的其他来源文件。正式 `mode: production` 构建要求版本对应的 `data/source/release-approval.json`，并且通过实际核验与每档有歌校验；不能仅把 mode 改成 production。当前不提供已批准的正式发布配置。

### 重新检查上游快照

把文档指定的公开 SQLite 快照下载到本地后运行：

```sh
pnpm data:inspect /absolute/path/Enhanced-AMQ-Database.sample.db
pnpm catalog:build
```

该命令使用 Node SQLite，只读原数据库，丢弃音视频链接；输出 `data/raw/candidates.json`（本地评估、Git 忽略）、预览源数据和实际报告。它不执行全库网络抓取，不覆盖 `data/overrides/`。检查报告记录快照 SHA-256；上游 Git Blob SHA 是本次已检查版本的记录，换快照需同时更新来源追踪信息。跨来源匹配、原名补全与正式易识别指标适配仍是后续数据工作。

## 增加成就

从 `templates/achievements/` 复制对象到 `data/achievements.json` 数组，修改唯一永久 ID、名称、说明、引用和阶段，将 `enabled` 改为 `true`，运行 `pnpm validate && pnpm build`。

模板覆盖累计指标、多阶段、收藏筛选、指定歌曲集合及单批次条件。滤镜多个字段为 AND，同字段数组为 OR；batch 等级按历史等级计算，collection 按当前资料计算。解锁记录以成就 ID＋阶段 ID 唯一；新增配置会从历史补算，停用不删除已解锁事实。

`data/achievements.json` 中已有两个可复制的 `songSet` 示例：

- `1`：获得「恋愛サーキュレーション」（`amq_7932`），奖励 5 点。
- `轻音少女！`：获得「ふわふわ時間」（`amq_19861`）和「Don't say "lazy"」（`amq_8611`），奖励 20 点。

单曲和多曲使用同一种规则，将歌曲 ID 放入 `rule.songIds`，阶段设为 `target: "all"`，即可要求每首至少获得一次；重复获得同一首不增加集合进度。这三首歌曲当前未入池，成就可从已有收藏补算，新抽取需等待歌曲入池。

## 存档与验证说明

导入仅支持 `schemaVersion: 1` 完整替换，不叠加。新版本、重复 ID、不完整批次、异常序号、错配引用、非法计数与统计不一致的文件会被拒绝。未知或下架歌曲使用曾获得歌曲的快照恢复；历史歌曲 ID 不会被迁移改写，收藏汇总按迁移表合并。

JSON 文件上限 100 MB。自动化容量样本包含 100,000 次抽取和 10,000 个批次，约 14 MB，可完整回读；这是重复歌曲的合成样本，不等于已完成真实 50,000 首曲库在所有手机上的性能验收。当前浏览器中已实测单抽、十连、翻卡、刷新恢复、收藏搜索、详情复制、YouTube 查询地址、导出和重复导入、多标签页只读。

仍待正式发行验收：全量歌名与搜索核验、自动评级指标方向、元数据使用声明、跨来源补全、50,000 首真实曲库拆分加载和不同手机的大存档压力测试。
