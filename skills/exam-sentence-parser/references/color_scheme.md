# 例句成分配色方案（附加可视化）

> 本文件是配色的**唯一权威**。SKILL.md、输出模板、分析样例、笔记库中的配色均为本表的引用或复制，修改配色必须先改本文件再同步各处。
> 配色按**词性／名词性分组**记忆：名词性成分（S/O）用浅黄／浅蓝；副词性（A）用浅紫；形容词性（C／定语）用浅绿；谓语浅红；非谓语浅粉＋斜体；同位语浅灰。

## 1. 配色对照表

| 成分 | 底色 hex | HTML span 片段 | 笔记写法 | 备注 |
|---|---|---|---|---|
| S 主语（名词性） | `#FFF2B8` 浅黄 | `<span style="background-color:#FFF2B8">…</span>` | `==主语 S…==` | 主干起点 |
| O 宾语（含 IO/DO，名词性） | `#BFE3FF` 浅蓝 | `<span style="background-color:#BFE3FF">…</span>` | `==宾语 O…==` | IO/DO 共用浅蓝，图例文字区分间接／直接宾语 |
| A 状语（副词性） | `#E0C9FF` 浅紫 | `<span style="background-color:#E0C9FF">…</span>` | `==状语 A…==` | 副词、介词短语、不定式、分词短语等 |
| C 补语（形容词性） | `#C9F0C9` 浅绿 | `<span style="background-color:#C9F0C9">…</span>` | `==补语 C…==` | 主补／宾补 |
| 定语／后置定语（形容词性） | `#C9F0C9` 浅绿 | `<span style="background-color:#C9F0C9">…</span>` | `==定语…==` | 与补语共用浅绿，凭成分标签区分 |
| V 谓语 | `#FFB0B0` 浅红 | `<span style="background-color:#FFB0B0">…</span>` | `==谓语 V…==` | 限定动词词组整体，暖色突出核心 |
| 非谓语 | `#FFD9E6` 浅粉 + 斜体 | `<span style="background-color:#FFD9E6;font-style:italic">…</span>` | `==非谓语…==` | 不定式／动名词／现在分词／过去分词 |
| 同位语／同位从句 | `#E8E8E8` 浅灰 | `<span style="background-color:#E8E8E8">…</span>` | `==同位语…==` | 抽象名词后的解释说明成分 |
| 从句 | 继承成分底色 + 虚线边框 | 在对应成分的 span 内追加 `border:1px dashed #8c8c8c;border-radius:4px;` | `==从句·类型…==` | 同位从句用浅灰底 + 虚线边框；从句身份用虚线框表达，不另起嵌套标签 |

## 2. 输出契约（硬性）

着色块为**默认主输出且置顶**（除非用户明确要求纯文本、只要译文或盲测判分），级别按第 5 节能力探测自动选择 L0/L1/L2/L3，不依赖用户显式着色指令。契约如下：

1. 位置：**L0 卡片式**时卡片顶部仅用「第 N 句」序号标识，不输出「成分配色标注……」长标题，卡片内依次给原句行、译文行、图例、骨架速览与参考译文（见第 4 节）；L1/L3 按模板给结构标题。详细句法分析均按需输出。
2. 切分：把英文原句按成分切成**连续片段**，逐段一个 span；整句原词一个不漏、不重复。
3. 禁止嵌套：一个连续片段只有一个底色；从句身份用 `border:1px dashed #8c8c8c;border-radius:4px;` 虚线边框表达，非谓语用 `font-style:italic;`，都不另起 span。
4. 片段重叠时取最具体成分：如主语内含同位从句，按同位语浅灰处理并加虚线。
5. 标签必须闭合；输出后自检三项——标签闭合、原词无遗漏、颜色与图例一致。
6. 图例：英中两句着色之后**共用一份图例**，**只列本句实际出现的成分**（不列全表），用色块小方块 + 名称，从句加「（虚线）」标注；L0 卡片内不写 hex，hex 以本表为准，L1/L3 保留 hex 便于升回彩色。
7. 降级：目标渲染器不支持内联 HTML 时，按第 5 节的 L1→L2→L3 阶梯逐级退；**L3 纯文本形态必须先完整显示英文原句与参考译文（连续整句、不拆开），再给英中同标签成分对齐表与同一图例**，信息不得丢失。

