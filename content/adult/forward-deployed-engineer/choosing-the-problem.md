---
title: Choosing the problem
kind: lesson
summary: Customers bring solutions and symptoms. Learn to find the decision underneath and to judge whether it is worth an engineer's time.
minutes: 30
---
@objectives
- Translate requests into decisions
- Score candidate problems by value, feasibility and willingness to change
- Estimate value with a calculation you can defend
- Decline politely and constructively

## Requests are compressed stories

"We need a dashboard." "We need AI for our contracts." "We need everything in one place." None of these is a problem. Each is a solution somebody has already chosen, and the story that led to it has been lost. Your first task is to decompress it.

Ask in this order:

1. **When did this last hurt?** One concrete case with a date, not "in general".
2. **Who had to decide something, and what did they look at?**
3. **What did they do in the end, and what did it cost?**
4. **What would they have done with better information?**

Question 4 is the filter. If the honest answer is "the same", better information has no value.

:::reveal At Meridian the finance director says: "We need a single view of the customer." Decompress it.
A plausible conversation: *When did it last hurt?* "Three weeks ago a shipping line disputed an invoice, and it took us nine days to answer." *Who decided?* "Credit control. They needed the gate log, the crane log and the contract." *What did it cost?* "We waived the charge, 41,000 pounds, because we could not prove it." So the decision is *accept or reject a dispute*, the user is credit control, and the need is evidence for one container within an hour. A "single view of the customer" would have taken a year and might not even have contained the crane log.
:::

:::check
? single: "We need a dashboard." What do you ask first?
- [ ] Which tool do you use for dashboards today?
- [x] When did this last hurt?
- [ ] Which charts would you like to see on it?
> One concrete case with a date tells you more than any description of the solution.
:::

## Three axes

Score candidates from 1 to 5 on three questions:

- **Value**: what changes in money, safety or time if it works?
- **Feasibility**: can we reach the data and do we have an approach that has worked elsewhere?
- **Pull**: is there an owner who will change how the team works?

Multiply, do not add. A brilliant idea with no owner scores 5 × 5 × 1 = 25 and loses to a decent one with 3 × 4 × 4 = 48. The product punishes any factor near zero, and so does reality.

| Candidate at Meridian | Value | Feasible | Pull | Product |
|---|---|---|---|---|
| Predict crane failures | 5 | 2 | 2 | 20 |
| Evidence for invoice disputes | 3 | 5 | 5 | **75** |
| Reduce unplanned yard moves | 5 | 3 | 4 | **60** |
| Chatbot for lorry drivers | 2 | 4 | 2 | 16 |

A common strategy is to take **one quick win** (disputes, a few weeks) and **one that matters** (yard moves). The first buys trust for the second.

:::check
? single: Value 5, feasibility 5, pull 1. Is this a good first project?
- [ ] Yes, the average is high
- [x] No, nobody will change how they work
- [ ] Yes, enthusiasm will grow once they see the results
> Multiply the scores, do not add them. One very low axis sinks the project.

? multi: Which are signs of a good first problem?
- [x] It occurs every day or week
- [x] The users are few and reachable
- [x] Mistakes can be seen and undone
- [ ] It touches as many departments as possible
> Frequent, reversible and close to a few users: that is how you learn quickly.
:::

## Value you can defend

An estimate needs only three numbers and one honest assumption:

```
unplanned moves a day          340
cost of one move               18 pounds (crane time, fuel, driver)
realistic reduction            25 %
working days a year            360

340 × 18 × 0.25 × 360  =  550,800 pounds a year
```

Now attack it yourself. Is the cost of a move real money, or do the cranes run anyway? If crane drivers are on shift regardless, you save fuel but not wages, and the figure falls to perhaps a third. Say so before the finance director does. A smaller number that survives questions is worth more than a large one that does not.

:::pitfall Time saved is not money saved
"Saves each of 200 employees 15 minutes a day" sounds like six full-time posts. In practice fifteen minutes dissolve. Time only becomes money when it is **bundled** (a whole task disappears), **scarce** (the person is a bottleneck) or **timed** (the decision comes earlier). Say which of the three applies.
:::

## Signs of a good first problem

