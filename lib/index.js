import { readFile } from "node:fs/promises";

const SKILL_NAME = "exam-sentence-parser";
const PROVIDER = "dsh-exam-sentence-parser";

// Skill summary advertised to DSH's skill registry. The description carries
// typical user phrasings so the model knows when to load this skill.
const candidate = {
  name: SKILL_NAME,
  description:
    "按结构化句法体系拆解考研英语长难句，识别 S/V/O/C/A 成分、从句类型、非谓语与特殊结构，逐条给出判断依据；支持多解并列与成分配色。" +
    "当用户要求拆分考研英语长难句、划分句子成分、标注 S/V/O/C/A、判断从句是定语从句/同位语从句/名词性从句/状语从句、" +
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
        return { ...entry, content: body.trim() };
      },
    }));
  }
}
