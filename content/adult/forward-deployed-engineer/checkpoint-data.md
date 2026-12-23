---
title: Checkpoint: data and integration
kind: checkpoint
summary: Twelve problems from a pipeline that has just broken, and a model that needs repair.
minutes: 25
---
@objectives
- Diagnose failures in extraction, identity and write-back
- Choose designs that survive repetition and crashes

## The situation

Back to Northfield Water. In four weeks you have built this:

```
meters --> file every 15 min --> raw store --> staged --> model --> ranked list --> work orders (Maximo)
```

It is Monday, 07:10. Rosa phones: "Your list has only three streets this morning, and two of them were repaired last week."

:::pitfall Fix the cause, not the list
The fastest reaction is to type a list by hand. Do this for Rosa if she needs one, it is her Monday. But then follow the data from right to left, stage by stage, until you find the first point where it is wrong.
:::

:::reveal Before you read the questions: what are your first three checks?
1. Freshness: what is the newest reading in raw, in staged and in the model? This shows the stage at which it stopped. 2. Count: how many meters reported last night compared with last Monday? 3. The repaired streets: does the repair exist in Maximo, and did it arrive in our model? Two symptoms can have two causes.
:::

@quiz
? single: Raw holds readings up to 07:00, staged only up to Saturday 23:45. Where do you look?
- [ ] At the meters :: They deliver, as raw is current.
- [ ] At the transfer of the files by FTP :: Files are arriving.
- [x] At the step from raw to staged :: This is where the data stops.
- [ ] At the ranking model :: It is only starved.

? single: The staging job was green on Sunday and Monday. What was missing?
- [ ] A faster server :: Not a question of speed.
- [x] A check of freshness and row count that turns the job red :: Silence looked like success.
- [ ] A second staging job :: It would have failed in the same way.
- [ ] A manual check by Rosa each morning before the list goes out :: She did find it, but should not have had to.

? single: The cause: on Sunday the meter vendor added a column. What should the load have done?
- [ ] Ignore unknown columns silently so that the job always runs to the end :: Convenient until a column is renamed rather than added.
- [x] Notice the changed shape, keep the raw file, and raise an alarm :: Shape is one of the four checks, and raw allows a rerun.
- [ ] Delete the file :: Then the data would be lost.
- [ ] Guess the meaning of the column :: Plausible errors are the most expensive.

? single: You repair the job and have to reprocess the weekend. What makes this safe?
- [ ] Running it at night :: Time does not protect from duplicates.
- [x] Raw data is complete, and staging upserts by meter and time :: Repetition gives the same result.
- [ ] Emptying the whole model first :: Unnecessary and risky.
- [ ] Asking the vendor to send everything again :: You have it.

? single: The two repaired streets: Maximo contains the repair with status `COMP`, but your rule looks for `CLOSE`. Farah's counterpart says "COMP means the hole is filled, CLOSE means the invoice is paid". What do you learn?
- [ ] Maximo is wrong :: It records two real events.
- [x] Two events shared the word "finished" in your model: name them separately :: `repaired_at` and `invoiced_at`. The ranking needs the first.
- [ ] Use CLOSE for everything, and wait for the invoice before a repair counts as finished :: Then Rosa's list would be weeks out of date.
- [ ] Remove repairs from the model :: They are essential.

? type: A leak detector made 80 alerts. 52 were real leaks. What is its precision? Give a decimal with two places.
= 0.65 | 65% | .65 | 65 %
> 52 / 80 = 0.65.

? type: In the same area there were 104 real leaks in total. With 52 found, what is the recall? Give a decimal.
= 0.5 | 0.50 | 50% | .5 | 50 %
> 52 / 104 = 0.5. Half of the leaks remain unseen.

? single: Rosa's crews lose half a night for each false alert, and an unseen leak runs for about six more weeks. Which adjustment do you discuss with her?
- [ ] Maximise precision in any case :: That may leave more leaks unseen.
- [ ] Maximise recall in any case :: The crews would dig in vain.
- [x] Compare the cost of a wasted half night with that of six weeks of lost water, and set the threshold accordingly :: The use decides which error is worse.
- [ ] Raise the threshold until no more false alarms occur, since each wasted night costs the crews' trust in the list :: It is her decision.

? match: Match each failure to the protection
- a work order is created twice => idempotency key
- decision saved but never sent => outbox
- an order was cancelled by hand in Maximo => daily reconciliation
- a rule was wrong for weeks => raw data kept unchanged
> Four failures, four nets.

? single: Which pair must be two objects in the model?
- [ ] Street and street name :: A name is a property.
- [x] Pipe and burst :: A pipe can burst several times.
- [ ] Meter and meter number :: The number is the key.
- [ ] Crew and crew size :: A property.

? multi: Your backtest claims that the ranking would have found 90 % of last year's leaks. Which questions do you ask?
- [x] Were repairs used that were only recorded after the date of the ranking? :: Leakage.
- [x] How many streets per night did the ranking need? :: Finding 90 % is easy if you walk everywhere.
- [x] How good was Rosa's own list in the same weeks? :: Without comparison the figure has no meaning.
- [ ] Which colour did the map have? :: No.

? order: Order the steps after an incident like this
= give Rosa a usable list today | find the first stage where the data is wrong | repair and reprocess from raw | add the check that would have caught it
> User first, cause second, repair third, and then never again in the same way.