### 译文对应着色契约（与英文同色）

参考译文必须按**英文同一成分**着色，色值完全沿用第 1 节表，使读者凭颜色即可在英中之间对照：

1. **颜色一一对应**：英文中 S 的成分在译文中仍用 `#FFF2B8`，V 用 `#FFB0B0`，O 用 `#BFE3FF`，C／定语用 `#C9F0C9`，A 用 `#E0C9FF`，非谓语用 `#FFD9E6` + 斜体，同位语用 `#E8E8E8`，从句继承底色 + 虚线边框。
2. **允许语序重排**：中文译文常把状语、定语前置，按**语义成分**对应，不要求与英文片段逐词同序；同一成分在译文中拆成不连续片段时，各片段分别着色。
3. **覆盖完整**：译文全部文字（含标点）按连续片段切分，不重叠、不遗漏、标签闭合；译文措辞须与随后给出的纯文本参考译文一致。
4. **无对应译词不强行补色**：英文中的形式 it、关系词、不定式标记 to、助动词 do 等若在译文中没有对应字词，不另造片段；中文增译的衔接词（「而」「这」「其」）按所指成分着色，无明确归属时保持无色。
5. **从句与非谓语身份同步**：译文对应片段同样加虚线边框（从句）或斜体（非谓语），与英文保持一致。
6. **片段内不放成分标签**：中英文着色片段都只写原词／原句文字，不写「主语 S」「谓语 V」等中文标签，靠颜色对照共用图例。

## 3. 可复制的 HTML 范例

例 1（是字检验，`I sent her a letter.`）：

```html
<span style="background-color:#FFF2B8">I</span> <span style="background-color:#FFB0B0">sent</span> <span style="background-color:#BFE3FF">her</span> <span style="background-color:#BFE3FF">a letter</span>.
```

图例：`S 主语 #FFF2B8｜V 谓语 #FFB0B0｜IO/O indirect #BFE3FF｜DO/O direct #BFE3FF`

同位语从句 + 状语示范：

```html
<span style="background-color:#FFF2B8">The fact</span> <span style="background-color:#E8E8E8;border:1px dashed #8c8c8c;border-radius:4px">that he wrote a letter</span> <span style="background-color:#FFB0B0">was known</span> <span style="background-color:#E0C9FF">to us</span>.
```

非谓语示范（`though` 省略式插入 + ed 后置定语 + 主补）：

```html
<span style="background-color:#FFF2B8">The local firms,</span> <span style="background-color:#FFD9E6;font-style:italic">though still small businesses managed for the owners' benefit,</span> <span style="background-color:#FFB0B0">were</span> <span style="background-color:#C9F0C9">quite unlike old state-owned firms</span>.
```

**英中对应着色示范**（含状语前置重排）：

```html
英文：<span style="background-color:#FFF2B8">One</span> <span style="background-color:#FFB0B0">can give</span> <span style="background-color:#BFE3FF">unbiased opinions</span> <span style="background-color:#E0C9FF">only about things</span>.
译文：<span style="background-color:#E0C9FF">只有对那些事</span>，<span style="background-color:#FFF2B8">一个人</span><span style="background-color:#FFB0B0">才能给出</span><span style="background-color:#BFE3FF">不带偏见的意见</span>。
```

图例（两句共用）：`S 主语 #FFF2B8｜V 谓语 #FFB0B0｜O 宾语 #BFE3FF｜A 状语 #E0C9FF`（英文 A 后置、中文 A 前置，颜色一致）。

## 4. 对话内联渲染（可视化组件 · 卡片式）

当宿主支持内联可视化组件（可在对话里直接渲染 HTML／SVG 片段）时，着色例句**优先用组件渲染真实色块卡片**，而不是散着输出几行色块或 HTML 源码。卡片版式（用户确认的目标效果）：

