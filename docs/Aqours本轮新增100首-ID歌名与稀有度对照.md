# Aqours 本轮新增100首：ID、歌名与稀有度对照

覆盖第6批新增的全部100首歌曲。本表读取运行时磁盘文件，不改评级、不重新构建曲库。

## 读取结果

- 原始自动划分中，72首缺少辨识指标、暂定为R。
- songs.json 为59首设置了非空手工稀有度。
- 0首的配置应生效稀有度与当前构建值不同，已标为“待同步”；即使手工值与自动值相同，也会照实列出。

| 稀有度 | 原始自动划分 | 按 songs.json 应生效 | 当前构建值 |
|---|---|---|---|
| LR | 0 | 0 | 0 |
| UR | 3 | 5 | 5 |
| SSR | 14 | 23 | 23 |
| SR | 10 | 43 | 43 |
| R | 73 | 29 | 29 |
| N | 0 | 0 | 0 |

## 列的含义

- **原始自动稀有度／自动评级状态／原始辨识指标**：读取[Aqours新增核对报告](../data/reports/aqours-name-audit-20261212-100.json)，保留本轮最初导入时的自动划分；“暂定”只说明自动评级缺少指标，不代表手工指定的等级也是暂定。
- **songs.json手工值**：读取[歌曲覆盖配置](../data/overrides/songs.json)的 rating.manualRarity。“未设置”表示该字段不存在；null表示明确清除手工覆盖。原始rating覆盖对象及manualReason保存在[配套JSON](Aqours本轮新增100首-ID歌名与稀有度对照.json)。
- **按配置应生效**：对[最后构建的自动层](../data/catalog/automatic.json)应用当前songs.json后计算；manualRarity非null优先，否则使用autoRarity。表内同时注明手工覆盖、自动评级或自动暂定。
- **当前构建值**：直接读取[当前有效曲库](../data/catalog/catalog.json)的rating.effectiveRarity，代表现有构建数据中的实际值。与配置不一致不表示覆盖丢失，可能尚未重新构建。

本次仅生成对照文档。若后续决定应用覆盖，可运行曲库构建；之后执行 `node --import tsx scripts/report-aqours-rarities.ts` 更新本表。当前歌名以有效曲库为准，版本标签放在方括号中。

## 100首完整对照

