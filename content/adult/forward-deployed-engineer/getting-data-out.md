---
title: Getting data out
kind: lesson
summary: Files, queries, change streams, APIs and screens: how to extract reliably from systems that were never meant to share.
minutes: 35
---
@objectives
- Choose an extraction pattern from its constraints
- Build incremental loads that neither miss nor repeat rows
- Make every load repeatable and checkable
- Know the traps of time, encoding and deletion

## Five ways out

| Pattern | Use when | Beware |
|---|---|---|
| **Scheduled file** (CSV by SFTP) | the customer already produces it, or IT allows nothing else | half-written files, changing columns |
| **Query on a replica** | you have database access and hourly data is enough | load, deletions stay invisible |
| **Change data capture** (reads the database log) | you need minutes, deletions, or every intermediate state | needs administrator rights and care in operation |
| **API** | the system is modern, or a SaaS product | rate limits, paging that shifts under you |
| **Screen automation** | nothing else exists | breaks with every update; treat as temporary |

Do not choose by elegance. A CSV that arrives tomorrow beats a change stream that arrives in three months. Begin with the simplest pattern that supports the **decision**: Meridian's planners decide once a day, so a daily extract is sufficient for the first slice.

:::check
? match: Match the situation to the way out
- IT allows nothing but files => scheduled file
- Hourly data is enough, and you have access => query on a replica
- You need deletions within minutes => change data capture
- A modern SaaS product => API
> Choose the simplest way that serves the decision, not the most elegant.
:::

## The incremental trap

A full copy each time is simple and robust. Keep it as long as size allows. When it no longer does, the usual approach is a **watermark**: fetch what has changed since the last run.

```sql
-- looks right, loses rows
SELECT * FROM yrd_move WHERE upd_ts > :last_run_ts;
```

It loses rows for a reason that rarely shows up in tests. A transaction can **set** its timestamp at 10:00:01 and **commit** at 10:00:09. Your run at 10:00:05 does not see it, stores 10:00:05 as the watermark, and never looks back. With busy systems this happens every day.

The repair: overlap the windows and make repetition harmless.

```python
OVERLAP = timedelta(minutes=30)

def load_increment(source, target, state):
    since = state.watermark - OVERLAP
    # Take the upper bound from the source clock, never from ours.
    until = source.scalar("SELECT now()")
    rows = source.query(
        "SELECT * FROM yrd_move WHERE upd_ts > %s AND upd_ts <= %s", (since, until))
    with target.transaction():
        target.upsert("raw.yrd_move", rows, key=["move_id"], newer_by="upd_ts")
        state.save(watermark=until)      # same transaction as the data
```

Three ideas are at work. **Overlap** catches late commits. **Upsert by key** makes reading a row twice harmless. **Saving the watermark in the same transaction** means that a crash can never leave data and state in disagreement.

:::key Idempotent by design
A load is idempotent if running it twice gives the same result as running it once. You **will** run it twice: after a timeout, after a crash, or because somebody was not sure. Design for that, and night-time incidents become a button marked "run again".
:::

## Deletions

A watermark query never sees a deleted row, because a row that no longer exists cannot say so. Your options: compare the full set of **keys** once a day (small even for large tables), use change data capture, or persuade the source to mark rows as deleted. Without one of them your copy slowly fills with ghosts.

## Keep the raw data

Store what you received, unchanged, with the time and the source, before you interpret anything:

```
raw/tops/yrd_move/2026-03-12T02-10-00Z/part-0001.csv     exactly as received
staged/yrd_move                                          typed, deduplicated
model/container_visit                                    meaning
```

When you discover in week 9 that status 7 has been misread all along, you rebuild from raw. Without it, you can only ask for the past and hope.

## Check before you trust

Every load should answer four questions automatically, and refuse to publish if an answer is wrong:

1. **Complete?** Row count and a checksum or sum against the source.
2. **Fresh?** Age of the newest record.
3. **Plausible?** Within, say, ±30 % of the same weekday.
4. **Same shape?** Columns and types as yesterday.

:::pitfall Silence looks like success
The worst failure is an empty file that loads without an error. The job is green, the dashboard shows zero lorries, and a planner sends the crew home. **Zero rows is a failure until proven otherwise.**
:::

:::check
? single: Today's load has 40 % fewer rows than the same day last week. What should the load do?
- [ ] Fill the gap with the rows from last week
- [x] Refuse to publish, and raise an alarm
- [ ] Publish, since the data is valid
> Silence looks like success. An implausible load must be loud.