1. 触发条件：默认渲染；宿主支持内联组件即走 L0，无需用户显式提出。仅用户明确要求纯文本、或盲测判分时不出色块。
2. **卡片结构**：一个带圆角边框的卡片整块呈现，从上到下依次为——
   - 顶部仅写 `第 N 句`（单句写「第 1 句」，多句按序编号），**不输出「成分配色标注……」长标题**，下方一条分隔线；
   - 行标签「原句」+ 英文着色句（标点无色、留在色块外）；
   - 行标签「译文（同成分同色）」+ 中文着色译文；
   - 行标签「图例（两句共用）：」+ **本句实际出现成分**的色块小方块 + 名称（从句标「（虚线）」），不列全表、不写 hex；
   - 再一条分隔线，下方依次给「骨架速览：…」与「参考译文：…」（纯文本一行）。
   卡片已含原句与纯文本参考译文，输出时不再单列「## 原句」「## 参考译文（纯文本）」标题段。
3. 片段写法：把**英文原句与参考译文分别**按成分切成连续片段，每段用 `<mark style="background:#对应色hex;color:#1a1a1a;padding:2px 3px;border-radius:4px;">原文片段</mark>` 包裹；译文成分颜色与英文一一对应。显式写 `color:#1a1a1a` 深色字，避免浅色底配浅色字看不清；深色主题下此值固定不随主题变。标点不加色块。
4. **片段内不放成分标签**：中英文着色片段都只写原词／译文文字，不写「主语 S」「谓语 V」等中文标签；成分靠底色区分，读者对照图例即可。这是用户明确偏好。
5. 从句加 `border:1px dashed #8c8c8c;`（**虚线边框**，不用下划线），非谓语加 `font-style:italic;`，均写在同一个标签内，不另起嵌套；英中两句同步。
6. 原词不增不漏、连续片段、标签闭合，仍按第 2 节契约（含译文对应着色契约）自检；图例只列本句出现的成分。
7. 降级：宿主不支持内联组件时，按第 5 节阶梯逐级退；先给第 3 节可复制 HTML 源码（L1），再给语义标记近似（L2），最后才用第 2 节第 7 条纯文本方案（L3）。

## 5. 降级阶梯（能力探测从高到低）

无论降到哪一级，四项信息不得丢失：① 英文原词不增不漏、译文文字完整；② 英中每个片段的成分归属一一对应；③ 从句／非谓语身份；④ 图例（保留 hex，便于日后升回彩色）。降级只改呈现，不改第 6 步的判据与骨架，也不改变「配色置顶、分析按需」的位置。

**L3 展示顺序（硬性）**：先「完整显示」——连续英文原句一行 + 连续参考译文一行，两句都不得拆成片段；再「拆解对照」——英中同标签成分对齐表；最后共用图例（保留 hex）。即「整句在前、对齐表在后」，绝不允许跳过整句直接输出分行表格。此时默认四段中的「原句」段与「参考译文（纯文本）」段不再重复单列，由 L3 整句区承担，随后直接接「骨架速览」。

