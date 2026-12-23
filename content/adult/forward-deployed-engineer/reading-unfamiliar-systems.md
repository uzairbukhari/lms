---
title: Reading a system nobody documented
kind: lesson
summary: You have read access, 1,400 tables and no manual. A method for finding the forty that matter.
minutes: 35
---
@objectives
- Explore an unknown database safely and systematically
- Find the live tables and the true keys
- Trace one real case from screen to row
- Record findings so that others can build on them

## The starting position

Meridian's terminal system, called TOPS, was installed in 2004. The database has 1,400 tables with names such as `YRD_MV_HDR` and `ZZ_TMP3`. The vendor has been bought twice. The administrator, Farah, has two hours a week for you.

Reading everything is hopeless, and unnecessary. In such systems a few dozen tables carry nearly all the activity.

## First, do no harm

Before the first query:

- Use a **read replica or a restored backup**. If there is none, ask when the system is quiet.
- Get a **read-only account of your own**, never a shared one.
- Set a **timeout** and always a **row limit**. One careless join can stop cranes.
- Ask Farah about the **backup window and the batch jobs**, and stay out of both.

:::pitfall Reading can hurt too
On some databases a long `SELECT` takes locks that block writers, or fills the space needed for old row versions. "I was only reading" is a sentence nobody wants to say to a terminal manager while 60 lorries queue at the gate.
:::

:::check
? multi: What do you arrange before the first query?
- [x] A read-only account in your own name
- [x] A timeout and a row limit
- [ ] A shared administrator login, so that nothing is blocked
- [x] A replica or a restored backup
> Even reading can bring down an old production system.
:::

## Step 1: Which tables are alive?

Let the database tell you. Most keep statistics on size and changes. In PostgreSQL:

```sql
SELECT relname,
       n_live_tup                          AS rows,
       n_tup_ins + n_tup_upd + n_tup_del   AS writes,
       greatest(last_autoanalyze, last_analyze) AS last_analysed
FROM   pg_stat_user_tables
ORDER  BY writes DESC
LIMIT  50;
```

Oracle and SQL Server have equivalents in their dictionary views. Run it twice, an hour apart. The **difference** in writes shows what is active now. At Meridian, 38 tables received 97 % of all writes. Those are your map. The other 1,362 are history, configuration or debris.

## Step 2: Follow one real case

Go to the screen a planner uses, choose one container, for example `MSKU 482113 7`, and search for it:

1. Note every value on the screen, with its label.
2. Find the tables that contain the container number.
3. Match columns to screen fields. `YRD_POS_CD = 'C0714032'` must be block C, bay 07, row 14, tier 03, and the last digit is perhaps a status.
4. Ask a user to **change** something harmless in the test system, and see which rows change.

Step 4 is the most powerful. Snapshot, act, compare: the system explains itself.

```sql
-- before and after one action in the test system
SELECT * FROM yrd_mv_hdr WHERE cntr_no = 'MSKU4821137' ORDER BY upd_ts DESC LIMIT 5;
```

## Step 3: Test every assumption about keys

Column names lie, data rarely does. If you believe that `cntr_no` identifies a container visit, check it:

```sql
SELECT cntr_no, count(*) AS n
FROM   yrd_visit
GROUP  BY cntr_no
HAVING count(*) > 1
ORDER  BY n DESC
LIMIT  20;
```

You will find thousands. Containers return, so the key of a visit is container **plus arrival time**, or a separate `visit_id`. An engineer who skips this query produces joins that multiply rows silently, and totals that are wrong by a plausible amount. Plausible errors are the expensive ones.

Check in the same way: which columns are always null, which codes occur and how often, which dates lie in the future, whether every child has a parent.

## Step 4: Look for hidden logic

Rules live in more places than tables:

- **Triggers and stored procedures**: writing a row may start a chain of others.
- **Scheduled jobs**: at 02:00 something recalculates all positions.
- **The client application**: validation that exists only in the screen, not in the database.
- **People**: "status 7 means Friday" (it did, in 2011).

```sql
-- PostgreSQL: what reacts to changes in the tables that matter?
SELECT event_object_table, trigger_name, event_manipulation
FROM   information_schema.triggers
ORDER  BY 1, 2;
```

:::key Three sources, then believe it
Treat a fact as established when the **data**, the **behaviour** of the system and a **person** agree. Two of three is a hypothesis. One is a rumour.
:::

:::check
? single: A position changes every night at 02:00 and no application code does it. Where do you look?
- [x] In the scheduled jobs
- [ ] In the network settings of the server on which it runs
- [ ] In the screen the planners use
> Rules also live in triggers, stored procedures, jobs, the client application and people's heads.

