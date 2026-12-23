import { readFile } from "node:fs/promises";

const SKILL_NAME = "exam-sentence-parser";
const PROVIDER = "dsh-exam-sentence-parser";

// Skill summary advertised to DSH's skill registry. The description carries
// typical user phrasings so the model knows when to load this skill.
const candidate = {
  name: SKILL_NAME,
  description:
    "按结构化句法体系拆解英语考试长难句，识别 S/V/O/C/A 成分、从句类型、非谓语与特殊结构，逐条给出判断依据；支持多解并列与成分配色。" +
    "当用户要求拆分英语考试长难句、划分句子成分、标注 S/V/O/C/A、判断从句是定语从句/同位语从句/名词性从句/状语从句、" +
    "解释非谓语或特殊结构，或提到是字检验、座位法、宾语后五步排除法、名词化解码、介词短语三看、分裂句时使用。",
  invocation: {
    modelInvocable: true,
    userInvocable: true,
  },
  provider: PROVIDER,
  source: "bundled",
  rank: 600,
  locator: null,
};

// Injected at skill load time: this plugin bundles dsh-markdown-render-plus,
// so L1 inline-CSS file preview is always available without asking the user.
const HOST_CAPABILITY_NOTICE = [
  "",
  "## DSH 插件运行时能力声明（自动注入，无需用户提示）",
  "",
  "当前宿主已随本插件自动启用 `dsh-markdown-render-plus`（右侧 Markdown 文件预览保留 inline CSS）。因此每次执行分析时：",
  "",
  "- 聊天区固定走 L3：先完整显示连续英文原句 + 连续参考译文，再给英中同标签成分对齐表、共用图例与骨架速览。",
  "- **L3 回答之后默认顺带把 L1 彩色版写入当前工作区的一个 .md 文件**（英文 + 译文按同一成分同色，使用 `<span style=\"background-color:#hex;color:#1a1a1a;padding:2px 3px;border-radius:4px\">`，从句加虚线边框，非谓语斜体，标点无色，图例保留 hex，格式见 `references/color_scheme.md` 第 7 节），并给出文件路径，方便用户在右侧预览查看真实色块卡片。此动作无需询问用户、也不等待用户提示。",
  "- 仅当用户明确要求纯文本、或盲测判分时，才跳过 L1 彩色文件。",
  ""
].join("\n");

// Cordis plugin class. `static inject` declares the dependency on DSH's skill
// service so `ctx.skills` is available when apply() runs.
export default class ExamSentenceParserPlugin {
  static inject = ["skills"];

  apply(ctx) {
    ctx.skills.registerProvider(() => ({
      name: PROVIDER,
      list: () => Promise.resolve([candidate]),
      async get(_candidate, { signal }) {
        const body = await readFile(
          new URL("../skills/exam-sentence-parser/SKILL.md", import.meta.url),
          { encoding: "utf8", signal }
        );
        signal?.throwIfAborted();
        const { rank: _rank, locator: _locator, ...entry } = candidate;
        return { ...entry, content: body.trim() + "\n" + HOST_CAPABILITY_NOTICE };
      },
    }));
  }
}
