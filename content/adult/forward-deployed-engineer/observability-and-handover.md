---
title: Observability and handover
kind: lesson
summary: Know that it works without looking, let others run it, and leave in a way that nobody notices you have gone.
minutes: 35
---
@objectives
- Choose signals that reflect the user's experience
- Write alerts that are worth waking up for
- Write a runbook that a stranger can follow
- Plan a handover as a process and not as an event

## What do you want to know at 7 am?

Not whether the processor is at 40 %. You want to know: **can the planners work today?** Begin with signals from their point of view and add technical ones only to explain them.

| Level | Question | Signal at Meridian |
|---|---|---|
| Outcome | Does it help? | unplanned moves per day |
| Use | Do they use it? | suggestions decided by 17:00, share accepted, reasons for rejection |
| Data | Is it right? | age of bookings, rows against the same weekday |
| Service | Is it running? | failed work orders, response time |

The second row is often missing. A tool that runs perfectly and is used by nobody has failed, and no technical dashboard shows it. If Block D stops deciding suggestions on Tuesday, someone should be there on Wednesday.

:::check
? match: Which question belongs to which level?
- Outcome => Does it help?
- Use => Do they use it?
- Data => Is it right?
- Service => Is it running?
> A service can run perfectly while nobody uses it.
:::

## Alerts worth waking for

Each alert must pass three questions: **Is someone harmed if it waits until morning? Can the person who is called do something? Does the message say what?**

```
BAD   CPU > 80 % on host yp-02

GOOD  Yard bookings are 95 minutes old (limit 60).
      Effect: planners in all blocks see the red banner; at 4 h suggestions stop.
      First steps: runbook "stale bookings", section 2.
      Since: 15:20. Last good load: 13:45, 1,204 rows.
```

If an alert has been acknowledged ten times in a row without action, delete it or repair the cause. A noisy alarm is worse than none, because it teaches people to look away.

## The runbook

Written for a tired person who has never seen the system:

```markdown
# Stale bookings
Symptom: banner "Bookings older than 60 minutes"
1. Is there a file?  ls -lt /in/tops | head      Expected: newer than 1 h
   NO  -> phone Yard Systems on-call (ext. 4471). TOPS export has stopped. Go to 4.
   YES -> 2
2. Did the load run?  Job "stage_bookings", last run red?
   "shape changed" -> do NOT force. Go to 3.
   other error     -> press "run again" once (safe to repeat).
3. Inform Data team lead in the morning. Planners use the printed list.
4. Tell the shift planner: "Suggestions paused, use the printed list."
```

Characteristics: symptoms as headings, one command per step, expected result, clear branches, and in every case an answer to "what do I tell the users?".

:::key Test it with a stranger
Give the runbook to someone who does not know the system, break something in the test environment, and watch. Do not help. Each question they ask is a missing sentence.
:::

## Handover is a slope, not a cliff

The classic: on the last Friday, a two-hour meeting with 60 slides. On Monday nobody knows anything. Instead, shift the weight over weeks:

| Weeks before the end | Who does it | Who helps |
|---|---|---|
| 8 | you | they watch and ask |
| 6 | together | |
| 4 | **they** | you watch and answer |
| 2 | they, including on-call | you only if asked |
| 0 | they | a contact and a date for a visit |

At four weeks the direction reverses. From then on you do not touch the keyboard, even when it is hard. If the new owners have never deployed a change, had an incident and answered a user's question **before** you leave, the handover has not taken place.

What they need: repository and pipeline in their own house; decisions with reasons ("why not a queue?"); the known weaknesses, honestly; access and costs in their name; and a person who has **time in their week** for it. The last point decides. "The team will take care of it" means nobody will.

:::pitfall The missing owner
If no one has been named by the middle of the project, do not solve it with better documentation. It is a warning sign about the customer's priorities, and it belongs in the weekly note to the sponsor: "Without a named owner by 1 May I recommend that we do not go live."
:::

:::check
? single: Four weeks before the end, who does the work?
- [ ] Both sides in turn, so that nobody is overloaded
- [x] They, while you help
- [ ] You, while they watch
> At four weeks the direction reverses.

