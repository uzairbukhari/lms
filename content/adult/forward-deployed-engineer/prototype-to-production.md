---
title: From prototype to production
kind: lesson
summary: What has to be added, in which order, and how to release into a running operation without stopping it.
minutes: 35
---
@objectives
- List what separates a prototype from a service
- Prioritise hardening by the cost of failure
- Release gradually, with shadow mode and a way back
- Work within the customer's change process

## The missing 80 %

The prototype answered "does it help?". Production must answer "what happens when …?":

- … the extract arrives three hours late?
- … two planners accept the same move?
- … the model returns nothing?
- … you are on holiday?
- … somebody asks in November why a container was moved in March?

No single item is difficult. Together they take more time than the prototype did. Say so in advance, or the customer will wonder why "the finished thing" needs another six weeks.

## Harden by cost of failure

Do not work through a general checklist from top to bottom. For each component, ask what a failure costs and how soon someone would notice:

| Failure | Cost | Noticed | Priority |
|---|---|---|---|
| Wrong suggestions from stale data | high: wrong moves | late, perhaps never | **1** |
| Work order created twice | high | next day | **2** |
| Page not reachable | medium: planners go back to paper | at once | 3 |
| Page slow | low | at once | 4 |

The most dangerous failures are **expensive and silent**. An outage reports itself. Hence freshness checks come before high availability.

:::key Degrade honestly
Decide what the software does when an input is missing. For Meridian: if bookings are older than 60 minutes, show the suggestions with a red banner and the time. If older than four hours, show none, but the plain list the planners used before. A tool that says "I don't know today" keeps its credibility. One that is confidently wrong loses it once and for all.
:::

:::check
? single: Which failure do you deal with first?
- [ ] The page takes six seconds
- [ ] The page cannot be reached, and planners go back to paper
- [x] Stale data gives wrong moves unnoticed
> Expensive and silent failures come first.
:::

## Four steps to going live

1. **Replay.** Run the new version against past days, using only what was known then. Compare with what people did.
2. **Shadow mode.** It runs live and in parallel, but its results are only recorded, not shown. You find out whether data arrives on time and whether the load is bearable.
3. **Limited release.** One block, two planners, one shift. With agreed limits at which you turn it off.
4. **Expansion**, block by block, each with the same limits.

```yaml
release: yard-suggestions 0.9
scope:   block C, day shift
watch:   unplanned moves, rejection rate, data age, failed work orders
stop if: rejection rate > 40 % for 2 days  OR  any duplicated work order
back:    feature flag off (planner or IT on-call), old list is still printed
decide:  Thursday 14:00, with Head of Yard Operations
```

The last line but one matters most: **the way back is agreed and practised before you go forward**. The old list keeps being printed for some weeks. It costs a little paper and buys a lot of calm.

:::check
? match: What happens in each step?
- Replay => it runs against past days
- Shadow mode => it runs live, but nobody acts on it
- Limited release => one block, two planners, one shift
- Expansion => block by block, with the same limits
> The way back is agreed and practised before each step forward.
:::

## Measuring whether it helps

Before and after alone does not convince: in the second month perhaps fewer ships came. Better options, in order of strength:

- **Random assignment**: some blocks or days with suggestions, others without, chosen by lot.
- **Staggered introduction**: Block C first, D and E as comparison, then they follow.
- **Before and after**, corrected for volume, and honest about its weakness.

Staggering often costs nothing, since you wanted to expand step by step anyway. Decide on the measure and the period **before** the start, and write both down.

## The customer's change process

Large companies have a change board, release windows and freeze periods. You may find it slow. It exists because someone once brought the port to a halt on a Friday afternoon.

- In week one, ask: What is the lead time for a change? When are freezes? Who signs?
- Use **their** repository, pipeline and tickets where possible. Whatever goes through their process belongs to them afterwards.
- Get a **standard change** approved: a type of small, reversible release that does not need a meeting each time. It is worth the effort of one long application.

