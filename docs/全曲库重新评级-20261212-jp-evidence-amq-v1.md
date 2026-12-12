# 全曲库重新评级：jp-evidence-amq-v1

2026-12-12，按[新版制作文档第5节](../AnisongGacha-制作文档.md)重评现有730首，730首可抽取。本轮只更新评级与其依据，歌曲ID、名称、演唱阵容、作品用途、入池状态及抽卡规则不变；历史收藏和已抽结果不重写。

442首自动等级变化，429首实际生效等级变化；118首非空手动等级全部保留。配置文件songs.json未改写。自动依据不足的176首保留provisional=true；其中有手动值的歌曲仍优先生效手动等级。

## 结果

| 稀有度 | 旧生效 | 新自动 | 新生效（含手动） |
|---|---|---|---|
| LR | 227 | 12 | 15 |
| UR | 236 | 40 | 47 |
| SSR | 46 | 432 | 447 |
| SR | 93 | 31 | 93 |
| R | 115 | 196 | 115 |
| N | 13 | 19 | 13 |

## 规则和依据

有效等级 = manualRarity非空时取手动值，否则取日本证据层与AMQ基础层的较高等级。日本三类中至少两类强证据为LR；一类强或两类中等为UR；一类中等为SSR。相同类别的多平台记录不重复计数。

AMQ基础层最高SSR。冻结2026-12-11上游快照，33141首去重候选中33111首有有效指标；按同歌、动画、用途、编号和指标去除重复统计记录，再取有效值中位数。P85=38、P65=27、P35=21，依次划分SSR／SR／R，低于21为N。无效或缺失值不补0，两层均无等级才暂定R。本次为此前未评级的13首补上与其AMQ ID对应的基础指标。旧纯AMQ规则保存在data/ratings/archive/。

本轮实际采集38个官方页面的469条榜单／奖项记录，162条经歌名、歌手和版本匹配，支持72首；不将艺人MVP、提名或专辑销量计作单曲获奖／下载表现。平成页虽列出其他部门曲目，但官网称ノミネート，本轮仅使用明确公布的两首最高奖。令和页仅使用结果区，不使用提名区和用户投票中间排名。

同名异曲或不同歌手的10条候选单列待核对，不用于升级。例如コブクロ的ブルーバード不授给いきものがかり，SEKAI NO OWARI的RAIN不授给シド的レイン。角色／CV与歌手本名对应的God knows...、お願いマッスル，以及共同署名的打上花火和シカ部展开名单，按已列出的具体演唱者核对。

### 实际采集范围