? single: How do you test a runbook?
- [x] A stranger follows it
- [ ] The sponsor signs it
- [ ] The author reads it once more, slowly
> It is written for a tired person who has never seen the system.
:::

## Leaving well

- **A short final report**: what we wanted, what happened, what is left, what we would do differently.
- **The figures against the brief**: target below 250 unplanned moves, today 231.
- **Tidy up**: hand back access, delete copies, close accounts.
- **Return after six weeks.** Not to sell, but to see. You will learn more on this visit than in any retrospective: which button nobody uses, and which spreadsheet has reappeared.

## Work it out

:::reveal Six weeks after handover you visit Meridian. The figures are good, but planners export the suggestions to a spreadsheet and work there. Failure?
No, a finding. They need something your tool does not offer. Ask to see it: perhaps they sort by crane, or leave notes for the night shift. It is a workaround, that is, a tested requirement. Give it to the new owners as their first item of their own.
:::

@quiz
? match: Match each signal to its level
- unplanned moves per day => outcome
- share of suggestions decided by 17:00 => use
- age of the newest booking => data
- failed work orders => service
> Begin with the user's view. Technical signals explain it.

? single: Which alert is worth waking someone for?
- [ ] Processor above 80 % :: Nobody is harmed, and the action is unclear.
- [x] Bookings are 95 minutes old, suggestions will stop in 2.5 hours, steps in the runbook :: Harm, action and explanation.
- [ ] One planner has not logged in today, and the server's processor was at 70 % for a few minutes in the night :: Can wait for the morning.
- [ ] A new version is available :: No.

? single: An alert has been acknowledged ten times without any action. What do you do?
- [ ] Make it louder :: It will be ignored more loudly.
- [x] Delete it, or fix its cause :: Noise teaches people to look away.
- [ ] Send it to more people so that somebody reacts :: Then everyone ignores it.
- [ ] Leave it, just in case :: That is how the important ones get lost.

? single: How do you test a runbook?
- [ ] Have it proofread by its author, and then signed by the heads of both the departments involved :: The author fills gaps unconsciously.
- [x] Let someone who does not know the system fix a deliberate fault with it, without help :: Each question is a missing sentence.
- [ ] Compare it with a template :: Form is not content.
- [ ] Wait for the first incident :: Too late.

? type: In the slope of handover, how many weeks before the end does the customer's team take over the keyboard?
= 4 | four | 4 weeks
> Four. From then on you only watch and answer.

? multi: What must the new owners have done before you leave?
- [x] Deployed a change :: Otherwise they do not dare to.
- [x] Handled an incident :: At least a rehearsed one.
- [x] Answered a user's question :: They are the contact now.
- [ ] Read all your chat messages :: What matters belongs in the documentation.
- [ ] Rewritten the system :: Not necessary.

? single: Halfway through, there is still no named owner. What is the right reaction?
- [ ] Write more detailed documentation so that anyone could take over later :: Nobody will read it.
- [ ] Offer to stay for longer :: That is the hero trap.
- [x] Tell the sponsor in writing and recommend not going live without an owner :: It is a decision for the customer, and it needs to be visible.
- [ ] Choose someone yourself :: You cannot assign their time.

? single: Everything technical is green, but Block D has decided no suggestions since Tuesday. What does this mean?
- [ ] All is well :: The most important signal is red.
- [x] The tool is not being used there, and someone should go and find out why :: Use is a signal of its own.
- [ ] Block D has had no containers since then, so the alert can be switched off :: Easy to check, but unlikely.
- [ ] The monitoring is broken :: Possible. You will know after a visit.

@cards
Four levels of signals | Outcome, use, data, service
Three questions for every alert | Does waiting harm? Can the person act? Does the message say how?
A good runbook step | One command, expected result, clear branches, what to tell the users
Handover slope | 8 weeks you, 6 together, 4 they, 2 they with on-call, 0 a contact
Sign of a completed handover | They have deployed, handled an incident and answered users without you
The visit after six weeks | To see what people really use and which workarounds have returned