| 歌曲 ID | 当前歌名 | 原始自动稀有度 | 自动评级状态 | 原始辨识指标 | songs.json 手工值 | 按配置应生效 | 当前构建值 | 一致性 |
|---|---|---|---|---|---|---|---|---|
| amq_34003 | 君のこころは輝いてるかい？ | SSR | 有指标 | 52% | UR | UR（手工覆盖） | UR | 一致 |
| aqours_9e105fa88994 | Step! ZERO to ONE | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_1378e2c6ad49 | Aqours☆HEROES | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| amq_51774 | 恋になりたいAQUARIUM | SR | 有指标 | 36% | SSR | SSR（手工覆盖） | SSR | 一致 |
| aqours_0e5e2b87a811 | 待ってて愛のうた | R | 暂定 | 无 | SSR | SSR（手工覆盖） | SSR | 一致 |
| aqours_af4daefe0e0d | 届かない星だとしても | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| amq_51773 | HAPPY PARTY TRAIN | SSR | 有指标 | 42% | 未设置 | SSR（自动评级） | SSR | 一致 |
| aqours_c8b800d6565a | SKY JOURNEY | R | 暂定 | 无 | R | R（手工覆盖） | R | 一致 |
| aqours_6d8e9ff2ae7c | 少女以上の恋がしたい | R | 暂定 | 无 | R | R（手工覆盖） | R | 一致 |
| amq_24200 | 青空Jumping Heart | UR | 有指标 | 61.5% | 未设置 | UR（自动评级） | UR | 一致 |
| amq_24203 | 決めたよHand in Hand | SSR | 有指标 | 48% | 未设置 | SSR（自动评级） | SSR | 一致 |
| amq_24202 | ダイスキだったらダイジョウブ！ | SSR | 有指标 | 38% | 未设置 | SSR（自动评级） | SSR | 一致 |
| amq_24209 | 夢で夜空を照らしたい | SSR | 有指标 | 38% | 未设置 | SSR（自动评级） | SSR | 一致 |
| amq_24204 | 未熟DREAMER | SSR | 有指标 | 39% | 未设置 | SSR（自动评级） | SSR | 一致 |
| amq_24206 | 想いよひとつになれ | SSR | 有指标 | 41% | 未设置 | SSR（自动评级） | SSR | 一致 |
| amq_24205 | MIRAI TICKET | SSR | 有指标 | 46% | 未设置 | SSR（自动评级） | SSR | 一致 |
| amq_24201 | ユメ語るよりユメ歌おう | UR | 有指标 | 60% | 未设置 | UR（自动评级） | UR | 一致 |
| aqours_db73e0d6cf89 | Pops heartで踊るんだもん！ | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_f0b4e5c246cb | Waku-Waku-Week! | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_365bb2825924 | Daydream Warrior | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_0230e600a46e | G線上のシンデレラ | R | 暂定 | 无 | R | R（手工覆盖） | R | 一致 |
| aqours_4c4b922ade69 | スリリング・ワンウェイ | R | 暂定 | 无 | R | R（手工覆盖） | R | 一致 |
| aqours_5f239344b9c0 | 太陽を追いかけろ！ | R | 暂定 | 无 | R | R（手工覆盖） | R | 一致 |
| amq_7651 | 未来の僕らは知ってるよ | SSR | 有指标 | 50% | 未设置 | SSR（自动评级） | SSR | 一致 |
| amq_34009 | MY舞☆TONIGHT | SSR | 有指标 | 47% | 未设置 | SSR（自动评级） | SSR | 一致 |
| amq_34008 | MIRACLE WAVE | SSR | 有指标 | 43% | 未设置 | SSR（自动评级） | SSR | 一致 |
| amq_34010 | 空も心も晴れるから［9人Ver］ | SR | 有指标 | 36% | 未设置 | SR（自动评级） | SR | 一致 |
| amq_36504 | WATER BLUE NEW WORLD | SSR | 有指标 | 40% | 未设置 | SSR（自动评级） | SSR | 一致 |
| amq_36505 | WONDERFUL STORIES | SSR | 有指标 | 43% | 未设置 | SSR（自动评级） | SSR | 一致 |
| amq_34002 | 勇気はどこに？君の胸に！ | UR | 有指标 | 58% | 未设置 | UR（自动评级） | UR | 一致 |
| amq_51987 | キセキヒカル | SR | 有指标 | 28% | 未设置 | SR（自动评级） | SR | 一致 |
| aqours_ce62e5db37c1 | Landing action Yeah!! | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_a67d5b9c0343 | ハミングフレンド | R | 暂定 | 无 | R | R（手工覆盖） | R | 一致 |
| aqours_6bfa23691a06 | サンシャインぴっかぴか音頭 | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_fa0bc5baaf55 | 君の瞳を巡る冒険 | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_ee082b478edd | “MY LIST” to you! | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_2e95458b458e | 夏への扉 Never end ver. | R | 暂定 | 无 | R | R（手工覆盖） | R | 一致 |
| aqours_33a5ac63c97c | 真夏は誰のモノ？ | R | 暂定 | 无 | R | R（手工覆盖） | R | 一致 |
| aqours_e856a0f66ec3 | 地元愛♡満タン☆サマーライフ | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_a9adb4e83efc | 夏の終わりの雨音が | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_ff48d677535d | ジングルベルがとまらない | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_44cc7a08e080 | 聖なる日の祈り | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_5afceb364e0a | Future flight | R | 暂定 | 无 | R | R（手工覆盖） | R | 一致 |
| aqours_b83a024ae647 | ホップ・ステップ・ワーイ！ | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_575cc8613c3b | Thank you, FRIENDS!! | R | 暂定 | 无 | SSR | SSR（手工覆盖） | SSR | 一致 |
| aqours_7cd93c27f1ca | No.10 | R | 暂定 | 无 | SSR | SSR（手工覆盖） | SSR | 一致 |
| aqours_60f7088a3b4d | ハジマリロード | R | 暂定 | 无 | R | R（手工覆盖） | R | 一致 |
| aqours_610e98562123 | Marine Border Parasol | R | 暂定 | 无 | R | R（手工覆盖） | R | 一致 |
| aqours_0f8ce74e7c3e | 予測不可能Driving! | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| amq_51982 | 僕らの走ってきた道は… | SR | 有指标 | 29% | 未设置 | SR（自动评级） | SR | 一致 |
| amq_51988 | 逃走迷走メビウスループ | SR | 有指标 | 27% | 未设置 | SR（自动评级） | SR | 一致 |
| amq_51986 | Hop? Stop? Nonstop! | SR | 有指标 | 29% | SSR | SSR（手工覆盖） | SSR | 一致 |
| amq_51985 | Brightest Melody | R | 有指标 | 25% | SSR | SSR（手工覆盖） | SSR | 一致 |
| amq_51983 | Next SPARKLING!! | SR | 有指标 | 28% | SSR | SSR（手工覆盖） | SSR | 一致 |
| aqours_477c4e7ac061 | i-n-g, I TRY!! | R | 暂定 | 无 | 未设置 | R（自动暂定） | R | 一致 |
| aqours_1095ad6f8f7c | Jump up HIGH!! | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_1b7c5e7e1537 | 冒険Type A, B, C!! | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| amq_64839 | 未体験HORIZON | SR | 有指标 | 35% | 未设置 | SR（自动评级） | SR | 一致 |
| aqours_a023fb1b8da6 | Deep Resonance | R | 暂定 | 无 | SSR | SSR（手工覆盖） | SSR | 一致 |
| aqours_de39e909fc47 | Dance with Minotaurus | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_259796c1e634 | KOKORO Magic "A to Z" | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_c83e9c5db1e4 | Wake up, Challenger!! | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_a0feb2be2173 | Fantastic Departure! | R | 暂定 | 无 | 未设置 | R（自动暂定） | R | 一致 |
| aqours_331960d17924 | Aqours Pirates Desire | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_581631837ff5 | JIMO-AI Dash! | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_6398b5a6fad3 | キモチもユメも一緒だね！ | R | 暂定 | 无 | 未设置 | R（自动暂定） | R | 一致 |
| aqours_664679f60d4b | 涙が雪になる前に | R | 暂定 | 无 | 未设置 | R（自动暂定） | R | 一致 |
| aqours_3e78587a549a | Misty Frosty Love | R | 暂定 | 无 | 未设置 | R（自动暂定） | R | 一致 |
| aqours_0b7ac616369a | Party! Party! PaPaPaParty! | R | 暂定 | 无 | 未设置 | R（自动暂定） | R | 一致 |
| aqours_916c548bdb82 | 涙× | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_92e28aacee02 | smile smile ship Start! | R | 暂定 | 无 | 未设置 | R（自动暂定） | R | 一致 |
| aqours_1d0f3d442dda | 心の羽よ君へ飛んでけ！ | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_b51737162daa | DREAMY COLOR | R | 暂定 | 无 | SSR | SSR（手工覆盖） | SSR | 一致 |
| amq_67726 | KU-RU-KU-RU Cruller! | SR | 有指标 | 29% | 未设置 | SR（自动评级） | SR | 一致 |
| aqours_108d13a4d53a | SUKI for you, DREAM for you! | R | 暂定 | 无 | 未设置 | R（自动暂定） | R | 一致 |
| aqours_314112e1167a | not ALONE not HITORI | R | 暂定 | 无 | 未设置 | R（自动暂定） | R | 一致 |
| aqours_192b6a3f8003 | GEMSTONE "DE‐A‐I" | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_a98cd695c99e | なんどだって約束！ | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_ee78e4780edd | ユメ+ミライ＝無限大 | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_a1490ca235e7 | BANZAI! digital trippers | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_6c382da56984 | KA-GA-YA-KI-RA-RI-RA | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_32dd6226d2ae | SORA, FUJI, SUNSHINE! | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| amq_74513 | 幻日ミステリウム | SSR | 有指标 | 48% | 未设置 | SSR（自动评级） | SSR | 一致 |
| aqours_b3edf7ec91b2 | GAME ON！ | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| amq_74512 | キミノタメボクノタメ | SR | 有指标 | 36% | 未设置 | SR（自动评级） | SR | 一致 |
| aqours_fc41478c4e92 | SILENT PAIN | R | 暂定 | 无 | 未设置 | R（自动暂定） | R | 一致 |
| aqours_ff7b93126292 | Deep Blue | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_88decdc7b3df | SAKURA-saku KOKORO-saku | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_53cb03ddb5e4 | 僕らの海でまた会おう | R | 暂定 | 无 | SSR | SSR（手工覆盖） | SSR | 一致 |
| aqours_aa7ccaa34f08 | 永久hours | R | 暂定 | 无 | UR | UR（手工覆盖） | UR | 一致 |
| aqours_444b32dbabaa | 僕らの旅は終わらない | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_8f12fe901758 | One More Sunshine Story［TVアニメ2期Blu-ray特典CD版］ | R | 暂定 | 无 | SR | SR（手工覆盖） | SR | 一致 |
| aqours_fca8752aad55 | Pianoforte Monologue［TVアニメ2期Blu-ray特典CD版］ | R | 暂定 | 无 | 未设置 | R（自动暂定） | R | 一致 |
| aqours_fea7acf81649 | さかなかなんだか？［TVアニメ2期Blu-ray特典CD版］ | R | 暂定 | 无 | 未设置 | R（自动暂定） | R | 一致 |
| aqours_8ac1fbfbf261 | WHITE FIRST LOVE［TVアニメ2期Blu-ray特典CD版］ | R | 暂定 | 无 | 未设置 | R（自动暂定） | R | 一致 |
| aqours_63b39fcf9846 | Beginner's Sailing［TVアニメ2期Blu-ray特典CD版］ | R | 暂定 | 无 | 未设置 | R（自动暂定） | R | 一致 |
| aqours_3567225dc3ca | in this unstable world［TVアニメ2期Blu-ray特典CD版］ | R | 暂定 | 无 | 未设置 | R（自动暂定） | R | 一致 |
| aqours_5a53f7b81f4b | おやすみなさん！［TVアニメ2期Blu-ray特典CD版］ | R | 暂定 | 无 | 未设置 | R（自动暂定） | R | 一致 |
| aqours_bc9737320263 | New winding road［TVアニメ2期Blu-ray特典CD版］ | R | 暂定 | 无 | 未设置 | R（自动暂定） | R | 一致 |
| aqours_c266c9306269 | RED GEM WINK［TVアニメ2期Blu-ray特典CD版］ | R | 暂定 | 无 | 未设置 | R（自动暂定） | R | 一致 |

## 配置与当前构建不一致的0首

| 歌曲 ID | 当前歌名 | 原始自动稀有度 | 自动评级状态 | 原始辨识指标 | songs.json 手工值 | 按配置应生效 | 当前构建值 | 一致性 |
|---|---|---|---|---|---|---|---|---|

