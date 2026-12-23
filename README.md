# dsh-exam-sentence-parser

考研长难句句法解析器 —— DeepSeek Harness (DSH) 插件。安装后，DSH 的技能注册表会多出一个名为 `exam-sentence-parser` 的技能，可被模型或用户调用。

## 安装

方式一（DSH 网页/桌面端）：插件市场搜索 `dsh-exam-sentence-parser`，点击安装。

方式二（CLI）：

```sh
dsh plugin --profile web add github:oversea/dsh-exam-sentence-parser
```

安装后首次运行会提示 **Agent skills awaiting approval**，执行审批后技能生效：

```sh
cd ~/.dsh/profiles/web && pnpm approve
```

## 触发方式

- 「拆分这句长难句并标注主干：The evidence that animals have emotions is growing.」
- 「判断这个从句是定语从句还是同位语从句，并说明依据。」
- 「把句子成分按颜色高亮，输出可复制的着色例句。」

## 能力

- 按结构化体系拆解 S/V/O/C/A，给出逐条判断依据。
- 判断定语从句、名词性从句、同位语从句、状语从句、非谓语与特殊结构。
- 体系明示多解时并列输出各解，规则强制一解时按一解输出。
- 着色按宿主能力默认输出，四级降级 L0 内联色块 → L1 HTML → L2 语义标记 → L3 纯文本；L3 先完整显示英文原句与参考译文，再给英中同标签成分对齐表与图例。

## 看到彩色卡片的前置条件（DSH web）

DSH web 的**聊天区**会把 `<span style>`／`<mark style>` 当字面文本显示，因此对话里固定走 **L3**：先完整显示英文原句与参考译文，再给英中同标签成分对齐表、共用图例与骨架速览。彩色卡片**不会**出现在聊天区。

要在 DSH web 里看到真正的彩色卡片，需同时满足三项前置条件：

1. 安装允许 inline CSS 的渲染插件 `dsh-markdown-render-plus`（npm `1.3.1`；安全策略允许 inline CSS，仅拦 `url()`／`@import`／`expression()`／`position:fixed`）：

   ```sh
   dsh plugin --profile web add dsh-markdown-render-plus
   ```

2. 触发 `cordis.patch.yml` 热重载（轻触补丁文件或重启 web 端），插件面板显示「**Markdown 渲染增强 · 启用**」。
3. 让本技能输出（或另存）一份 **L1 彩色版 `.md` 文件**，在 DSH web **右侧文件预览**打开。插件已启用时，技能可在 L3 回答后顺带给出可保存的 L1 彩色版。

### 彩色显示示例（L1 · 右侧预览实测效果）

以下片段在支持 inline style 的预览中直接呈现真实色块：英文与译文按同一成分同色，片段内不放成分标签，从句用虚线边框，非谓语用斜体，标点无色，图例只列本句出现的成分。

**第 1 句**（SVOO，英中语序重排）

原句：<span style="background-color:#FFF2B8;color:#1a1a1a;padding:2px 3px;border-radius:4px">I</span> <span style="background-color:#FFB0B0;color:#1a1a1a;padding:2px 3px;border-radius:4px">sent</span> <span style="background-color:#BFE3FF;color:#1a1a1a;padding:2px 3px;border-radius:4px">her</span> <span style="background-color:#BFE3FF;color:#1a1a1a;padding:2px 3px;border-radius:4px">a letter</span>.

译文（同成分同色）：<span style="background-color:#FFF2B8;color:#1a1a1a;padding:2px 3px;border-radius:4px">我</span><span style="background-color:#FFB0B0;color:#1a1a1a;padding:2px 3px;border-radius:4px">寄了</span><span style="background-color:#BFE3FF;color:#1a1a1a;padding:2px 3px;border-radius:4px">一封信</span><span style="background-color:#BFE3FF;color:#1a1a1a;padding:2px 3px;border-radius:4px">给她</span>。

图例（两句共用）：■ S 主语 #FFF2B8｜■ V 谓语 #FFB0B0｜■ O 宾语（IO/DO）#BFE3FF　**骨架**：SVOO

**第 2 句**（同位语从句，浅灰底 + 虚线边框）

原句：<span style="background-color:#FFF2B8;color:#1a1a1a;padding:2px 3px;border-radius:4px">The evidence</span> <span style="background-color:#E8E8E8;color:#1a1a1a;padding:2px 3px;border-radius:4px;border:1px dashed #8c8c8c">that animals have emotions</span> <span style="background-color:#FFB0B0;color:#1a1a1a;padding:2px 3px;border-radius:4px">is growing</span>.

译文（同成分同色）：<span style="background-color:#E8E8E8;color:#1a1a1a;padding:2px 3px;border-radius:4px;border:1px dashed #8c8c8c">动物拥有情感的</span><span style="background-color:#FFF2B8;color:#1a1a1a;padding:2px 3px;border-radius:4px">证据</span><span style="background-color:#FFB0B0;color:#1a1a1a;padding:2px 3px;border-radius:4px">正在不断增加</span>。

图例（两句共用）：■ S 主语 #FFF2B8｜■ V 谓语 #FFB0B0｜■ 同位语从句 #E8E8E8（虚线边框）　**骨架**：主句 SV；同位语从句内部 SVO

**第 3 句**（非谓语，浅粉 + 斜体）

原句：<span style="background-color:#FFD9E6;color:#1a1a1a;padding:2px 3px;border-radius:4px;font-style:italic">Having finished the report,</span> <span style="background-color:#FFF2B8;color:#1a1a1a;padding:2px 3px;border-radius:4px">she</span> <span style="background-color:#FFB0B0;color:#1a1a1a;padding:2px 3px;border-radius:4px">left</span> <span style="background-color:#BFE3FF;color:#1a1a1a;padding:2px 3px;border-radius:4px">the office</span>.

译文（同成分同色）：<span style="background-color:#FFD9E6;color:#1a1a1a;padding:2px 3px;border-radius:4px;font-style:italic">写完报告后，</span><span style="background-color:#FFF2B8;color:#1a1a1a;padding:2px 3px;border-radius:4px">她</span><span style="background-color:#FFB0B0;color:#1a1a1a;padding:2px 3px;border-radius:4px">离开了</span><span style="background-color:#BFE3FF;color:#1a1a1a;padding:2px 3px;border-radius:4px">办公室</span>。

图例（两句共用）：■ 非谓语 #FFD9E6（斜体）｜■ S 主语 #FFF2B8｜■ V 谓语 #FFB0B0｜■ O 宾语 #BFE3FF　**骨架**：SVO（非谓语作 A）

## 兼容性

适用于 `@deepseek-ai/dsh` `0.2.0-rc.2+`（含 0.2.1 / 0.2.2 / 0.2.3 系列）。插件通过 `ctx.skills.registerProvider` 注册技能，依赖 DSH 的 `skills` 服务。

## 合规

本插件发布的是合规版：表达层已重写，未收录原书中的逐字引文、行号、书名与人名；保留的是判定逻辑与方法本身。

## 许可证

MIT