- It occurs **daily or weekly**, so that you learn quickly.
- A mistake is **visible and reversible**.
- The users are **few and reachable**.
- Somebody senior would **miss it** if it disappeared.
- It forces you to connect **one or two** systems that later problems will need as well.

The last point is easily overlooked. Invoice disputes need the gate log and the crane log. Yard planning needs them too. The first project pays for part of the second.

## Declining

Sometimes the right answer is no: the data does not exist, a rule in a spreadsheet would do, or the organisation will not change. A useful refusal has three parts:

> "I do not think we should build this, because the planners already know the answer by the time the data arrives (**reason**). The thing that seems to hurt is that the night shift is not told (**what I see instead**). Can we try a simple handover message for two weeks, and I will help you set it up (**next step**)?"

You lose a project and gain a reputation for honesty. In a small customer organisation that is the better trade.

## Work it out

:::reveal Meridian's CEO wants the crane failure prediction. It scored 20. What do you do?
Do not argue about the score. Ask what makes it 2 for feasibility: perhaps only eleven failures in five years, which is too few to learn from. Then offer a path: "Eleven failures cannot train a model. But we can record vibration from today on, and meanwhile show the maintenance team which cranes are overdue for inspection. In a year you can decide with data." You respect the goal, name the obstacle in one sentence and offer a first step.
:::

@quiz
? single: "We need a chatbot" is best treated as:
- [ ] a requirement :: It is a solution whose problem is unknown.
- [ ] a mistake to be corrected at once with the right terminology :: You do not yet know that it is wrong.
- [x] a compressed story to be unpacked by asking when it last hurt :: One concrete case reveals decision, user and cost.
- [ ] a reason to decline :: Too early.

? single: Why multiply value, feasibility and pull instead of adding them?
- [ ] It gives larger numbers :: Irrelevant.
- [x] A factor near zero ruins a project, however strong the others are :: No owner means no change, whatever the value.
- [ ] It is easier to explain :: Adding would be easier.
- [ ] It makes all projects comparable with other customers :: Scores are only comparable within one discussion.

? type: Compute the product: value 4, feasibility 3, pull 5.
= 60
> 4 × 3 × 5 = 60.

? single: Which filter question shows whether better information has any value?
- [ ] How much data do you have, and in which systems? :: Volume says nothing about usefulness.
- [ ] Which tools do you use? :: Background.
- [x] What would you have done differently with it? :: If "nothing", the information has no value.
- [ ] Who approved the budget? :: Useful for politics, not for this.

? multi: When does time saved turn into money?
- [x] When a whole task disappears :: It is bundled and can be reassigned.
- [x] When the person is a bottleneck :: More throughput follows.
- [ ] When 200 people each save five minutes :: Small fragments dissolve.
- [x] When a decision can be made earlier :: The value lies in the timing.
- [ ] When the tool is popular :: Popularity is not a saving.

? single: Your estimate says 550,800 pounds. You realise that crane drivers are paid regardless of moves. What now?
- [ ] Keep the number, since the sponsor has already used it in a presentation :: The finance director will.
- [x] Correct it to the part that is really saved and state the assumption :: A figure that survives questions builds trust.
- [ ] Drop the estimate :: An honest smaller estimate is still useful.
- [ ] Replace it with "significant savings" :: Vague claims convince nobody.

? single: Which is the best **first** problem for a new engagement?
- [ ] An annual planning process with great strategic weight :: You would learn once a year.
- [x] A daily decision by six people whose mistakes are visible and reversible :: Fast learning at low risk.
- [ ] A safety shutdown that must never fail :: Too much risk before trust exists.
- [ ] A company-wide portal for 9,000 employees :: Users are neither few nor reachable.

? order: Put the parts of a constructive refusal in order
= the reason | what I see instead | a next step
> A refusal that ends with the reason closes a door. The next step opens another.

@cards
Four questions to unpack a request | When did it last hurt? Who decided, looking at what? What did it cost? What would better information have changed?
Three axes for choosing problems | Value, feasibility, pull (multiplied)
When time saved becomes money | When it is bundled, at a bottleneck, or makes a decision earlier
Five signs of a good first problem | Frequent, reversible, few reachable users, missed by someone senior, connects systems you will need again
Three parts of a good refusal | Reason, what I see instead, next step
