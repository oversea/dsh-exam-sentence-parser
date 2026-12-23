# L1 彩色预览示例（DSH web 右侧文件预览）

> 安装 `dsh-exam-sentence-parser` 后，渲染插件 `dsh-markdown-render-plus` 会自动启用。在 DSH web 右侧文件预览打开本文件，即可看到以下真实色块。
> 规则：英文与译文按同一成分同色；片段内不放成分标签；从句用虚线边框；非谓语用斜体；标点与连词无色；图例只列本句出现的成分。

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
