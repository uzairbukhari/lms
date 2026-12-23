---
title: Escalation, uncertainty and provenance
kind: lesson
summary: When an agent should hand over, how people check efficiently, and how claims keep their sources through every stage.
minutes: 35
---
@objectives
- Define criteria for escalation that hold
- Organise human review by category and field
- Carry sources and dates from finding to report
- Present contradictions and not smooth them over

## When to hand over

Three good reasons:

1. **The customer explicitly asks for a person.** Hand over at once. Do not solve first, do not ask for reasons.
2. **The policy is silent or ambiguous.** The customer wants a price matched to a competitor; the rules speak only about your own prices. The agent must not invent a rule.
3. **No progress** in spite of sensible attempts.

And two popular signals that **do not suffice**:

- **Mood.** An angry customer may have a simple matter, a polite one a very difficult one.
- **The model's self-assessed confidence.** It is precisely in the hard cases that it is often wrong with conviction.

:::reveal An agent solves 55 % instead of 80 %. It hands over simple exchanges with photo proof, but tries complicated exceptions to the policy itself. What do you change?
Explicit criteria in the prompt, with two to four examples: a case that seems difficult but is covered by the rules (solve it), and one that seems simple but is not (hand over). This addresses the cause, an unclear boundary. A confidence value or a mood analysis would measure the wrong thing, and a trained classifier would be excessive at this point.
:::

If the customer is annoyed but does **not** ask for a person: acknowledge it, offer a solution. If they repeat the wish, hand over.

**Ambiguous customer?** `get_customer` finds three people called Khan. Do not take the most recently active. Ask for a further detail, such as postcode or order number.

:::check
? multi: When does the agent hand over to a person?
- [ ] The model reports low confidence
- [ ] The customer sounds angry
- [x] The customer asks for one
- [x] The policy says nothing about the case
> Mood and self-assessed confidence say little about how hard the case is.
:::

## Human review where it counts

97 % accuracy overall. May the checks stop? First look at the table: invoices 99 %, delivery notes 98 %, **handwritten amendments 71 %**. The average is made up of many easy cases.

- **Break down by type and field** before you reduce checks.
- **Confidence per field**, calibrated with labelled cases: "Values above 0.9 are right in 98 % of cases" is something you must have **measured** and not assumed.
- **Stratified sampling**: go on checking a few of the *safe* cases in each group at random. Otherwise you do not notice when a new form appears.
- **People to the doubtful cases**: low confidence, contradictory sources, high value.

:::key A control must be controlled
If 200 proposals a day are to be confirmed, after a week people click without reading. Few, well-chosen cases with the disputed passage highlighted are worth more than checking everything.
:::

## Provenance

When agents summarise what agents have summarised, the source disappears at every stage. In the end there is "studies show". The remedy is a **format** that no stage may break up:

```json
{
  "claim": "Waiting time fell by 45 %",
  "evidence": "from 74 to 41 minutes on average",
  "source": { "title": "Port Operations Review", "url": "https://...", "page": 12 },
  "published": "2025-03-18",
  "data_from": "2024",
  "method": "gate log, 212,000 visits"
}
```

Every stage may combine and order. It may not remove the source.

**Date**: "38 %" in one source and "45 %" in another are perhaps no contradiction, but 2023 and 2025. Without publication and collection dates, a development over time looks like an error.

## Contradictions

Two serious sources give different figures. Wrong: pick one silently. Also wrong: form the average. Also wrong: stop everything.

Right:

- The subagent reports **both**, with sources and possible reasons (definition, period, method), and carries on.
- The coordinator decides whether to investigate further.
- The report separates **well established** from **contested** and shows both values.

:::pitfall Everything in the same form
Convert everything into prose and figures lose their comparability. Convert everything into bullet points and arguments lose their connection. Financial data as a **table**, developments as **text**, technical findings as a **structured list**.
:::

:::check
? single: Two good sources give different figures. What goes into the report?
- [ ] The average
- [x] Both, with source and date
- [ ] The newer figure, since it replaces the older one
> The dates may explain the difference. The reader must be able to see it.
:::

## Gaps are part of the result

If a source was not available, that belongs in the report: "Section 3 is based on two and not five sources, as the patent database did not respond." The reader can deal with a known gap. An unknown one is dangerous.

## Work it out

:::reveal The board reads: "The market is growing by 12 %." Later it emerges that a second source gave 4 %. The research agent had noted both. Where did the process fail, and how do you prevent it?
At the transition from findings to report: the final stage chose silently. Prevent it through the format (`conflicting_values` as a separate field that must be reported) and an instruction with an example of how contested figures are written: "Between 4 % (Institute A, sales) and 12 % (Institute B, orders received)."
:::

@quiz
? single: A customer writes: "I want a person." The agent knows the solution. What is right?
- [x] Hand over at once :: An explicit wish is honoured.
- [ ] Offer the solution first :: Ignores the wish.
- [ ] Ask why :: An obstacle.
- [ ] Wait for the second request :: That is for mere annoyance without an explicit wish.

? single: The policy covers price matching with your own shop only. A customer wants it for a competitor. What does the agent do?
- [ ] Refuse, since it is not mentioned :: It would invent a prohibition.
- [ ] Agree, since the customer is annoyed and the sum is small :: It would invent a permission.
- [x] Hand over, since the policy is silent on this :: A gap in the rules is a reason for escalation.
- [ ] Offer half :: Free invention.

? multi: Which signals are unreliable for deciding on escalation?
- [x] Mood of the message :: Says little about difficulty.
- [x] The model's own confidence from 1 to 10 :: Poorly calibrated, above all in hard cases.
- [ ] An explicit request for a person :: Reliable and binding.
- [ ] A gap in the policy :: Reliable.

? single: Overall 97 % correct. What do you do before reducing human checks?
- [ ] Nothing, 97 % is enough :: Averages hide weak groups.
- [x] Break accuracy down by document type and field :: You find the handwritten amendments with 71 %.
- [ ] Buy a better model :: Diagnose first.
- [ ] Increase human checks to 100 % of documents for a month :: Without a reason.

? single: Why check a random sample of the "safe" cases as well?
- [ ] To keep employees busy :: No.
- [x] To detect new kinds of error that the confidence value does not show :: Forms and suppliers change.
- [ ] The law requires it :: Not generally.
- [ ] To retrain the model :: Not the purpose.

? single: Two reliable sources give 4 % and 12 %. What is in the report?
- [ ] 8 % :: A number nobody measured.
- [ ] 12 %, as it is more recent, with a footnote that older figures were different :: Perhaps, but then with a reason and both values.
- [x] Both values, with source, date and the presumed reason for the difference :: Name contradictions and do not decide them silently.
- [ ] Nothing about growth :: Withholds knowledge.

? type: One source says 38 % (2023), another 45 % (2025). Which piece of metadata prevents this from being taken for a contradiction? (one word)
= date | dates | the date | publication date | year
> The date of publication or data collection.

? match: Match the content to the form of presentation
- quarterly figures of five companies => table
- how a market developed => connected text
- twelve technical findings with location => structured list
- two contested estimates => side by side with sources
> The form follows the content.

@cards
Three reasons to escalate | Explicit wish, gap in the policy, no progress
Two unreliable signals | Mood and the model's own confidence
Before reducing checks | Accuracy by type and field, not only on average
Stratified sample | Regular checks of "safe" cases in each group reveal new errors
Provenance through all stages | Claim, evidence, source, date in a format no stage may break up
Contradictory sources | Show both with source and reason; never average or choose silently
