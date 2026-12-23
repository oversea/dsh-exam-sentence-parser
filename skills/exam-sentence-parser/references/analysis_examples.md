# 分析样例

以下样例展示输出粒度。实际分析时按 `assets/sentence_analysis_template.md` 组织。

## 例 1：是字检验（展示默认输出形态）

**原句**：`I sent her a letter.`

**成分配色标注（英文 + 对应译文，默认输出，按宿主能力自动降级）**：

<span style="background-color:#FFF2B8">I</span> <span style="background-color:#FFB0B0">sent</span> <span style="background-color:#BFE3FF">her</span> <span style="background-color:#BFE3FF">a letter</span>.

<span style="background-color:#FFF2B8">我</span><span style="background-color:#FFB0B0">寄了</span><span style="background-color:#BFE3FF">一封信</span><span style="background-color:#BFE3FF">给她</span>。

**图例（两句共用，只列本句出现成分）**：■ S 主语 #FFF2B8｜■ V 谓语 #FFB0B0｜■ O 宾语(含 IO/DO) #BFE3FF（英文 IO 在 DO 前，中文 DO 在 IO 前，按语义成分对应同色；L0 卡片内不写 hex）

**骨架速览**：SVOO

**参考译文（纯文本）**：我寄了一封信给她。

**详细句法分析（按需输出，用户要求拆解／依据时追加）**：

**整体判断**：主谓宾宾（S + V + IO + DO），不是主谓宾补。

| 片段 | 成分 | 担当者 | 依据 |
|---|---|---|---|
| I | S | 代词 | 动作发出者 |
| sent | V | 限定动词词组 | 过去式谓语动词 |
| her | IO | 代词，名词性 | 间接宾语 |
| a letter | DO | 名词短语，名词性 | 直接宾语 |

**判断依据**：在 her 与 a letter 之间加「是」→「她是一封信」不成立，排除宾补。间接宾语不能脱离直接宾语单独存在，此处直接宾语为 a letter。

---

## 例 1b：L3 降级输出形态（不支持配色：先整句，后对齐表）

**完整英文原句**：I sent her a letter.

**完整参考译文**：我寄了一封信给她。

**英中同标签成分对齐表**：

| 成分标签 | 英文片段 | 对应译文片段 |
|---|---|---|
| S 主语 | I | 我 |
| V 谓语 | sent | 寄了 |
| IO/O 间接宾语 | her | 给她 |
| DO/O 直接宾语 | a letter | 一封信 |

**图例（两句共用，只列本句出现成分，保留 hex 便于升回彩色）**：■ S 主语 #FFF2B8｜■ V 谓语 #FFB0B0｜■ O 宾语(含 IO/DO) #BFE3FF

**骨架速览**：SVOO

> 要点：英文原句与参考译文先各自完整连续显示，不拆开；对齐表只在整句之后作为成分对照补充，绝不能跳过整句直接上表。此时默认四段中的「原句」与「参考译文（纯文本）」不再重复单列。

---

## 例 1c：L0 卡片式渲染形态（同位语从句 + 虚线边框）

卡片标题：`成分配色标注（英文 + 对应译文 · 默认输出）`

**原句**：<mark style="background:#FFF2B8;color:#1a1a1a;padding:2px 3px;border-radius:4px;">The evidence</mark> <mark style="background:#E8E8E8;color:#1a1a1a;padding:2px 3px;border-radius:4px;border:1px dashed #8c8c8c;">that animals have emotions</mark> <mark style="background:#FFB0B0;color:#1a1a1a;padding:2px 3px;border-radius:4px;">is growing</mark>.

**译文（同成分同色）**：<mark style="background:#E8E8E8;color:#1a1a1a;padding:2px 3px;border-radius:4px;border:1px dashed #8c8c8c;">动物拥有情感的</mark><mark style="background:#FFF2B8;color:#1a1a1a;padding:2px 3px;border-radius:4px;">证据</mark><mark style="background:#FFB0B0;color:#1a1a1a;padding:2px 3px;border-radius:4px;">正在不断增加</mark>。

**图例（两句共用）**：■ S 主语　■ V 谓语　■ 同位语从句（虚线）

**骨架速览**：SV（主语内嵌同位语从句）

**参考译文**：动物拥有情感的证据正在不断增加。

---

## 例 2：宾语后介词短语三看

**原句**：`The guard saw that dog in the street.`

**整体判断**：孤立看有三种可能，必须并列三种骨架与依据；无更多语境时不强行唯一化。

| 片段 | 成分 | 担当者 | 依据 |
|---|---|---|---|
| The guard | S | 名词短语 | 动作发出者 |
| saw | V | 限定动词词组 | 谓语动词 |
| that dog | O | 名词短语 | 宾语 |
| in the street | A／后置定语／C | 介词短语 | 三看待定 |

**三种解释**：

1. **SVA — 状语**：译入主谓之间「守卫在街上看到了那条狗」；位移法 → `In the street, the guard saw that dog.`
2. **SVO — 后置定语**：译「守卫看到了街上的那条狗」；介词不译，可改被动 `That dog in the street was seen by the guard.`（主干仍是 SVO）
3. **SVOC — 宾补**：加 that + be → `The guard saw that that dog was in the street.`；或嵌入 to be → `The guard saw that dog to be in the street.`

**输出要求**：三种解释及其骨架必须并列全部输出，说明「孤立地看三种解释都成立，须依语境判断」，不要强行唯一化。

---

## 例 3：定语从句 vs 同位语从句

**原句**：`The fact that he wrote a letter was known to us.`

**整体判断**：主语内含同位语从句；主句谓语为 was known。

