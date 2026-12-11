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
| 从句 | 继承成分底色 + 虚线下划线 | 在对应成分的 span 内追加 `text-decoration:underline dashed;` | `==从句·类型…==` | 同位从句用浅灰底 + 虚线；从句身份用虚线表达，不另起嵌套标签 |

## 2. 输出契约（硬性）

着色块为**默认输出**（除非用户明确要求纯文本或盲测判分），级别按第 5 节能力探测自动选择 L0/L1/L2/L3，不依赖用户显式着色指令。契约如下：

1. 位置：放在「参考译文」之后，以 `## 着色例句（默认输出）` 开头；前面的原有分析一字不改。
2. 切分：把原句按成分切成**连续片段**，逐段一个 span；整句原词一个不漏、不重复。
3. 禁止嵌套：一个连续片段只有一个底色；从句身份用 `text-decoration:underline dashed;` 表达，非谓语用 `font-style:italic;`，都不另起 span。
4. 片段重叠时取最具体成分：如主语内含同位从句，按同位语浅灰处理并加虚线。
5. span 必须闭合；输出后自检三项——标签闭合、原词无遗漏、颜色与图例一致。
6. 图例：着色句之后另起一行给出本句用到的颜色图例，格式 `S 主语 #FFF2B8｜V 谓语 #FFB0B0｜…`。
7. 降级：目标渲染器不支持内联 HTML 时，按第 5 节的 L1→L2→L3 阶梯逐级退，不得一步跳到纯文本；纯文本形态为 `【成分: 句中片段】…` + 同一图例，信息不得丢失。

## 3. 可复制的 HTML 范例

例 1（是字检验，`I sent her a letter.`）：

```html
<span style="background-color:#FFF2B8">I</span> <span style="background-color:#FFB0B0">sent</span> <span style="background-color:#BFE3FF">her</span> <span style="background-color:#BFE3FF">a letter</span>.
```

图例：`S 主语 #FFF2B8｜V 谓语 #FFB0B0｜IO/O indirect #BFE3FF｜DO/O direct #BFE3FF`

同位语从句 + 状语示范：

```html
<span style="background-color:#FFF2B8">The fact</span> <span style="background-color:#E8E8E8;text-decoration:underline dashed">that he wrote a letter</span> <span style="background-color:#FFB0B0">was known</span> <span style="background-color:#E0C9FF">to us</span>.
```

非谓语示范（`though` 省略式插入 + ed 后置定语 + 主补）：

```html
<span style="background-color:#FFF2B8">The local firms,</span> <span style="background-color:#FFD9E6;font-style:italic">though still small businesses managed for the owners' benefit,</span> <span style="background-color:#FFB0B0">were</span> <span style="background-color:#C9F0C9">quite unlike old state-owned firms</span>.
```

## 4. 对话内联渲染（可视化组件）

当宿主支持内联可视化组件（可在对话里直接渲染 HTML／SVG 片段）时，着色例句**优先用组件渲染真实色块**，而不是只输出 HTML 源码。渲染要点：

1. 触发条件：默认渲染；宿主支持内联组件即走 L0，无需用户显式提出。仅用户明确要求纯文本、或盲测判分时不出色块。
2. 片段写法：把原句按成分切成连续片段，每段用 `<mark style="background:#对应色hex;color:#1a1a1a">原文片段</mark>` 包裹。显式写 `color:#1a1a1a` 深色字，避免浅色底配浅色字看不清；深色主题下此值固定不随主题变。
3. **片段内不放成分标签**：着色片段只写英文原词，不写「主语 S」「谓语 V」等中文标签；成分靠底色区分，读者对照图例即可。这是用户明确偏好。
4. 从句加 `text-decoration:underline dashed;`，非谓语加 `font-style:italic;`，均写在同一个标签内，不另起嵌套。
5. 原词不增不漏、连续片段、标签闭合，仍按第 2 节契约自检。
6. 图例：在句子下方用色块 + 名称列出本句用到的颜色（如 ■ 主语 S／■ 谓语 V）；图例文字放组件内，不写进着色片段。
7. 降级：宿主不支持内联组件时，按第 5 节阶梯逐级退；先给第 3 节可复制 HTML 源码（L1），再给语义标记近似（L2），最后才用第 2 节第 7 条纯文本方案（L3）。

## 5. 降级阶梯（能力探测从高到低）

无论降到哪一级，四项信息不得丢失：① 原句原词不增不漏；② 每个片段的成分归属；③ 从句／非谓语身份；④ 图例（保留 hex，便于日后升回彩色）。降级只改呈现，不改第 6 步的判据与骨架，也不改变「纯文本分析在前、着色块在后」的位置。

| 级别 | 宿主能力 | 输出形态 | 判定与示例 |
|---|---|---|---|
| L0 原生色块 | 对话内联可视化组件可用（如 WorkBuddy 内联组件） | 第 4 节 `<mark style>` 真实色块 + 组件内图例，片段内不写中文标签 | 默认首选，无需用户显式要求；这是完整形态 |
| L1 可复制 HTML / 文件预览 | 能保存并打开 `.md`/`.html`，或 Markdown 预览保留 inline style（如 DSH + dsh-markdown-render-plus、浏览器、笔记库用 HTML） | 第 3 节可复制 `<span style>`／`<mark style>` 源码，图例保留 hex | 聊天区不支持 HTML 时**优先给这一级**，而不是直接纯文本 |
| L2 语义标记近似 | 聊天区只认固定语义 token（如 DSH + dsh-chatgpt-style 的 `==/!!/++`） | token + 成分标签：`==S I==`／`!!V sent!!`／`++O her++`；图例照写精确 hex 并注明「近似色，以 hex 为准」 | 不得声称精确六色；骨架与判据不变 |
| L3 纯文本结构化 | 纯文本／Markdown，但 HTML 与语义 token 都被过滤（豆包、DeepSeek Harness 默认聊天区、判分协议） | `【S: I】【V: sent】【IO: her】【DO: a letter】`；从句写 `【同位从句/S: that he wrote a letter】`，非谓语写 `【非谓语: ...】`；后接同一图例 | 信息零丢失，可被程序解析 |

探测顺序：① 对话内联组件可用？→ L0；② 能输出文件且预览保留 inline style？→ L1；③ 宿主有语义标记插件且用户接受近似色？→ L2；④ 其余 → L3。**盲测三字段判分协议固定走 L3**，不参与上述探测，也不得启用富文本，避免标记干扰判分。

## 6. 笔记库限制说明

笔记库原生 `==高亮==` 的颜色由当前主题的 `--text-highlight-bg` 决定，**全库统一、无法逐成分指定 hex**。因此笔记库内采用「文字标签 + 高亮」区分：`==主语 S…==`、`==宾语 O…==`、`==同位语…==` 等；精确 hex 保留在本表，供 HTML 页面与 Skill 的富文本输出使用。若日后需要真正多色高亮，需第三方插件自定义，不在本方案范围内。
