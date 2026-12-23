---
title: Checkpoint: role and discovery
kind: checkpoint
summary: Thirteen situations from the first weeks of an engagement.
minutes: 25
---
@objectives
- Apply the ideas of the first six lessons to new situations
- Choose the better of several plausible moves

## A new customer

For this checkpoint, leave the port. You have arrived at **Northfield Water**, a utility with 1.2 million customers. The sponsor, the Director of Networks, has told you: "We lose 21 % of our water through leaks. We want AI to find them."

What you have learned in four days:

- Leaks are reported by the public, or found by two crews who walk through streets at night with microphones.
- A planner, Rosa, decides every Monday which streets the crews will walk. She uses a map, last year's bursts, and "a feeling for the old iron pipes".
- 640 flow meters report every 15 minutes. About 70 of them have been silent for months. Nobody is certain which.
- An engineer called Tom built a spreadsheet in 2019 that ranks areas by night flow. It was never officially adopted. He still updates it.
- The regulator fines the company if the loss is above 18 % at the end of next year.

:::pitfall Resist the obvious
The sponsor has named a solution. Before you agree or disagree, find the decision: *which streets will the crews walk next week?*
:::

:::reveal Before the questions: what would be your smallest end-to-end slice?
One district, next Monday: take last week's night flow from the working meters, produce a ranked list of ten streets on paper, and ask Rosa to compare it with her own list. Then look at what the crews find. No platform, no model, one week, and a first answer to the risk that matters most: *does flow data add anything to what Rosa already knows?*
:::

@quiz
? single: What is the decision to be improved?
- [ ] Whether to replace all iron pipes :: A decision over decades, not in reach.
- [x] Which streets the crews walk next week :: Frequent, reversible, one decider, visible result.
- [ ] Whether to pay the regulator's fine or to contest it :: A consequence, not a decision.
- [ ] Which AI vendor to select :: The solution before the problem.

? single: Whom do you visit before showing any ranking of your own?
- [ ] The regulator :: Not at this stage.
- [x] Tom, who built the 2019 spreadsheet :: He has solved part of the problem and knows why it was not adopted.
- [ ] The marketing department, which will announce the project :: No.
- [ ] The meter manufacturer :: Later, perhaps, about the silent meters.

? single: What is the riskiest assumption?
- [ ] That a map of all the districts can be drawn quickly enough in a browser :: Solved many times.
- [x] That flow data points to leaks better than Rosa's current choice :: If false, the rest is worthless.
- [ ] That the crews own telephones :: Easily checked.
- [ ] That the database is PostgreSQL :: A detail.

? multi: Which facts should appear on the decision map?
- [x] Trigger: Monday morning planning :: When the decision is made.
- [x] Inputs: last year's bursts and a feeling for iron pipes :: One in a system, one in a head.
- [x] Feedback: do the crews report where they found nothing? :: Without it nobody learns.
- [ ] The company's share price :: Irrelevant to the decision.
- [x] Decider: Rosa :: The user you must convince.

? single: Which kill criterion is best?
- [ ] We stop if, in the opinion of the team, the AI turns out not to be good enough for work of this kind :: Not observable.
- [ ] We stop when the budget is used up :: Then the money has gone.
- [x] If after six weekly rounds our streets yield no more leaks per kilometre than Rosa's, we stop and review :: Observable, dated, with a consequence.
- [ ] We stop if Rosa objects :: Her objection would be information, not an end.

? type: Night flow data comes from 640 meters, about 70 of them silent. How many are working, roughly?
= 570 | about 570 | 570 meters
> 640 − 70 = 570. The next task is to find out **which** 70, since a silent meter looks like a street without flow.

? single: A silent meter reports no values. What is the danger?
- [ ] The table becomes too large :: The opposite.
- [x] Missing data is read as zero flow, and an area with a leak looks perfect :: Absence of data is not evidence of absence.
- [ ] The dashboard loads slowly :: Unimportant.
- [ ] The other meters in the area become less accurate as a result :: They are independent.

? single: The Director wants to announce "AI finds our leaks" at a press conference in three weeks. You have results from one district. What do you say?
- [ ] "Great idea, that will motivate the team." :: You create a promise you may not be able to keep.
- [ ] "Impossible." :: Correct perhaps, but without an option.
- [x] "We have one district and three rounds. I would announce the trial, not the result, and here is a sentence that will still be true in six months." :: Early, honest, with an option.
- [ ] Nothing, as it is not your department :: It becomes your problem in three weeks.

? order: Order these steps for the first two weeks
= sit with Rosa on a Monday | visit Tom and study his spreadsheet | list which meters are alive | compare one ranked list with Rosa's
> Observe, learn from what exists, check the data, then test the riskiest assumption.

? single: Value: reducing losses from 21 % to 18 % avoids a fine of 4 million pounds. Your tool might contribute a third of the reduction. How do you present it?
- [ ] "Our tool is worth 4 million pounds a year, because that is the fine you will no longer have to pay once it has been introduced everywhere." :: It claims the whole for a part.
- [x] "Avoiding the fine is worth 4 million. We believe we can contribute about a third of what is needed, and here is how we will measure it." :: Honest share, with a way to check.
- [ ] "The value cannot be quantified." :: It can, within limits.
- [ ] "1.33 million, guaranteed." :: The fine is all or nothing, and nothing is guaranteed.

? single: The night crews fear that the tool will track how fast they walk. What is your best move?
- [ ] Assure them verbally that it won't :: A start, but it does not last.
- [x] Agree with their manager what is recorded, put it in writing, and do not collect individual speed at all :: What is not collected cannot be misused.
- [ ] Collect the data but do not mention it :: A breach of trust, and possibly of law.
- [ ] Tell them that the data is only used for good purposes, and that they should discuss it with their manager :: You leave the decisive people alone.

? match: Match each finding to its type
- Tom's spreadsheet => a workaround, that is, a tested requirement
- "a feeling for the old iron pipes" => an input outside the system
- 70 silent meters => a data quality risk
- the 18 % limit => the sponsor's motive
> Sorting findings like this is half of the discovery report.

? single: After five weeks, your list finds 40 % more leaks per kilometre. Rosa says she will "have a look at it now and then". What does this mean?
- [ ] Success, move on to the next customer :: The way of working has not changed.
- [x] The validation of the method succeeded, but adoption has not: find out what is missing for her on Monday morning :: Use is the finish line.
- [ ] Rosa should be instructed to use it :: Pressure hides the reason.
- [ ] The metric must be wrong :: It may be right and still not be enough.