| 片段 | 成分 | 担当者 | 依据 |
|---|---|---|---|
| The fact that he wrote a letter | S | 名词短语 | 主句主语 |
| The fact | 中心词 | 抽象名词 | 同位语的上位名词 |
| that he wrote a letter | 同位语从句 | that 从句 | fact 在从句中无位置可坐 |
| he | S（从句内部） | 代词 | 同位语从句内部主语 |
| wrote | V（从句内部） | 限定动词词组 | 同位语从句内部谓语，限定动词过去式 |
| a letter | O（从句内部） | 名词短语 | 同位语从句内部宾语，wrote 的承受者 |
| was known | V | 被动谓语词组 | 限定动词，被动语态无宾语 |
| to us | A | 介词短语 | 状语 |

**分句骨架**：同位语从句内部 SVO（he = S／wrote = V／a letter = O）；主句 SVA（The fact that he wrote a letter = S／was known = V／to us = A）。

**判断依据**：若把 that 从句判为定语从句，fact 应在从句中担当成分；但 he wrote a letter 结构完整，fact 无座位可坐，故为同位语从句。也可用 be 连接检验：`The fact was that he wrote a letter.`

---

## 例 4：名词化解码

**原句**：`The committee rejected his proposal in an abrupt way.`

**名词化对应**：`the committee's abrupt rejection of his proposal`

| 原句单位 | 名词化单位 | 解码依据 |
|---|---|---|
| rejected | rejection（中心词） | 谓语 ↔ 名词短语中心词 |
| committee | committee's（属格） | 代词/名词主格 → 属格 |
| in an abrupt way | abrupt（前置修饰语） | 状语副词/介词短语 → 修饰语 |
| his proposal | of his proposal（后置修饰语） | 宾语 → of 短语 |

**整体判断**：名词化后仍是主谓宾关系，但表面只剩名词短语；解码时还原成基本句型再分析。

---

## 例 5：存在句，不是倒装

**原句**：`There seems to be a gap in the evidence.`

| 片段 | 成分 | 担当者 | 依据 |
|---|---|---|---|
| There | 形式主语 | 存在句引导词 | 无实义，引出新信息 |
| seems to be | V | 半助动词 + 不定式 | 限定动词词组 |
| a gap | 实义主语 | 名词短语 | 被陈述存在的对象 |
| in the evidence | A／后置修饰语 | 介词短语 | 介词不译且直接修饰 a gap → 后置定语；作状语须译入主谓之间，此处不成立 |

**分句骨架**：存在句 There（形式 S）＋ seems to be（V）＋ a gap（实义 S）；in the evidence 作 a gap 的后置定语（介词不译、非状语），不另立 A。

**判断依据**：there be（或 there seems to be）提供全新信息，主体名词多为泛指；不要按倒装分析。存在句可去掉 there 改写成倒装句，但原句本身不是倒装句。in the evidence 按介词短语三看：介词不译且直接修饰 a gap → 后置定语，不作状语；状语须译入主谓之间，此处不成立。

**参考译文**：这项证据中似乎存在一处缺口。

---

## 例 6：局部倒装

**原句**：`Only after the trial did they notice the error.`

| 片段 | 成分 | 担当者 | 依据 |
|---|---|---|---|
| Only after the trial | A | 介词短语置句首 | only + 介词词组触发局部倒装 |
| did | V 的助动词 | 前置助动词 | 仅助动词提前 |
| they | S | 代词 | 主语在助动词后 |
| notice | V 主动词 | 动词原形 | 与 did 构成限定动词词组 |
| the error | O | 名词短语 | 宾语 |

**判断依据**：only + 介词词组置句首 → 局部倒装；若 not only 置句首且引导并列分句，则第一分句局部倒装。

---

## 例 7：介词 + that 从句位于句外 → 状语从句（勿判同位语）

**原句**：`The council justified the new fees on local shops on the grounds that in the long run it lowers every household's costs.`

**整体判断**：主句 SVO；`on the grounds that` 引导**原因状语从句**，不是同位语从句。

| 片段 | 成分 | 担当者 | 依据 |
|---|---|---|---|
| The council | S | 名词短语 | 动作发出者 |
| justified | V | 限定动词词组 | 谓语动词 |
| the new fees | O | 名词短语 | 宾语 |
| on local shops | 后置定语 | 介词短语 | 介词不译，修饰 the new fees |
| on the grounds that | 引导词 | 凝固短语 | 句末、表原因，非句内名词位置 |
| in the long run | A（从句内） | 介词短语 | 状语，可译入主谓之间 |
| it | S（从句内） | 代词 | 回指 the new fees |
| lowers | V（从句内） | 限定动词词组 | 从句谓语 |
| every household's costs | O（从句内） | 名词短语 | 从句宾语 |

**分句骨架**：主句 SVO（The council = S／justified = V／the new fees = O）；原因状语从句内部 SVO（it = S／lowers = V／every household's costs = O；in the long run = A，状语不进骨架）。

**判断依据**：先判位置与功能——`on the grounds that` 位于句末（句外）、去掉后主句 `The council justified the new fees` 结构完整、整体表原因，符合状语从句判据，到此为止。不要套用座位法：grounds 虽是名词，但它是凝固引导词的一部分，不是被从句解释的上位名词；「that 从句解释 grounds 内容、grounds 在从句中无座位」是**句内名词位置**才用的判据。本体系规则将 `on the grounds that` 列为原因引导词，作「因为」讲。同类：`in that`、`now that`、`given that`、`provided that`。

**参考译文**：委员会辩称，对本地商店加收新费用是合理的，因为从长远看这降低了每个家庭的开支。