| 级别 | 宿主能力 | 输出形态 | 判定与示例 |
|---|---|---|---|
| L0 原生色块 | 对话内联可视化组件可用（如 WorkBuddy 内联组件） | 第 4 节卡片式 `<mark style>` 真实色块：顶部「第 N 句」+ 原句行 + 译文行 + 按句精简图例 + 分隔线下骨架速览与参考译文，片段内不写中文标签，从句虚线边框 | 默认首选，无需用户显式要求；这是完整形态 |
| L1 可复制 HTML / 文件预览 | 能保存并打开 `.md`/`.html`，或 Markdown 预览保留 inline style（如 DSH + dsh-markdown-render-plus、浏览器、笔记库用 HTML） | 第 3 节可复制 `<span style>`／`<mark style>` 源码：英文 + 对应译文双行，图例保留 hex | 聊天区不支持 HTML 时**优先给这一级**，用户存成文件即可看彩色版；DSH web 的前置条件与彩色示例见第 7 节 |
| L2 语义标记近似 | 聊天区只认固定语义 token（如 DSH + dsh-chatgpt-style 的 `==/!!/++`） | token + 成分标签：`==S I==`／`!!V sent!!`／`++O her++`；图例照写精确 hex 并注明「近似色，以 hex 为准」 | **英中双语对应场景下不推荐**：token 仅三色，无法承载六色一一对应，易误导；应跳过 L2 直接走 L3 对齐表 |
| L3 整句 + 纯文本成分对齐表 | 纯文本／Markdown，HTML 与语义 token 都被过滤（豆包、DeepSeek Harness 默认聊天区、判分协议） | ① 完整英文原句一行；② 完整参考译文一行；③ 英中同标签成分对齐表，按成分分行列出对应片段，如 `| S 主语 | I | 我 |`、`| V 谓语 | sent | 寄了 |`、`| O 宾语 | her / a letter | 给她 / 一封信 |`；从句写 `【从句·类型: ...】`，非谓语写 `【非谓语: ...】`；④ 同一图例（保留 hex） | 先读整句把握全貌，再用表格行代替「颜色」实现英中对应，信息零丢失、可被程序解析 |

探测顺序：① 对话内联组件可用？→ L0；② 能输出文件且预览保留 inline style？→ L1；③ 宿主仅支持少数语义 token 且只需单语近似色？→ L2；④ 其余（**含所有英中双语对应需求**）→ L3 整句 + 成分对齐表。若用户愿意存文件，L1 优先于 L3，即使聊天区不能着色也不必退到纯文本。**DSH web 特则**：聊天区恒过滤 inline HTML，默认走 L3；若 `dsh-markdown-render-plus` 已启用，可在 L3 回答后顺带给一份「可保存为 `.md` 的 L1 彩色版」（样式见第 7 节），用户存成文件在右侧预览即可看到真实色块卡片。**DSH 插件版（dsh-exam-sentence-parser）已把渲染插件作为 npm 依赖自动安装，并在加载 Skill 时自动注入宿主能力声明，因此默认顺带输出 L1 彩色版 .md，无需用户提示，即插即用**。**盲测三字段判分协议固定走 L3**，不参与上述探测，也不得启用富文本，避免标记干扰判分；盲测按其三字段协议输出，不套用本表展示顺序。

## 6. 笔记库限制说明

笔记库原生 `==高亮==` 的颜色由当前主题的 `--text-highlight-bg` 决定，**全库统一、无法逐成分指定 hex**。因此笔记库内采用「文字标签 + 高亮」区分：`==主语 S…==`、`==宾语 O…==`、`==同位语…==` 等；精确 hex 保留在本表，供 HTML 页面与 Skill 的富文本输出使用。若日后需要真正多色高亮，需第三方插件自定义，不在本方案范围内。英中双语对照时，用 L3 成分对齐表代替颜色对应。

## 7. DSH web 彩色卡片前置条件与显示示例

DSH web 的聊天区由内置 `MarkdownText` 渲染，会把 `<span style>`／`<mark style>` 当字面文本显示，因此**对话区固定走 L3**（先整句 → 对齐表 → 图例 → 骨架）。要看到真正的彩色卡片，需同时满足三项前置条件：

1. 安装允许 inline CSS 的渲染插件 `dsh-markdown-render-plus`（npm `1.3.1`；安全策略允许 inline CSS，仅拦 `url()`／`@import`／`expression()`／`position:fixed`）：`dsh plugin --profile web add dsh-markdown-render-plus`。
2. 触发 `cordis.patch.yml` 热重载（轻触补丁文件或重启 web 端），插件面板显示「Markdown 渲染增强 · 启用」。
3. 把 L1 彩色版保存为 `.md` 文件，在 DSH web **右侧文件预览**打开。彩色只在右侧预览生效，聊天区不会因装了插件而变色。

**L1 彩色显示示例**（以下在支持 inline style 的预览中直接呈现真实色块；英文与译文按同一成分同色，片段内不放成分标签，从句虚线边框，非谓语斜体，标点无色）：

