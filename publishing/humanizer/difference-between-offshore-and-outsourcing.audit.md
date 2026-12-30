# Humanizer audit: difference between offshore and outsourcing (2026-12-29)

Skill: Blader Humanizer, upstream commit a32f24407364c74c812b43c15926d638bee1e072.
Policy: plain-language-humanizer-2026-12-08.
Passes run in order: humanize -> audit -> final_fix.

## Scope read in full

Read the complete pre-edit markdown (`publishing/humanizer/difference-between-offshore-and-outsourcing.before.md`, 6,493 bytes) and the final article (`publishing/2026-12-29/difference-between-offshore-and-outsourcing.md`), from the H1 through References. All 9 exact Markdown headings were reviewed in order; `unreviewed_sections` is empty. The before file is the saved working draft from the earlier session, before this pass.

## Humanize findings

- Staged or vague opener: "Risk sits somewhere else." named no concrete idea. Rewrote it as "Risk lands in a different place." so the paragraph states what changes in plain words.
- Repeated sentence openings: the outsourcing skills paragraph started two sentences with "It". Changed the first to "Outsourcing can add skills fast." and used the natural contraction "doesn't" in the third sentence.
- Formal or wordy phrasing: "But outsourcing has a downside" became "But there's a downside to outsourcing." "gives you a lower cost base and less daily setup" became "can lower costs and cut daily setup." "spot and cut privacy risk" became "find and cut privacy risk." "are not real client results" became "aren't real client results."
- Unexplained abbreviations: first uses of BLS and NIST now spell out the Bureau of Labor Statistics and the National Institute of Standards and Technology before the short names. The full "U.S. Bureau of Labor Statistics" name remains in reference 3. No new facts or agencies were added; these expansions match the cited first-party sources.
- Kept the clear two-question frame (who does the job and where the job sits), the labeled illustrative cost example, the labeled made-up cases, and the internal shared services administration link unchanged.

## Audit check

- Paragraph shape: every body paragraph has at most three sentences under the rendered `Intl.Segmenter` rule. No paragraph exceeds three sentences.
- AI tells checked: no em dashes, curly quotes, forced triads, inflated significance claims, sales language, chatbot residue, or bold decoration beyond the required comparison table title. Headings keep the exact sheet outline.
- Facts preserved: IRS independent-contractor line [1], OCC third-party risk guidance [2], BLS September 2026 private-industry benefits figure of $14.22 per hour and 30.0% share [3], NIST voluntary Privacy Framework [4], the illustrative $50,000/$35,000/$20,000 made-up cost case, the three made-up case studies, and the internal link to https://offshoreadvantages.com/services/shared-services-administration are all kept.

## Final gate metrics

- Prose words: 986 (within the 950 to 1,450 word brief target; Markdown total 1,141 words).
- Sentences: 110. Average sentence length: 8.96 words.
- Estimated Flesch-Kincaid grade: 3.76. Sentences over 25 words: 0.
- Read the complete final article once more for clarity and plain-language voice after the edits.

## Post-render paragraph repair (2026-12-29)

- The rendered short-desktop audit for commit 735813a0f55d07fdc1ffe596d61195a52a254396 reported two body paragraphs over the three-sentence limit: the OCC third-party risk paragraph (4) and the BLS pay paragraph (4).
- Repaired by splitting the OCC paragraph into two paragraphs at the natural idea boundary between the rule for banks and the rule for other firms, keeping both [2] citations, and by changing "The U.S. Bureau of Labor Statistics (BLS)" to "The Bureau of Labor Statistics (BLS)" because the rendered segmenter splits on "U.S." The full agency name remains in reference 3.
- Rechecked every rendered body paragraph with the same `Intl.Segmenter` rule: 38 section paragraphs, 0 over three sentences. No headings, links, citation URLs, facts, keyword, or other articles changed. The final hash in the JSON report was regenerated after this edit.
