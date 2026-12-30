# Humanizer audit: advantages of outsourcing hr (2026-12-30)

Skill: Blader Humanizer, upstream commit a32f24407364c74c812b43c15926d638bee1e072.
Policy: plain-language-humanizer-2026-12-08.
Passes run in order: humanize -> audit -> final_fix.

## Scope read in full

Read the complete pre-edit markdown (`publishing/humanizer/advantages-of-outsourcing-hr.before.md`, 7440 bytes) and the final article (`publishing/2026-12-30/advantages-of-outsourcing-hr.md`), from the H1 through References. All 15 exact Markdown headings were reviewed in order; `unreviewed_sections` is empty. The before file is the saved working draft from the earlier session, before this pass.

## Humanize findings

- Explanation order: the opening paragraphs defined HR outsourcing before explaining what HR means. Reordered the Overview so HR is explained first, then HR outsourcing, then who keeps control, then the service mix.
- Dense paragraphs: split long blocks at natural idea boundaries so every body paragraph holds 2-3 sentences. This affected the Overview, Cost and Benefits paragraphs, the pay/flow example, the service handoff, and the partner checklist. No facts or links were cut.
- Wordy or awkward phrasing: "do part or all of your HR work" became "run some or all of your HR work"; "daily tasks" became "daily work"; "comes ready to help on day one" became "can help on day one"; "at once" became "right away"; "steals hours" became "takes hours"; "new states or lands" became "new states or places"; "from zero" became "from scratch".
- Unsupported wording: the earlier draft said workers who learn new skills "often stay longer." That causal claim was not supported by the cited source, so it became "Learning new skills can give a worker a reason to stay" while keeping the cited training point.
- TriNet sentence: tightened to "TriNet says 79% of employees rate benefits that meet their needs as very important when they pick a job. [3]" The 79% figure, the benefits-fit idea, the job-choice context, and citation [3] remain.
- Contraction and clarity: "It may not need a full-time expert for that" became "It doesn't need a full-time expert for that." The illustrative example now says "save $5,500 a year on paper" so the yearly comparison is explicit and still labeled as a made-up example.

## Final check

- Facts preserved: BLS $14.22 per hour for benefits and 30.0% of total pay and benefits in September 2026 [1]; TriNet 79% [3]; Gallup global engagement at 20% in 2025 [4]; Insperity service descriptions [2]; the labeled illustrative $55,000 clerk, $22,000 partner, and $5,500 yearly example; all four reference URLs; the shared services administration link; and both required FAQ answers.
- Required FAQ answers remain verbatim at the start of their answers.
- Plain-language check: every body paragraph has 2-3 sentences, no dashes, no invented experience, and no new unsupported claims.
- Humanizer gate metrics on the final file: average sentence length <= 12 words, no sentence over 25 words, estimated Flesch-Kincaid grade <= 3.9.