| 官方来源 | 已检查范围 | 记录数 |
|---|---|---|
| [dam2025](https://www.clubdam.com/genre/anison/ranking_year.html) | 2025动画分类年榜；实际页面前100 | 100 |
| [joy2025](https://www.joysound.com/web/s/karaoke/contents/annual_ranking/2025) | 2025动画／游戏分类年榜；仅该分类，不使用综合榜 | 20 |
| [billboard2011](https://www.billboard-japan.com/charts/detail?a=anime_year&year=2011) | Hot Animation 2011年榜前10 | 10 |
| [billboard2012](https://www.billboard-japan.com/charts/detail?a=anime_year&year=2012) | Hot Animation 2012年榜前10 | 10 |
| [billboard2013](https://www.billboard-japan.com/charts/detail?a=anime_year&year=2013) | Hot Animation 2013年榜前10 | 10 |
| [billboard2014](https://www.billboard-japan.com/charts/detail?a=anime_year&year=2014) | Hot Animation 2014年榜前10 | 10 |
| [billboard2015](https://www.billboard-japan.com/charts/detail?a=anime_year&year=2015) | Hot Animation 2015年榜前10 | 10 |
| [billboard2016](https://www.billboard-japan.com/charts/detail?a=anime_year&year=2016) | Hot Animation 2016年榜前10 | 10 |
| [billboard2017](https://www.billboard-japan.com/charts/detail?a=anime_year&year=2017) | Hot Animation 2017年榜前10 | 10 |
| [billboard2018](https://www.billboard-japan.com/charts/detail?a=anime_year&year=2018) | Hot Animation 2018年榜前10 | 10 |
| [billboard2019](https://www.billboard-japan.com/charts/detail?a=anime_year&year=2019) | Hot Animation 2019年榜前10 | 10 |
| [billboard2020](https://www.billboard-japan.com/charts/detail?a=anime_year&year=2020) | Hot Animation 2020年榜前10 | 10 |
| [billboard2021](https://www.billboard-japan.com/charts/detail?a=anime_year&year=2021) | Hot Animation 2021年榜前10 | 10 |
| [billboard2022](https://www.billboard-japan.com/charts/detail?a=anime_year&year=2022) | Hot Animation 2022年榜前10 | 10 |
| [billboard2023](https://www.billboard-japan.com/charts/detail?a=anime_year&year=2023) | Hot Animation 2023年榜前10 | 10 |
| [billboard2024](https://www.billboard-japan.com/charts/detail?a=anime_year&year=2024) | Hot Animation 2024年榜前10 | 10 |
| [billboard2025](https://www.billboard-japan.com/charts/detail?a=anime_year&year=2025) | Hot Animation 2025年榜前10 | 10 |
| [billboard2026](https://www.billboard-japan.com/charts/detail?a=anime_year&year=2026) | Hot Animation 2026年榜前10 | 10 |
| [mora2013](https://mora.jp/special/animesong_ranking2013) | 2013动画单曲下载年榜前10，排除专辑榜 | 10 |
| [mora2014](https://mora.jp/special/animesong_ranking2014) | 2014动画单曲下载年榜前10，排除专辑榜 | 10 |
| [mora2015](https://mora.jp/special/animesong_ranking2015) | 2015动画单曲下载年榜前10，排除专辑榜 | 10 |
| [mora2016](https://mora.jp/special/animesong_ranking2016) | 2016动画单曲下载年榜前10，排除专辑榜 | 10 |
| [mora2017](https://mora.jp/special/animesong_ranking2017) | 2017动画单曲下载年榜前10，排除专辑榜 | 10 |
| [mora2018](https://mora.jp/special/animesong_ranking2018) | 2018动画单曲下载年榜前10，排除专辑榜 | 10 |
| [mora2019](https://mora.jp/special/animesong_ranking2019) | 2019动画单曲下载年榜前10，排除专辑榜 | 10 |
| [mora2021](https://mora.jp/special/animesong_ranking2021) | 2021动画单曲下载年榜前10，排除专辑榜 | 10 |
| [mora2022](https://mora.jp/special/animesong_ranking2022) | 2022动画单曲下载年榜前10，排除专辑榜 | 10 |
| [mora2023](https://mora.jp/special/animesong_ranking2023) | 2023动画单曲下载年榜前10，排除专辑榜 | 10 |
| [mora2024](https://mora.jp/special/animesong_ranking2024) | 2024动画单曲下载年榜前10，排除专辑榜 | 10 |
| [mora2025](https://mora.jp/special/animesong_ranking2025) | 2025动画单曲下载年榜前10，排除专辑榜 | 10 |
| [heisei](https://www.anisong-taisho.jp/heisei/) | 平成最高奖2首；其他列表官网称ノミネート，不直接计作部门获奖 | 2 |
| [reiwa01](https://www.anisong-taisho.jp/reiwa01/) | 2019年已公布的最高奖及正式歌曲部门奖；排除提名、艺人奖和投票中间排名 | 2 |
| [reiwa02](https://www.anisong-taisho.jp/reiwa02/) | 2020年已公布的最高奖及正式歌曲部门奖；排除提名、艺人奖和投票中间排名 | 10 |
| [reiwa03](https://www.anisong-taisho.jp/reiwa03/) | 2021年已公布的最高奖及正式歌曲部门奖；排除提名、艺人奖和投票中间排名 | 11 |
| [reiwa04](https://www.anisong-taisho.jp/reiwa04/) | 2022年已公布的最高奖及正式歌曲部门奖；排除提名、艺人奖和投票中间排名 | 11 |
| [reiwa05](https://www.anisong-taisho.jp/reiwa05/) | 2023年已公布的最高奖及正式歌曲部门奖；排除提名、艺人奖和投票中间排名 | 11 |
| [reiwa06](https://www.anisong-taisho.jp/reiwa06/) | 2024年已公布的最高奖及正式歌曲部门奖；排除提名、艺人奖和投票中间排名 | 12 |
| [reiwa07](https://www.anisong-taisho.jp/reiwa07/) | 2025年已公布的最高奖及正式歌曲部门奖；排除提名、艺人奖和投票中间排名 | 10 |

未采集范围：DAM／JOYSOUND其他年份；mora 2020及其他未列年份；animelo mix单曲榜；单曲下载周榜、Hot Animation周榜及其不同周累计。无匹配仅表示上述范围内未匹配，不表示查遍历史或在日本冷门；未采集、范围内未匹配、版本有歧义分别记录。已取得的有效AMQ评级照常使用。

## 文件与维护

- [仅ID、歌名、配置稀有度三列](全曲库重新评级-ID歌名与配置稀有度.md)
- [当前全曲库ID表](歌曲ID对照表.md) · [稀有度分组清单](歌曲稀有度统计.md)
- [逐首变更、指标与证据JSON](../data/reports/rating-migration-20261212-jp-evidence-amq-v1.json)
- [冻结校准快照](../data/ratings/jp-evidence-amq-v1/calibration.json) · [证据及匹配档案](../data/ratings/jp-evidence-amq-v1/evidence.json)
- [重评前完整快照](../data/ratings/jp-evidence-amq-v1/before-catalog.json)

日常执行catalog:build会重用冻结边界和已核验证据，先计算自动评级，再应用songs.json手动复写。新增证据应先核对正确的歌手及录音版本；改名、换歌手或版本后，既有证据匹配会失效并等待重新核对。历史批次及用户编辑的稀有度文档保留原状，当前等级以新全库表及songs.json为准。

## 730首完整对照

| ID | 歌名 | 旧自动 | 新自动 | 手动复写 | 旧生效 | 新生效 | 自动依据 |
|---|---|---|---|---|---|---|---|
| amq_73733 | アイドル | LR | LR | — | LR | LR | 日本 LR／AMQ SSR |
| amq_9310 | unravel | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_9675 | 残酷な天使のテーゼ | LR | LR | — | LR | LR | 日本 LR／AMQ SSR |
| amq_51101 | 紅蓮華 | LR | LR | — | LR | LR | 日本 LR／AMQ SSR |
| amq_19477 | only my railgun | UR | SSR | — | UR | SSR | 日本 SSR／AMQ SSR |
| amq_21711 | 紅蓮の弓矢 | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_17881 | ブルーバード | LR | SSR | — | LR | SSR | 日本 SSR／AMQ SSR |
| amq_71535 | KICK BACK | LR | LR | — | LR | LR | 日本 LR／AMQ SSR |
| amq_62317 | 廻廻奇譚 | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_17894 | シルエット | LR | LR | — | LR | LR | 日本 LR／AMQ SSR |
| amq_9220 | again | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_24759 | 青空のラプソディ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_71657 | 祝福 | UR | UR | — | UR | UR | 日本 UR／AMQ SSR |
| amq_69706 | 喜劇 | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_69705 | ミックスナッツ | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_75023 | SPECIALZ | UR | UR | — | UR | UR | 日本 UR／AMQ SSR |
| amq_76420 | Bling-Bang-Bang-Born | UR | LR | — | UR | LR | 日本 LR／AMQ SSR |
| amq_23582 | Brave Shine | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_7898 | crossing field | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_24378 | Catch the Moment | SSR | UR | — | SSR | UR | 日本 UR／AMQ SSR |
| amq_23267 | シュガーソングとビターステップ | UR | LR | — | UR | LR | 日本 LR／AMQ SSR |
| amq_8577 | This game | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8862 | Redo | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8864 | STYX HELIX | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8371 | Departures ～あなたにおくるアイの歌～ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_10962 | 奇跡の海 | N | N | — | N | N | 日本 无／AMQ N |
| amq_18400 | さいごの果実 | N | N | — | N | N | 日本 无／AMQ N |
| amq_11567 | Just be conscious | N | N | — | N | N | 日本 无／AMQ N |
| amq_9775 | Successful Mission | R | R | — | R | R | 日本 无／AMQ R |
| amq_16103 | ループ | R | R | — | R | R | 日本 无／AMQ R |
| amq_17478 | 荒野流転 | R | R | — | R | R | 日本 无／AMQ R |
| amq_16998 | Silly-Go-Round | R | R | — | R | R | 日本 无／AMQ R |
| amq_10175 | Give a reason | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| amq_10227 | 約束はいらない | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| amq_14961 | 翼はPleasure Line | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| amq_9636 | ゆずれない願い | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| amq_9645 | YOU GET TO BURNING | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| amq_8169 | コネクト | R | SSR | UR | UR | UR | 日本 无／AMQ SSR |
| amq_17147 | God knows... | R | SSR | UR | UR | UR | 日本 SSR／AMQ SSR |
| amq_75499 | すずめ feat.十明 | R | SSR | UR | UR | UR | 日本 无／AMQ SSR |
| amq_8820 | Butter-Fly | R | UR | SSR | SSR | SSR | 日本 UR／AMQ SSR |
| amq_11860 | 祝福 | R | N | SSR | SSR | SSR | 日本 无／AMQ N |
| amq_66587 | Brave Shine | R | N | SR | SR | SR | 日本 无／AMQ N |
| amq_8919 | 光るなら | R | SSR | LR | LR | LR | 日本 无／AMQ SSR |
| amq_60036 | DADDY! DADDY! DO! | R | SSR | SR | SR | SR | 日本 无／AMQ SSR |
| amq_7932 | 恋愛サーキュレーション | R | SSR | LR | LR | LR | 日本 无／AMQ SSR |
| amq_9045 | 白金ディスコ | R | SSR | SSR | SSR | SSR | 日本 无／AMQ SSR |
| amq_19861 | ふわふわ時間 | R | SSR | SSR | SSR | SSR | 日本 无／AMQ SSR |
| amq_8611 | Don't say "lazy" | R | SSR | SSR | SSR | SSR | 日本 无／AMQ SSR |
| amq_17146 | ハレ晴レユカイ | R | SSR | UR | UR | UR | 日本 无／AMQ SSR |
| amq_7688 | My Soul,Your Beats! | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_9198 | Hacking to the Gate | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8370 | The Everlasting Guilty Crown | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_10013 | DUVET | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_9595 | Tank! | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8484 | 激動 | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| amq_17368 | COLORS | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_15845 | ALONES | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_15844 | Rolling star | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_7708 | Re:Re: | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8986 | リライト | SSR | SSR | — | SSR | SSR | 日本 无／AMQ SSR |
| amq_8888 | 遥か彼方 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8890 | GO!!! | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_17884 | Sign | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_9223 | Period | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_9228 | 瞬間センチメンタル | SSR | SSR | — | SSR | SSR | 日本 无／AMQ SSR |
| amq_9225 | 嘘 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_8983 | メリッサ | UR | SSR | — | UR | SSR | 日本 SSR／AMQ SSR |
| amq_7825 | Flyers | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_23684 | 狂乱 Hey Kids!! | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_22799 | aLIEz | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_25055 | Sincerely | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_40108 | Violet Snow | SSR | SSR | — | SSR | SSR | 日本 无／AMQ SSR |
| amq_9268 | resonance | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_49896 | RESISTER | SSR | UR | — | SSR | UR | 日本 UR／AMQ SSR |
| amq_48538 | ADAMAS | UR | UR | — | UR | UR | 日本 UR／AMQ SSR |
| amq_8300 | IGNITE | UR | UR | — | UR | UR | 日本 UR／AMQ SSR |
| amq_63420 | 怪物 | UR | UR | — | UR | UR | 日本 UR／AMQ SSR |
| amq_75588 | 勇者 | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_71645 | 青春コンプレックス | LR | SSR | — | LR | SSR | 日本 SSR／AMQ SSR |
| amq_8172 | THE HERO !! ～怒れる拳に火をつけろ～ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_9230 | Deal with the devil | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_7686 | 99 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_69405 | チキチキバンバン | LR | SSR | — | LR | SSR | 日本 SSR／AMQ SSR |
| amq_50131 | チカっとチカ千花っ♡ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_24460 | History Maker | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8316 | What's up, people?! | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_24556 | ピースサイン | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_20854 | departure! | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8863 | Paradisus-Paradoxum | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_48966 | 不可思議のカルテ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8696 | Theme for Panty & Stocking | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_78660 | オトノケ | LR | LR | — | LR | LR | 日本 LR／AMQ SSR |
| amq_53025 | お願いマッスル | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_24086 | THE DAY | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_9676 | FLY ME TO THE MOON | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8315 | the WORLD | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_23600 | 愛のプリズン | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_50469 | 静寂のアポストル | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_49179 | ラブ・ドラマティック | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_20728 | 空想メソロギヰ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_9839 | CHA-LA HEAD-CHA-LA | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_52312 | インフェルノ | LR | LR | — | LR | LR | 日本 LR／AMQ SSR |
| amq_44116 | Grand Blue | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_18224 | だんご大家族 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_7698 | ジョジョ ～その血の運命～ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_7817 | 午夜の待ち合わせ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_49277 | Touch off | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_24557 | 空に歌えば | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_22984 | 青春サツバツ論 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_22608 | Let Me Hear | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8941 | 夢灯籠 | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_8395 | LILIUM | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_11741 | ウィーアー! | LR | SSR | — | LR | SSR | 日本 SSR／AMQ SSR |
| amq_33296 | KISS OF DEATH (Produced by HYDE) | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_24670 | Los! Los! Los! | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_18969 | プレパレード | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_9344 | ぼなぺてぃーと♡S | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8040 | Clattanoia | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_7699 | BLOODY STREAM | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_69335 | よふかしのうた | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_76636 | LEveL | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_63843 | 僕の戦争 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_49094 | カワキヲアメク | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_47752 | 君のせい | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_23355 | くちづけDiamond | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_22379 | STAND PROUD | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_21908 | database | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_17361 | 空色デイズ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8610 | Cagayake! GIRLS | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_7700 | ROUNDABOUT | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_24384 | ヒトリゴト | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_46135 | Red Swan | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_16868 | ひぐらしのなく頃に | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_78151 | シカ色デイズ | LR | SSR | — | LR | SSR | 日本 SSR／AMQ SSR |
| amq_56098 | Wild Side | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_40459 | Black Rover | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_23414 | Bravely You | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_10234 | 魔訶不思議アドベンチャー! | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_13599 | ペガサス幻想 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_61916 | Memento | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_59632 | TOP -Japanese ver.- | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_49239 | 五等分の気持ち | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_48536 | Rightfully | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_43660 | VORACITY | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_24747 | TOMORROW | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_24669 | JINGO JUNGLE | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_24009 | LAY YOUR HANDS ON ME | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_20842 | 凶夢伝染 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_61787 | センチメートル | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_69892 | GIRI GIRI | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_57577 | Easy Breezy | LR | SSR | — | LR | SSR | 日本 SSR／AMQ SSR |
| amq_49821 | 99.9 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_45525 | Nameless Story | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_33185 | SHINY DAYS | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_23779 | アイデンティティ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_23632 | かくしん的☆めたまるふぉ～ぜっ! | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_21712 | 自由の翼 | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_20170 | One Reason | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_20020 | God only knows 第三幕 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_17818 | もってけ!セーラーふく | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_9286 | 青い栞 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8707 | ユキトキ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_7904 | Let Me Be With You | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_39450 | フィクション | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_49154 | RISE | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_38359 | ODD FUTURE | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_23804 | fantastic dreamer | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_23281 | 希望の唄 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_23048 | 熱情のスペクトラム | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_20475 | oath sign | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_18970 | silky heart | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_22353 | イマジネーション | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_62084 | Realize | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_58013 | Black Catcher | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_49459 | 火炎 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_45724 | Make my story | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_24906 | かなしいうれしい | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_24839 | Deep in Abyss | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_23455 | 心臓を捧げよ! | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_12896 | ゲゲゲの鬼太郎 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_23429 | MY GENERATION | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_17838 | お婿ルンバ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_47913 | ちび☆デビ! あいっ! | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_11939 | ルパン三世 その1 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_17833 | 恋のミノル伝説 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8578 | おねがい☆すにゃいぱー | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_12863 | ぼくドラえもん | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_11114 | ユルユルでDE-O! | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_21498 | 没落貴族のためのてーきゅう | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_78939 | うまぴょい伝説 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_11647 | ハム太郎とっとこうた | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_12862 | ドラえもんのうた | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_11108 | パカッポでGO! | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_70248 | 堕天 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_75558 | クリプトニンジャ咲耶 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_11942 | ルパン三世 その3 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_81774 | The Story of Us | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_53026 | マッチョアネーム？ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_56083 | しばいぬ子さんのうた | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_11213 | デビルマンのうた | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_12957 | ボクはマコについてゆく | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_24730 | 宇宙からやってきたにゃんぼー | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_59961 | ハム太郎とっとこうた～ノリノリでちゅ～ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_76520 | まんまる ボクがドラえもん | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8299 | ガヴリールの数え歌 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_43501 | ミッション！健・康・第・イチ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_45595 | Dark Sun... | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_45600 | Sis puella magica! | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_76860 | カランコロンの歌 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_81403 | IRIS OUT | LR | LR | — | LR | LR | 日本 LR／AMQ SSR |
| amq_9581 | ガッチャマンの歌 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_20869 | キルミーのベイベー！ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_23318 | モンスター・ハイ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_56167 | 夢をかなえてドラえもん | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_58175 | 乙女のルートはひとつじゃない！ | LR | SSR | — | LR | SSR | 日本 SSR／AMQ SSR |
| amq_7764 | ブラック★ロックシューター | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_18973 | ホーリーナイト | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_70063 | 気分上々↑↑ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_10245 | WE GOTTA POWER | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_22348 | ニャースのパーティ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_24226 | COOLEST | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_57647 | イこうぜ☆パラダイス | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_62565 | 恋のうた (feat. 由崎司) | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_7821 | Gun's & Roses | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_80002 | Mirage | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8325 | 裏切りの夕焼け | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8495 | battlecry | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_10310 | めざせポケモンマスター | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_10441 | 微笑みの爆弾 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_25041 | カーストルーム | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_49928 | メグルモノ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_50924 | 異世界かるてっと | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_10155 | ムーンライト伝説 | LR | SSR | — | LR | SSR | 日本 SSR／AMQ SSR |
| amq_11747 | ウィーアー！～7人の麦わら海賊団篇 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_19610 | Snow fairy | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_23927 | とってもサファリ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_23983 | Bye Bye YESTERDAY | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_38931 | Super Driver | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_47795 | Fly Me to the Star | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_61630 | Contradiction | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_66926 | 愛のシュプリーム！ | LR | SSR | — | LR | SSR | 日本 SSR／AMQ SSR |
| amq_71495 | SOUVENIR | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_80145 | Theme of New PANTY & STOCKING | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_82799 | フライディ・チャイナタウン | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8369 | My Dearest | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8544 | to the beginning | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8920 | 七色シンフォニー | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_9200 | スカイクラッドの観測者 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_19478 | LEVEL5 -judgelight- | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_8128 | 境界の彼方 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_12950 | 魔法使いサリーのうた | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_22134 | メニメニマニマニ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_23397 | ファッとして桃源郷 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_33329 | MAN HUMAN | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_34140 | GO CRY GO | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_47598 | Fighting Gold | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_63080 | LOST IN PARADISE | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_64317 | 色香水 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_64409 | 旅人の唄 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_65443 | PINK BLOOD | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_67814 | 残響散歌 | LR | LR | — | LR | LR | 日本 LR／AMQ SSR |
| amq_68650 | 旅人の唄〜帰郷〜 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_73996 | 青のすみか | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_77999 | ファタール | LR | SSR | — | LR | SSR | 日本 SSR／AMQ SSR |
| amq_79962 | 革命道中 | LR | UR | — | LR | UR | 日本 UR／AMQ SSR |
| amq_8317 | アルミナ | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_19112 | まるかいて地球 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_34405 | 働くお兄さん | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_13187 | サスケ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_13949 | ひみつのアッコちゃん | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_21798 | The Other self | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_22283 | ぬふっとてーきゅうポトラッチ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_23049 | Seven Deadly Sins | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_23142 | ジョジョ その血の記憶～end of THE WORLD～ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_23322 | Hey World | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_37635 | ファティマ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_45219 | 燃えてヒーロー | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_46181 | UNION | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_50449 | Kiss Me | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_17837 | 男の生き様 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_17831 | 俺の忘れ物 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_11109 | オラはにんきもの | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_11136 | ママとのお約束条項の歌 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_12872 | まる顔のうた | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_59962 | ハム太郎とっとこうた 2005 | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_13786 | ニャースのうた | LR | SSR | — | LR | SSR | 日本 无／AMQ SSR |
| amq_53144 | Good Morning World! | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_55966 | しずくちゃん音頭 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_70617 | HOLLOW HUNGER | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_7709 | それは小さな光のような | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_77105 | Nobody | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_7899 | INNOCENCE | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_8073 | 君じゃなきゃダメみたい | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_10340 | 前向きロケット団！ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_12406 | マジンガーZ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_12611 | ベイビーフィリックスのテーマ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_20305 | ヒャダインのじょーじょーゆーじょー | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_20943 | Can Do | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_22380 | Walk Like An Egyptian | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_24128 | Crazy Noisy Bizarre Town | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_24534 | ヒカリアレ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_49382 | 燃えてヒーロー（中学生編アレンジ） | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_52033 | MUKANJYO | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_66368 | ぷっちみくパーチナィ！ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_68939 | The Rumbling | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_70921 | 1 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_76531 | 晴る | UR | UR | — | UR | UR | 日本 UR／AMQ SSR |
| amq_80986 | 異世界こんちぇると | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_8297 | ガヴリールドロップキック | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_8541 | No pain, No game | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_13414 | 魔法使いサリー | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_15509 | イヤンなっちゃう節 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_19586 | 冒険でしょでしょ？ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_23225 | 無能 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_23862 | Raise your flag | UR | UR | — | UR | UR | 日本 UR／AMQ SSR |
| amq_65363 | 目覚めの唄 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_8075 | シリウス | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_9001 | 僕らは今のなかで | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_12526 | アンパンマンたいそう | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_20304 | ヒャダインのカカカタ☆カタオモイ-C | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_21728 | Never Say Never | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_23701 | Qunka! | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_25004 | GAMERS! | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_51170 | FAITH | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_73734 | メフィスト | UR | SSR | — | UR | SSR | 日本 SSR／AMQ SSR |
| amq_75655 | ふた子のモンチッチのうた | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_77104 | Abyss | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_77386 | 雑踏、僕らの街 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_7845 | エクストラ・マジック・アワー | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_79065 | ReawakeR | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_8619 | KABANERI OF THE IRON FORTRESS | UR | UR | — | UR | UR | 日本 UR／AMQ SSR |
| amq_9222 | ゴールデンタイムラバー | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_9224 | レイン | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_71627 | HIGHEST | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_78741 | NOX LUX | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_9048 | オレンジミント | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_10132 | 愛をとりもどせ！！ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_11755 | ウィーゴー! | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_11930 | ルパン三世のテーマ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_15840 | ＊～アスタリスク～ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_17144 | 恋のミクル伝説 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_20296 | Magia | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_21435 | Sparkling Daydream | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_22713 | Trigger | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_22985 | 自力本願レボリューション | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_23805 | ちいさな冒険者 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_24087 | HEROES | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_25058 | My Hero | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_50893 | ポノック短編劇場のテーマ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_51690 | 憧憬と屍の道 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_57547 | きっと青春が聞こえる | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_60948 | The Great Pretender | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_63651 | Long shot | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_65794 | インパーフェクト | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_65890 | Cry Baby | UR | UR | — | UR | UR | 日本 UR／AMQ SSR |
| amq_75602 | 花になって | UR | LR | — | UR | LR | 日本 LR／AMQ SSR |
| amq_76545 | あーーっす！ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_7691 | 一番の宝物 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_7730 | HIGHSCHOOL OF THE DEAD | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_7923 | 旅の途中 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_8041 | L.L.L. | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_8865 | Stay Alive | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_10736 | 鉄腕アトム | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_16774 | 緋色の空 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_17328 | First kiss | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_18318 | しずくの森からこんにちは | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_22113 | CLICK | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_7929 | staple stable | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_7934 | 君の知らない物語 | UR | SSR | — | UR | SSR | 日本 SSR／AMQ SSR |
| amq_8076 | ambiguous | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_12523 | 勇気りんりん | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_16884 | Red fraction | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_20857 | HUNTING FOR YOUR DREAM | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_21719 | デート・ア・ライブ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_22701 | Liar Mask | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_23982 | QUESTION | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_24148 | ツッパリくんvs関取マン | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_34284 | YOUTHFUL ~from Studio Yamato~ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_35684 | theater D | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_7930 | 帰り道 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_65911 | Avid | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_70660 | 花の塔 | UR | SSR | — | UR | SSR | 日本 SSR／AMQ SSR |
| amq_71637 | メイド大回転 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_74125 | ソングオブザデッド | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_78740 | Reweave | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_8968 | 全力☆Summer! | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_11742 | Believe | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_16975 | 曇天 | UR | SSR | — | UR | SSR | 日本 SSR／AMQ SSR |
| amq_19190 | 立ち上がリーヨ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_19856 | GO! GO! MANIAC | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_22190 | シドニア | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_22279 | 地獄の沙汰も君次第 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_24131 | Great Days | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_49295 | コノユビトマレ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_55676 | Magical Babyrinth | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_59379 | Ready to | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_75193 | Anytime Anywhere | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_8318 | 絶望ビリー | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_21430 | 神様はじめました | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_56273 | 三原色 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_11090 | さんぽ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_11092 | となりのトトロ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_12521 | アンパンマンのマーチ | UR | SSR | — | UR | SSR | 日本 SSR／AMQ SSR |
| amq_14680 | 鳥の詩 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_18232 | 崖の上のポニョ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_18464 | 未来は僕等の手の中 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_19612 | ft. | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_20933 | Trip -innocent of D- | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_20944 | RIMFIRE | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_21799 | 変幻自在のマジカルスター | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_22255 | The♡World's♡End | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_23452 | GATE～それは暁のように～ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_23487 | B地区戦隊SOX | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_24285 | 風ノ唄 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_25056 | みちしるべ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_35683 | STRAIGHT BET | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_55706 | TIT FOR TAT | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_64449 | VIVID VICE | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_70338 | ALIVE | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_75581 | クラクラ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_7654 | Out of Control | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_8321 | CORE PRIDE | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_9043 | perfect slumbers | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_9661 | 翔べ！ガンダム | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_10519 | 宇宙戦艦ヤマト | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_10026 | サクラサク | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_11293 | DAN DAN 心魅かれてく | UR | UR | — | UR | UR | 日本 UR／AMQ SSR |
| amq_15952 | HIT IN THE USA | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_16866 | 桜キッス | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_21790 | 太陽曰く燃えよカオス | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_22040 | pupa | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_24510 | DREAM×SCRAMBLE! | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_25069 | Here | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_48535 | スパッと！スパイ＆スパイス | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_58273 | 異世界ショータイム | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_64381 | Storyteller | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_67708 | BOY | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_71536 | CHAINSAW BLOOD | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_73508 | Love is Show | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_77593 | Growing Up | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_7824 | ニッポン笑顔百景 | UR | UR | — | UR | UR | 日本 UR／AMQ SSR |
| amq_7858 | gravityWall | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_79134 | BOW AND ARROW | UR | UR | — | UR | UR | 日本 UR／AMQ SSR |
| amq_8892 | ノーボーイ・ノークライ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_8948 | X.U. | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_58339 | スターマーカー | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_10316 | ライバル！ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_15731 | スクランブル | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_15851 | chAngE | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_16582 | disillusion | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_19857 | Utauyo!!MIRACLE | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_20860 | 表裏一体 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_22540 | MASAYUME CHASING | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_22700 | Skyreach | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_23686 | ボタン | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_24748 | おうちに帰りたい | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_39785 | 旅の左手、最果ての右手 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_50808 | 裏切り者のレクイエム | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_62626 | 快眠！安眠！スヤリスト生活 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_65450 | ないない | UR | SSR | — | UR | SSR | 日本 SSR／AMQ SSR |
| amq_66851 | アンダンテに恋をして！ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_67950 | 見えないからね!? | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_70217 | シャル・ウィ・ダンス？ | UR | SSR | — | UR | SSR | 日本 SSR／AMQ SSR |
| amq_71381 | This Fffire | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_73512 | W●RK | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_8301 | courage | UR | UR | — | UR | UR | 日本 UR／AMQ SSR |
| amq_8579 | オラシオン | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_8994 | どんなときもずっと | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_9221 | ホログラム | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_16746 | The Sore Feet Song | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_16971 | Pray | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_20729 | Dead END | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_23266 | Hello,world! | UR | UR | — | UR | UR | 日本 UR／AMQ SSR |
| amq_23275 | Punky Funky Love | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_23378 | ふ・れ・ん・ど・し・た・い | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_25036 | 打上花火 | UR | UR | — | UR | UR | 日本 UR／AMQ SSR |
| amq_33632 | 鏡面の波 | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_55496 | ポラリス | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_64419 | 優しい彗星 | UR | UR | — | UR | UR | 日本 UR／AMQ SSR |
| amq_34003 | 君のこころは輝いてるかい？ | SSR | SSR | UR | UR | UR | 日本 无／AMQ SSR |
| aqours_9e105fa88994 | Step! ZERO to ONE | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_1378e2c6ad49 | Aqours☆HEROES | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| amq_51774 | 恋になりたいAQUARIUM | SR | SR | SSR | SSR | SSR | 日本 无／AMQ SR |
| aqours_0e5e2b87a811 | 待ってて愛のうた | R | R（暂定） | SSR | SSR | SSR | 日本 无／AMQ 无 |
| aqours_af4daefe0e0d | 届かない星だとしても | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| amq_51773 | HAPPY PARTY TRAIN | SSR | SSR | — | SSR | SSR | 日本 无／AMQ SSR |
| aqours_c8b800d6565a | SKY JOURNEY | R | R（暂定） | R | R | R | 日本 无／AMQ 无 |
| aqours_6d8e9ff2ae7c | 少女以上の恋がしたい | R | R（暂定） | R | R | R | 日本 无／AMQ 无 |
| amq_24200 | 青空Jumping Heart | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_24203 | 決めたよHand in Hand | SSR | SSR | — | SSR | SSR | 日本 无／AMQ SSR |
| amq_24202 | ダイスキだったらダイジョウブ！ | SSR | SSR | — | SSR | SSR | 日本 无／AMQ SSR |
| amq_24209 | 夢で夜空を照らしたい | SSR | SSR | — | SSR | SSR | 日本 无／AMQ SSR |
| amq_24204 | 未熟DREAMER | SSR | SSR | — | SSR | SSR | 日本 无／AMQ SSR |
| amq_24206 | 想いよひとつになれ | SSR | SSR | — | SSR | SSR | 日本 无／AMQ SSR |
| amq_24205 | MIRAI TICKET | SSR | SSR | — | SSR | SSR | 日本 无／AMQ SSR |
| amq_24201 | ユメ語るよりユメ歌おう | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| aqours_db73e0d6cf89 | Pops heartで踊るんだもん！ | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_f0b4e5c246cb | Waku-Waku-Week! | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_365bb2825924 | Daydream Warrior | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_0230e600a46e | G線上のシンデレラ | R | R（暂定） | R | R | R | 日本 无／AMQ 无 |
| aqours_4c4b922ade69 | スリリング・ワンウェイ | R | R（暂定） | R | R | R | 日本 无／AMQ 无 |
| aqours_5f239344b9c0 | 太陽を追いかけろ！ | R | R（暂定） | R | R | R | 日本 无／AMQ 无 |
| amq_7651 | 未来の僕らは知ってるよ | SSR | SSR | — | SSR | SSR | 日本 无／AMQ SSR |
| amq_34009 | MY舞☆TONIGHT | SSR | SSR | — | SSR | SSR | 日本 无／AMQ SSR |
| amq_34008 | MIRACLE WAVE | SSR | SSR | — | SSR | SSR | 日本 无／AMQ SSR |
| amq_34010 | 空も心も晴れるから | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| amq_36504 | WATER BLUE NEW WORLD | SSR | SSR | — | SSR | SSR | 日本 无／AMQ SSR |
| amq_36505 | WONDERFUL STORIES | SSR | SSR | — | SSR | SSR | 日本 无／AMQ SSR |
| amq_34002 | 勇気はどこに？君の胸に！ | UR | SSR | — | UR | SSR | 日本 无／AMQ SSR |
| amq_51987 | キセキヒカル | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| aqours_ce62e5db37c1 | Landing action Yeah!! | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_a67d5b9c0343 | ハミングフレンド | R | R（暂定） | R | R | R | 日本 无／AMQ 无 |
| aqours_6bfa23691a06 | サンシャインぴっかぴか音頭 | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_fa0bc5baaf55 | 君の瞳を巡る冒険 | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_ee082b478edd | “MY LIST” to you! | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_2e95458b458e | 夏への扉 Never end ver. | R | R（暂定） | R | R | R | 日本 无／AMQ 无 |
| aqours_33a5ac63c97c | 真夏は誰のモノ？ | R | R（暂定） | R | R | R | 日本 无／AMQ 无 |
| aqours_e856a0f66ec3 | 地元愛♡満タン☆サマーライフ | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_a9adb4e83efc | 夏の終わりの雨音が | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_ff48d677535d | ジングルベルがとまらない | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_44cc7a08e080 | 聖なる日の祈り | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_5afceb364e0a | Future flight | R | R（暂定） | R | R | R | 日本 无／AMQ 无 |
| aqours_b83a024ae647 | ホップ・ステップ・ワーイ！ | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_575cc8613c3b | Thank you, FRIENDS!! | R | R（暂定） | SSR | SSR | SSR | 日本 无／AMQ 无 |
| aqours_7cd93c27f1ca | No.10 | R | R（暂定） | SSR | SSR | SSR | 日本 无／AMQ 无 |
| aqours_60f7088a3b4d | ハジマリロード | R | R（暂定） | R | R | R | 日本 无／AMQ 无 |
| aqours_610e98562123 | Marine Border Parasol | R | R（暂定） | R | R | R | 日本 无／AMQ 无 |
| aqours_0f8ce74e7c3e | 予測不可能Driving! | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| amq_51982 | 僕らの走ってきた道は… | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| amq_51988 | 逃走迷走メビウスループ | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| amq_51986 | Hop? Stop? Nonstop! | SR | SR | SSR | SSR | SSR | 日本 无／AMQ SR |
| amq_51985 | Brightest Melody | R | R | SSR | SSR | SSR | 日本 无／AMQ R |
| amq_51983 | Next SPARKLING!! | SR | SR | SSR | SSR | SSR | 日本 无／AMQ SR |
| aqours_477c4e7ac061 | i-n-g, I TRY!! | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| aqours_1095ad6f8f7c | Jump up HIGH!! | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_1b7c5e7e1537 | 冒険Type A, B, C!! | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| amq_64839 | 未体験HORIZON | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| aqours_a023fb1b8da6 | Deep Resonance | R | R（暂定） | SSR | SSR | SSR | 日本 无／AMQ 无 |
| aqours_de39e909fc47 | Dance with Minotaurus | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_259796c1e634 | KOKORO Magic "A to Z" | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_c83e9c5db1e4 | Wake up, Challenger!! | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_a0feb2be2173 | Fantastic Departure! | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| aqours_331960d17924 | Aqours Pirates Desire | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_581631837ff5 | JIMO-AI Dash! | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_6398b5a6fad3 | キモチもユメも一緒だね！ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| aqours_664679f60d4b | 涙が雪になる前に | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| aqours_3e78587a549a | Misty Frosty Love | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| aqours_0b7ac616369a | Party! Party! PaPaPaParty! | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| aqours_916c548bdb82 | 涙× | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_92e28aacee02 | smile smile ship Start! | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| aqours_1d0f3d442dda | 心の羽よ君へ飛んでけ！ | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_b51737162daa | DREAMY COLOR | R | R（暂定） | SSR | SSR | SSR | 日本 无／AMQ 无 |
| amq_67726 | KU-RU-KU-RU Cruller! | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| aqours_108d13a4d53a | SUKI for you, DREAM for you! | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| aqours_314112e1167a | not ALONE not HITORI | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| aqours_192b6a3f8003 | GEMSTONE "DE‐A‐I" | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_a98cd695c99e | なんどだって約束！ | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_ee78e4780edd | ユメ+ミライ＝無限大 | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_a1490ca235e7 | BANZAI! digital trippers | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_6c382da56984 | KA-GA-YA-KI-RA-RI-RA | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_32dd6226d2ae | SORA, FUJI, SUNSHINE! | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| amq_74513 | 幻日ミステリウム | SSR | SSR | — | SSR | SSR | 日本 无／AMQ SSR |
| aqours_b3edf7ec91b2 | GAME ON！ | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| amq_74512 | キミノタメボクノタメ | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| aqours_fc41478c4e92 | SILENT PAIN | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| aqours_ff7b93126292 | Deep Blue | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_88decdc7b3df | SAKURA-saku KOKORO-saku | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_53cb03ddb5e4 | 僕らの海でまた会おう | R | R（暂定） | SSR | SSR | SSR | 日本 无／AMQ 无 |
| aqours_aa7ccaa34f08 | 永久hours | R | R（暂定） | UR | UR | UR | 日本 无／AMQ 无 |
| aqours_444b32dbabaa | 僕らの旅は終わらない | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_8f12fe901758 | One More Sunshine Story | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| aqours_fca8752aad55 | Pianoforte Monologue | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| aqours_fea7acf81649 | さかなかなんだか？ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| aqours_8ac1fbfbf261 | WHITE FIRST LOVE | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| aqours_63b39fcf9846 | Beginner's Sailing | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| aqours_3567225dc3ca | in this unstable world | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| aqours_5a53f7b81f4b | おやすみなさん！ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| aqours_bc9737320263 | New winding road | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| aqours_c266c9306269 | RED GEM WINK | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_9e587d0ea94c | THE IDOLM@STER | R | R（暂定） | LR | LR | LR | 日本 无／AMQ 无 |
| imas765_53fb5403380d | GO MY WAY!! | R | R（暂定） | SSR | SSR | SSR | 日本 无／AMQ 无 |
| imas765_25ab0f4fa48b | i | R | R（暂定） | SSR | SSR | SSR | 日本 无／AMQ 无 |
| amq_20569 | 空 | R | R | SR | SR | SR | 日本 无／AMQ R |
| imas765_1b87a0a5ef61 | shiny smile | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| imas765_984e6d1dd4e4 | Colorful Days | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_901bfe852a43 | L・O・B・M | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| amq_20563 | MEGARE! | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| amq_20549 | The world is all one !! | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| amq_20547 | READY!! | SSR | SSR | UR | UR | UR | 日本 无／AMQ SSR |
| amq_20548 | CHANGE!!!! | SSR | SSR | — | SSR | SSR | 日本 无／AMQ SSR |
| amq_20589 | 自分REST@RT | SR | SR | UR | UR | UR | 日本 无／AMQ SR |
| amq_38916 | 私たちはずっと…でしょう | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| amq_51834 | MUSIC♪ | R | R | SR | SR | SR | 日本 无／AMQ R |
| imas765_d7e8aeaaeee3 | 団結2010 | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_165aa6ed1d28 | 魔法をかけて！ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_9deef2626673 | ポジティブ！ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_b53d5e6d1f76 | 太陽のジェラシー | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| imas765_34c43c70b709 | おはよう！！朝ご飯 | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_f76260c7dd97 | First Stage | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_c2ebd1590bbf | Here we go!! | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_a94ef97932df | 神さまのBirthday | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_a9ffa93cdc60 | My Best Friend | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_5d1cbc5aa099 | 私はアイドル♥ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| amq_20594 | キラメキラリ | SR | SR | SSR | SSR | SSR | 日本 无／AMQ SR |
| imas765_8aeab9f9d322 | スタ→トスタ→ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_38644ccd562a | Kosmos, Cosmos | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| imas765_9d32c668f7c2 | バレンタイン | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_52e1fb2e2850 | Do-Dai | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| amq_20584 | 花 | N | N | R | R | R | 日本 无／AMQ N |
| amq_20609 | 乙女よ大志を抱け！！ | R | R | SSR | SSR | SSR | 日本 无／AMQ R |
| amq_20582 | フラワーガール | N | N | — | N | N | 日本 无／AMQ N |
| amq_20560 | ショッキングな彼 | N | N | — | N | N | 日本 无／AMQ N |
| imas765_8ddd92d57476 | リゾラ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| amq_20580 | あったかな雪 | N | N | — | N | N | 日本 无／AMQ N |
| amq_20593 | キミはメロディ | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| amq_20559 | START!! | R | R | SR | SR | SR | 日本 无／AMQ R |
| imas765_cd73b9056ee5 | 何度も言えるよ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_955610a903e8 | ジェミー | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_eec8200cfe50 | ラ♥ブ♥リ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| amq_20591 | 神SUMMER!! | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| amq_20564 | Brand New Day! | R | R | SR | SR | SR | 日本 无／AMQ R |
| amq_20565 | チアリングレター | N | N | — | N | N | 日本 无／AMQ N |
| amq_20604 | 七彩ボタン | R | R | SR | SR | SR | 日本 无／AMQ R |
| amq_51838 | ビジョナリー | N | N | — | N | N | 日本 无／AMQ N |
| imas765_a3bfa499766d | 9:02pm | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_f233e3ab5bde | エージェント夜を往く | R | R（暂定） | SSR | SSR | SSR | 日本 无／AMQ 无 |
| imas765_e491aee466da | 蒼い鳥 | R | R（暂定） | SSR | SSR | SSR | 日本 无／AMQ 无 |
| imas765_8464f70e600c | relations | R | R（暂定） | SSR | SSR | SSR | 日本 无／AMQ 无 |
| imas765_124cd95a75e7 | I Want | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| amq_20600 | 迷走Mind | R | R | SR | SR | SR | 日本 无／AMQ R |
| imas765_7e06d2a704b9 | 目が逢う瞬間 | R | R（暂定） | SSR | SSR | SSR | 日本 无／AMQ 无 |
| imas765_a13dd45d3cbf | inferno | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| imas765_67ca58efa5ec | オーバーマスター | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| imas765_061eaaee0b10 | KisS | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| imas765_6dbfff52cdd2 | ゲンキトリッパー | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_10b5fd5518c2 | livE | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| amq_20557 | 黎明スターライン | R | R | — | R | R | 日本 无／AMQ R |
| amq_20579 | arcadia | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| imas765_90e25495b1ed | Next Life | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| imas765_9cd3f82d22da | Mythmaker | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_d7f5d6688a32 | 光 | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| amq_20619 | TRIAL DANCE | N | N | — | N | N | 日本 无／AMQ N |
| imas765_d8003e1147a4 | Day of the future | R | R（暂定） | SSR | SSR | SSR | 日本 无／AMQ 无 |
| imas765_141bf4e64700 | tear | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| amq_20567 | 風花 | N | N | — | N | N | 日本 无／AMQ N |
| amq_20615 | SMOKY THRILL | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| imas765_5c8aa278a79b | チクタク | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_8cf79cd544b5 | おとなのはじまり | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_e45c318ac406 | I'm so free! | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| amq_20598 | マリオネットの心 | R | R | SR | SR | SR | 日本 无／AMQ R |
| imas765_e21f1b6a32d8 | 見つめて | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_a2fc14cf3366 | Honey Heartbeat | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_7ee581a2f17c | Little Match Girl | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| amq_51836 | edeN | N | N | SSR | SSR | SSR | 日本 无／AMQ N |
| imas765_216d75c2fbbe | 思い出をありがとう | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_d55cbdcc07f9 | まっすぐ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| amq_20583 | ふるふるフューチャー☆ | R | R | — | R | R | 日本 无／AMQ R |
| amq_20618 | 隣に… | N | N | SR | SR | SR | 日本 无／AMQ N |
| imas765_1d22e2752d98 | フタリの記憶 | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| amq_20588 | いっぱいいっぱい | R | R | — | R | R | 日本 无／AMQ R |
| imas765_b1c819f59f9a | メリー | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| imas765_1c1be1b89528 | いっしょ | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| imas765_6479789716d5 | YES♪ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_cfef8add4215 | my song | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| imas765_1e48f718fe67 | サニー | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| imas765_35251fbb0555 | シャララ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| amq_20577 | ALRIGHT* | N | N | SR | SR | SR | 日本 无／AMQ N |
| amq_20590 | 自転車 | R | R | — | R | R | 日本 无／AMQ R |
| imas765_4f08978b88c0 | Large Size Party | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_f09a6ee995d4 | チェリー | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_35eda2d57a3c | またね | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| amq_20620 | 笑って！ | N | N | — | N | N | 日本 无／AMQ N |
| amq_20605 | 眠り姫 | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| amq_20614 | スマイル体操 | R | R | — | R | R | 日本 无／AMQ R |
| imas765_8527f26056d1 | DIAMOND | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| imas765_28701eee361b | YOU往MY進！ | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| imas765_aeff180e5ea1 | LOVEオーダーメイド | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| amq_20553 | MOONY | R | R | — | R | R | 日本 无／AMQ R |
| imas765_7b00920ac621 | 約束 | R | R（暂定） | SSR | SSR | SSR | 日本 无／AMQ 无 |
| million_a4665f00eaea | 透明なプロローグ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_b413a72ba8b6 | トキメキの音符になって | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_054af3fa1d7a | Maria Trap | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_8ede83ac499f | Precious Grain | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_62d442c88a02 | Legend Girls!! | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_d7fe5ccea9d8 | アフタースクールパーリータイム | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_29e9bb99909e | 朝焼けのクレッシェンド | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_f32574872826 | ライアー・ルージュ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_561fc375aca7 | Blue Symphony | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| million_d486d573ecb4 | 微笑み日和 | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_5d7bac69fc5e | POKER POKER | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_1d9619fbf91b | Be My Boy | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_2a515fd8f11d | Sentimental Venus | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_a5c012c7e2f3 | 恋のLesson初級編 | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| million_0315d36a86c6 | FIND YOUR WIND！ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_026760d5b3dd | 流星群 | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| million_6316f159ed54 | Marionetteは眠らない | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| million_396e77428c85 | マイペース☆マイウェイ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_f7ee418ce188 | 君想いBirthday | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_b518cbe7a800 | ちいさな恋の足音 | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_7c95a3033753 | カワラナイモノ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_52767a42761e | ホップ♪ステップ♪レインボウ♪ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_7bbc4d8bd4c8 | グッデイ・サンシャイン！ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_ca2a0a60d0a8 | オリジナル声になって | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_a1c2979671c0 | Good-Sleep, Baby♡ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_428078c85dd1 | Helloコンチェルト | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_3b9bed5619e5 | スマイルいちばん | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_976cfbe2f019 | あのね、聞いてほしいことがあるんだ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| amq_76425 | チョー↑元気Show☆アイドルch@ng! | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| amq_76426 | フェスタ・イルミネーション | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| million_275f3c5af595 | ココロ☆エクササイズ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_2f96a132cb51 | ハッピ～ エフェクト！ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_4b192f8252d2 | 瞳の中のシリウス | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_3ef73a60a5e6 | 想いはCarnaval | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_824fa4466815 | Get My Shinin’ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_258385f1e457 | Fu-Wa-Du-Wa | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_c8b97dbe2036 | IMPRESSION→LOCOMOTION！ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_cba20a485b19 | 恋心マスカレード | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_a2d13c29409f | デコレーション・ドリ～ミンッ♪ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_6276ecd0d955 | ココロがかえる場所 | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_ba5efb10186b | Heart♡・デイズ・Night☆ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_14b4ffa38bbb | dear... | R | R（暂定） | SR | SR | SR | 日本 无／AMQ 无 |
| million_9819b301843b | ビギナーズ☆ストライク | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| million_102dab4aeff5 | Bigバルーン◎ | R | R（暂定） | — | R | R | 日本 无／AMQ 无 |
| amq_75608 | Rat A Tat!!! | SR | SR | SSR | SSR | SSR | 日本 无／AMQ SR |
| amq_76110 | Star Impression | N | N | — | N | N | 日本 无／AMQ N |
| amq_76109 | 海風とカスタネット | N | N | — | N | N | 日本 无／AMQ N |
| amq_76423 | オレンジノキオク | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| amq_76105 | catch my feeling | SR | SR | — | SR | SR | 日本 无／AMQ SR |
| amq_76424 | バトンタッチ | R | R | — | R | R | 日本 无／AMQ R |
