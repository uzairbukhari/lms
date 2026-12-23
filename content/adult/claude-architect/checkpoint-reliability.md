---
title: Checkpoint: context and reliability
kind: checkpoint
summary: Thirteen questions in exam style on domain 5, with a few that go beyond.
minutes: 26
---
@objectives
- Recognise loss of context, of sources and of errors
- Choose proportionate measures

## The scenario

**Multi-agent research.** A coordinator directs four agents: web search, document analysis, synthesis and report. The results are reports with sources for decision-makers in a health authority. A mistake has consequences, and a missing source can make the whole report worthless.

Most faults in such a system are not wrong answers but **losses at handover**: a source, a date, a limitation, an error message.

:::pitfall The convincing report
A good language model writes a smooth report on thin evidence too. Fluency is no sign of coverage. So ask with every question: *would the reader notice what is missing?*
:::

:::reveal Warm up: in which three places can a source be lost?
When the search agent summarises without giving URLs. When the synthesis combines several findings into one sentence. When the report generator shortens. A fixed format that carries the source along protects all three.
:::

@quiz
? single: The document agent encounters a timeout. What does it return to the coordinator?
- [ ] An empty list marked "success" :: Swallows the error.
- [ ] Only "search unavailable" :: Too little for a decision.
- [x] Type of failure, what was attempted, partial results and alternatives :: The coordinator can decide.
- [ ] It throws an exception that ends the whole run, so that nobody relies on it :: Disproportionate.

? single: Two official statistics contradict each other. The document agent should:
- [ ] take the more recent one :: Decides without authority.
- [ ] stop and wait :: Blocks the rest.
- [x] report both with source and date, mark the conflict and complete its work :: The coordinator decides.
- [ ] leave out both :: Loses knowledge.

? single: The synthesis receives 80,000 tokens from three agents and overlooks findings in the middle. What is most effective?
- [ ] Use a model with an even larger window :: Attention, not space.
- [x] Overview of key findings at the top, clear headings, and structured and shorter deliveries :: Arranged for attention.
- [ ] "Read everything carefully" at the start of the prompt, together with a model that has a larger window :: Vague.
- [ ] Repeat the text twice :: Even more dilution.

? single: In the report it says "studies show that …" without sources, though the search agent had delivered URLs. Where do you intervene?
- [ ] At the report agent: have it search for a suitable source for each claim afterwards :: Reconstructs instead of preserving.
- [x] In the handover format: claim and source are inseparable, and the synthesis must keep them :: Cause.
- [ ] At the search agent: more URLs :: It delivered.
- [ ] Leave as is :: Worthless to the authority.

? single: "Vaccination rate 71 %" and "vaccination rate 78 %" are reported as a contradiction. One is from 2022, one from 2025. What is missing in the format?
- [ ] The number of pages :: No.
- [x] The date of the data :: Development and not contradiction.
- [ ] The author's name :: Useful, but not the cause.
- [ ] The language of the source :: No.

? single: A run with 40 parts crashes after 31. How do you continue best?
- [ ] From the beginning, for safety :: 31 parts for nothing.
- [ ] Resume the old conversation and let the coordinator recall what is missing :: Tool results may be incomplete.
- [x] Load the manifest of saved states and commission the nine missing parts :: Structured recovery.
- [ ] Deliver the 31 parts as complete :: Deceptive.

? single: In a support system, `get_customer` finds two people named A. Rahman. What happens?
- [ ] Take the one with the latest order :: A guess about identity.
- [x] Ask for another detail, such as postcode or order number :: Clarify, do not guess.
- [ ] Hand over at once :: Not yet necessary.
- [ ] Merge both :: No.

? single: Extraction: the model gives a confidence for each field. How do you make it usable?
- [ ] Set the threshold at 0.9 for every field, since a model that is that sure of itself is very rarely mistaken :: Arbitrary.
- [x] Compare with labelled cases to see how often values above a threshold are really right, and set thresholds by field :: Calibration.
- [ ] Average across all fields :: Hides weak ones.
- [ ] Ask the model to be more honest :: No.

? type: Overall accuracy 95 %: 900 of 1,000 documents are printed, with 98 % correct. The other 100 are handwritten. What per cent of these are correct?
= 68 | 68% | 68 %
> 950 correct in all, 882 of them printed, so 68 of 100 handwritten. The average conceals it.

? match: Match the loss to the protection
- exact amounts vanish in summaries => persistent block of facts
- sources vanish in synthesis => format with claim and source
- findings vanish in long sessions => scratchpad file
- failures vanish as empty lists => structured error message
> Four losses, four kinds of protection.

? multi: Which cases go to a person?
- [x] An explicit request for one :: Always.
- [x] The policy says nothing about the case :: A gap.
- [x] An irreversible action above the limit :: Approval.
- [ ] Every message with an exclamation mark :: Mood is not a criterion.
- [ ] Every case in which the model writes "probably" :: Language is not a signal.

? single: (Beyond) The system prompt holds 120,000 tokens of guidelines, and the date is written in the first line. The cache is never read. Why?
- [ ] 120,000 tokens are too many :: No.
- [x] The date changes the prefix; with a daily date the cache is lost once a day, with a time in every request :: Variable things belong at the end.
- [ ] Guidelines cannot be cached :: They can.
- [ ] The cache has to be paid for in advance :: No.

? order: Order the path of a finding to the report
= the search agent returns claim, source and date | the synthesis combines and marks contradictions | the coordinator checks for gaps and commissions more | the report separates established from contested
> No stage may drop the source.