? single: When do you believe what a column means?
- [ ] When the official documentation from 2004 describes it
- [x] When three sources agree
- [ ] When its name is clear
> Names lie, documents age. Screen, data and a user together are convincing.
:::

## Keep a field guide

Write while you explore, and publish in the customer's own wiki:

```markdown
## yrd_visit  (one row per stay of a container in the yard)
Key: visit_id. NOT cntr_no, which repeats (max 61 visits).
gate_in_ts:   local time, no zone. Karachi is UTC+5 all year.
stat_cd:      A=announced, Y=in yard, D=departed, 7=unknown (212 rows, all 2011)
Trap:         rows are inserted at booking, so stat_cd='A' may never arrive.
Verified:     data, test action, Farah (12 March)
```

This document is often the first thing you give the customer that they did not have before. Farah will show it to colleagues, and doors will open.

## Work it out

:::reveal The count of containers "in the yard" according to your query is 9,214. The planner's screen shows 8,977. How do you proceed?
Do not adjust the query until the numbers match, because that hides the reason. Take the 237 extra rows and look for what they share: a status, a block, an age. Here 230 had an arrival date more than a year ago: containers that left without being recorded, which the screen hides with a filter for old records. You have now learned a rule *and* found a data problem worth reporting.
:::

:::reveal Why does "snapshot, act, compare" beat reading the vendor's manual?
The manual describes the product as delivered. The snapshot shows this installation, with twenty years of configuration, custom triggers and habits. If the two differ, the installation is right.
:::

@quiz
? single: What do you do before your first query on a customer's production system?
- [ ] Copy all tables so you can work in peace :: That is the heaviest possible query, and a data protection problem.
- [x] Get a read-only account of your own, use a replica if possible, set timeouts and limits :: Protect the running operation first.
- [ ] Ask for administrator rights at the outset, so that no further requests delay the work later on :: More than you need, and more than you should want.
- [ ] Nothing, since reading is harmless :: Long reads can block writers or exhaust resources.

? single: 1,400 tables. Which approach finds the important ones fastest?
- [ ] Read them alphabetically :: Weeks of work.
- [ ] Rely on table names :: Names lie, and `ZZ_TMP3` may be vital.
- [x] Compare the write statistics at two points in time :: Activity shows what is alive.
- [ ] Ask the vendor for the documented data model :: Try it, but it describes the product, not this installation.

? order: Order the "make the system explain itself" technique
= snapshot the rows | perform one action in the test system | compare the rows
> One action at a time, so that every difference has one cause.

? single: `SELECT cntr_no, count(*) … HAVING count(*) > 1` returns thousands of rows. What does this show?
- [ ] The table is corrupt :: Repetition is legitimate here.
- [x] The container number is not a key for visits :: Containers come back, so joins on it would multiply rows.
- [ ] The query is wrong :: It does exactly what it should.
- [ ] The duplicates should be deleted before you go on :: You would delete history.

? multi: Where can business logic hide outside the tables?
- [x] Triggers and stored procedures :: They react to writes.
- [x] Scheduled jobs :: They change data at night.
- [x] Validation in the client application :: The database will not enforce it for you.
- [x] The memory of employees :: "Status 7 means Friday."
- [ ] The database licence :: No logic there.

? single: Your count is 9,214, the screen shows 8,977. What is the professional reaction?
- [ ] Add filters until the two numbers match exactly :: You would hide the reason.
- [ ] Report that the screen is wrong :: You do not know that yet.
- [x] Examine what the 237 extra rows have in common :: The difference teaches you a rule or reveals an error.
- [ ] Accept 3 % deviation :: Users will find exactly those 237.

? single: When is a fact about an undocumented system established?
- [ ] When the administrator says so :: One source.
- [ ] When the column name suggests it :: Not even a source.
- [x] When data, behaviour and a person agree :: Three independent sources.
- [ ] When it appears in the vendor's manual :: The installation may have been changed.

? single: What is the best place for your field guide?
- [ ] Your personal notes :: Lost when you leave.
- [ ] Your own company's internal wiki, so that colleagues benefit :: The customer owns the system and needs it more.
- [x] The customer's own wiki, updated as you learn :: It helps handover from the first week and builds goodwill.
- [ ] A final report at the end :: Too late, and half forgotten.

@cards
How to find the live tables | Compare the database's write statistics at two moments
Snapshot, act, compare | Record rows, perform one action in a test system, see what changed
Why test keys by counting | Assumed keys that repeat multiply rows silently in joins
Four hiding places of logic | Triggers, scheduled jobs, client application, people
Three sources of an established fact | Data, system behaviour, a person
Rule for mismatching totals | Examine what the extra rows share; never filter until it fits