**第 1 句**（SVOO，英中语序重排）

原句：<span style="background-color:#FFF2B8;color:#1a1a1a;padding:2px 3px;border-radius:4px">I</span> <span style="background-color:#FFB0B0;color:#1a1a1a;padding:2px 3px;border-radius:4px">sent</span> <span style="background-color:#BFE3FF;color:#1a1a1a;padding:2px 3px;border-radius:4px">her</span> <span style="background-color:#BFE3FF;color:#1a1a1a;padding:2px 3px;border-radius:4px">a letter</span>.

译文（同成分同色）：<span style="background-color:#FFF2B8;color:#1a1a1a;padding:2px 3px;border-radius:4px">我</span><span style="background-color:#FFB0B0;color:#1a1a1a;padding:2px 3px;border-radius:4px">寄了</span><span style="background-color:#BFE3FF;color:#1a1a1a;padding:2px 3px;border-radius:4px">一封信</span><span style="background-color:#BFE3FF;color:#1a1a1a;padding:2px 3px;border-radius:4px">给她</span>。

图例（两句共用）：■ S 主语 #FFF2B8｜■ V 谓语 #FFB0B0｜■ O 宾语（IO/DO）#BFE3FF

**第 2 句**（同位语从句，浅灰底 + 虚线边框）

原句：<span style="background-color:#FFF2B8;color:#1a1a1a;padding:2px 3px;border-radius:4px">The evidence</span> <span style="background-color:#E8E8E8;color:#1a1a1a;padding:2px 3px;border-radius:4px;border:1px dashed #8c8c8c">that animals have emotions</span> <span style="background-color:#FFB0B0;color:#1a1a1a;padding:2px 3px;border-radius:4px">is growing</span>.

译文（同成分同色）：<span style="background-color:#E8E8E8;color:#1a1a1a;padding:2px 3px;border-radius:4px;border:1px dashed #8c8c8c">动物拥有情感的</span><span style="background-color:#FFF2B8;color:#1a1a1a;padding:2px 3px;border-radius:4px">证据</span><span style="background-color:#FFB0B0;color:#1a1a1a;padding:2px 3px;border-radius:4px">正在不断增加</span>。

图例（两句共用）：■ S 主语 #FFF2B8｜■ V 谓语 #FFB0B0｜■ 同位语从句 #E8E8E8（虚线边框）

**第 3 句**（非谓语，浅粉 + 斜体）

原句：<span style="background-color:#FFD9E6;color:#1a1a1a;padding:2px 3px;border-radius:4px;font-style:italic">Having finished the report,</span> <span style="background-color:#FFF2B8;color:#1a1a1a;padding:2px 3px;border-radius:4px">she</span> <span style="background-color:#FFB0B0;color:#1a1a1a;padding:2px 3px;border-radius:4px">left</span> <span style="background-color:#BFE3FF;color:#1a1a1a;padding:2px 3px;border-radius:4px">the office</span>.

译文（同成分同色）：<span style="background-color:#FFD9E6;color:#1a1a1a;padding:2px 3px;border-radius:4px;font-style:italic">写完报告后，</span><span style="background-color:#FFF2B8;color:#1a1a1a;padding:2px 3px;border-radius:4px">她</span><span style="background-color:#FFB0B0;color:#1a1a1a;padding:2px 3px;border-radius:4px">离开了</span><span style="background-color:#BFE3FF;color:#1a1a1a;padding:2px 3px;border-radius:4px">办公室</span>。

图例（两句共用）：■ 非谓语 #FFD9E6（斜体）｜■ S 主语 #FFF2B8｜■ V 谓语 #FFB0B0｜■ O 宾语 #BFE3FF

> 用户未装渲染插件、或只在聊天区阅读时，按第 5 节 L3「先整句、后对齐表」输出；已装插件时可在 L3 回答后附「可保存为 `.md` 的 L1 彩色版」，存成文件在右侧预览即可看到上述彩色效果。