:::pitfall The configuration that lives in your head
"On the server you still have to set this variable by hand." Everything needed to rebuild the system belongs in version control: infrastructure, configuration, schedules, permissions. The test: can one of the customer's engineers build a second copy using only the repository, while you are **not** in the room?
:::

## What must be there on day one

Named accounts and roles; logs of who decided what; automatic checks of data; one alarm that reaches a human; a backup that has been **restored** once; a page that explains how to turn it off. Everything else can follow.

## Work it out

:::reveal In shadow mode everything is correct, but the suggestions are ready at 16:25, and planners start at 16:00. What now?
Without shadow mode you would have learned this on the first live day. Find the bottleneck: probably the extract at 16:10. Options: a second extract at 15:50 with a final update at 16:15, or calculate everything stable in advance and add the last bookings only. The question to the planners is: "Is 95 % at 16:00 better than 100 % at 16:25?" It nearly always is.
:::

:::reveal In the trial, rejections in Block C rise to 46 % on day 1 and 44 % on day 2. The team wants "to wait one more day". What do you do?
You have agreed: above 40 % for two days means stop. Switch it off, as arranged, explain why, and look at the reasons. If you ignore the limit the first time it applies, all later limits are worth nothing, and the customer will remember.
:::

@quiz
? single: Which failure deserves the highest priority?
- [ ] One that is cheap and noticed at once :: Unpleasant, not dangerous.
- [ ] One that is expensive and noticed at once :: Bad, but it reports itself.
- [x] One that is expensive and silent :: It does damage until someone finds it by chance.
- [ ] One that is cheap and silent :: It can wait.

? order: Order the steps of going live
= replay on past days | shadow mode | limited release | gradual expansion
> Each step adds risk only after the previous one has produced evidence.

? single: What does shadow mode reveal that a replay cannot?
- [ ] Whether the logic of the suggestions is correct on past data :: That is the replay.
- [x] Whether data arrives on time and the system bears the live load :: Live conditions without live consequences.
- [ ] Whether users like the interface :: They do not see it.
- [ ] Whether the contract is valid :: No.

? single: Bookings are five hours old. What should the tool do?
- [ ] Show suggestions as usual :: Confidently wrong.
- [ ] Show an error page :: Planners are left with nothing.
- [x] Say so, and show the plain list used before :: Honest degradation with a fallback.
- [ ] Estimate the missing bookings from last week's :: Inventing data destroys trust.

? multi: What makes a good release plan?
- [x] A limited scope :: One block, one shift.
- [x] Limits at which it is turned off :: Agreed in advance.
- [x] A practised way back :: By the customer's own people.
- [ ] A press release :: Not part of it.
- [x] A time for the decision :: Otherwise the trial drifts.

? single: Unplanned moves fell by 30 % after launch, and 20 % fewer ships arrived in the same month. What is the strongest conclusion?
- [ ] The tool saves 30 % :: Volume explains part of it.
- [ ] The tool has no effect :: That does not follow either.
- [x] You cannot separate the effects without a comparison, such as blocks not yet using it :: Staggered introduction provides just that.
- [ ] Ships should be ignored, since the number of moves per container already takes their size into account :: They are the main factor.

? single: How do you test whether everything needed is in version control?
- [ ] Read the repository carefully :: You will overlook what you know by heart.
- [x] Let a customer engineer build a second copy from it without your help :: Every question they ask is a gap.
- [ ] Count the files :: Says nothing.
- [ ] Ask the team whether it is complete, and have each member sign it :: They believe it is.

? type: The agreed limit was "rejections above 40 % for 2 days". The figures are 46 % and 44 %. One word: what do you do?
= stop | switch it off | turn it off | stop it
> Stop. A limit that is not applied the first time is no longer a limit.

@cards
Highest priority when hardening | Failures that are expensive and silent
Honest degradation | Say that data is missing and fall back to the earlier way of working
Four steps to going live | Replay, shadow mode, limited release, expansion
Contents of a release plan | Scope, what to watch, stop limits, way back, decision time
Three ways to measure effect | Random assignment, staggered introduction, before and after (weakest)
Test of reproducibility | A customer engineer rebuilds it from the repository without you
