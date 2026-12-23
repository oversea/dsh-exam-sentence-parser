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

## 兼容性

适用于 `@deepseek-ai/dsh` `0.2.0-rc.2+`（含 0.2.1 / 0.2.2 / 0.2.3 系列）。插件通过 `ctx.skills.registerProvider` 注册技能，依赖 DSH 的 `skills` 服务。

## 合规

本插件发布的是合规版：表达层已重写，未收录原书中的逐字引文、行号、书名与人名；保留的是判定逻辑与方法本身。

## 许可证

MIT