? single: `0041207` arrives as `41207`. What went wrong?
- [ ] The character encoding of the old export
- [x] Text was read as a number
- [ ] The time zone
> Identifiers are text, even when they consist only of digits.
:::

## Four small traps with large bills

- **Time zones.** `2026-03-29 01:30` does not exist in Felixstowe, because the clocks go forward that night. Karachi has no change at all. Store UTC, and keep the original text.
- **Encoding.** An old export in Windows-1252 turns `Müller` into `MÃ¼ller` if you read it wrongly. Detect it on day one.
- **Numbers as text.** Container `0041207` loses its zeros in any spreadsheet. Codes are text, always.
- **Half-written files.** Wait for a marker file or an atomic rename, not for a file to appear.

## Work it out

:::reveal A SaaS API returns pages of 100 records with `?page=3`. New records arrive while you are reading. What goes wrong?
If new records are placed at the front, everything shifts: the last record of page 2 becomes the first of page 3 and you read it twice, or, with deletions, you skip one. Use a cursor or sort by a stable, ascending key and ask for "greater than the last one seen". If the API offers neither, overlap and upsert.
:::

:::reveal The IT department allows only one nightly CSV by SFTP. The planners need tomorrow's bookings, which close at 16:00. The export runs at 02:00. What do you do?
The pattern is fine, the time is not. Ask for the same export to run a second time at 16:10. That is a change to a schedule and not a new interface, and usually needs no security review. Always look for the smallest change on **their** side.
:::

@quiz
? single: Why can `WHERE upd_ts > :last_run_ts` lose rows?
- [ ] The comparison should be `>=`, which includes rows from the same second :: That handles equality only. Late commits are still missed.
- [x] A row may carry an earlier timestamp but be committed after your run :: It becomes visible behind your watermark.
- [ ] Timestamps are imprecise :: Precision is not the main problem.
- [ ] Indexes are missing :: That costs time, not rows.

? single: What makes re-reading a row harmless?
- [ ] A larger overlap between the runs :: This increases repetition.
- [x] An upsert by a stable key :: Writing the same row twice leaves one row.
- [ ] A faster network :: Unrelated.
- [ ] Sorting by date :: Order does not remove duplicates.

? type: One word for an operation whose repetition does not change the result.
= idempotent | idempotence | idempotency
> Idempotent. Most night-time failures become harmless if loads have this property.

? single: Why save the watermark in the same transaction as the data?
- [ ] It is faster :: Barely.
- [x] So that a crash cannot leave the state ahead of the data, or behind it :: Both are saved or neither is.
- [ ] Because the database demands that all writes of a program share one transaction :: It does not.
- [ ] To save storage :: No.

? multi: How can you notice deletions in the source?
- [x] Compare the full set of keys daily :: Cheap, because it is only keys.
- [x] Change data capture :: The log records deletions.
- [ ] A watermark on the update time :: Deleted rows have no update time.
- [x] A deletion flag set by the source :: If the source can be persuaded.

? single: The job is green, but the file had 0 rows. What should have happened?
- [ ] Nothing: an empty file is valid :: Technically valid, operationally dangerous.
- [x] The load should have refused to publish and raised an alarm :: Zero rows is a failure until proven otherwise.
- [ ] The table should have been emptied so that nobody sees old rows :: That would have made it worse.
- [ ] The job should retry forever :: Repeating does not help without an alarm.

? match: Match each situation to the extraction pattern
- IT permits only file transfer => scheduled file
- Every intermediate state is needed within minutes => change data capture
- Modern SaaS product => API
- Old terminal with no interface at all => screen automation
> Take the simplest pattern that serves the decision.

? single: In week 9 you find that a status code has been misinterpreted. What saves you?
- [ ] A good data model, agreed with all departments in advance :: The model contains the error.
- [x] The raw data, stored unchanged with its time of receipt :: You rebuild everything with the right rule.
- [ ] The watermark :: It only points to the latest state.
- [ ] A larger server :: No.

@cards
Five extraction patterns | Scheduled file, replica query, change data capture, API, screen automation
Why watermarks lose rows | Late commits carry timestamps earlier than your last run
Cure for late commits | Overlap the window and upsert by key
Four checks for every load | Complete, fresh, plausible, same shape
Zero rows | A failure until proven otherwise
Why keep raw data unchanged | Meaning can be rebuilt when a rule turns out to be wrong
