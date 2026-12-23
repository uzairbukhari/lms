---
title: Writing back to legacy systems
kind: lesson
summary: Reading is forgivable, writing is not. How to change data in an old system safely, once, and with a trail.
minutes: 35
---
@objectives
- Decide when to write back at all
- Use the safest available write path
- Prevent duplicates with idempotency keys and an outbox
- Reconcile two systems that will sometimes disagree

## The value is in the action

A suggestion that a planner has to type into the old system by hand is half a product. People will copy the first ten and forget the rest. At some point your software has to **act**: create a work order in TOPS.

From this moment errors become physical. A wrong dashboard annoys; a wrong work order puts a 30-tonne container in the wrong place.

## Ladder of write paths

Choose the highest rung the customer has:

1. **An official API** or web service of the system.
2. **A supported import**: a file format or an interface table which the system itself reads and validates.
3. **A stored procedure** that the application itself uses.
4. **Robotic operation of the screen**, which at least passes through its validation.
5. **Direct writes to its tables.** Almost never.

:::pitfall The tempting INSERT
A direct `INSERT` into the tables of another system looks like the shortest way. It bypasses checks, triggers that depend on session variables, caches and the vendor's support contract. The row is there, the screen shows it, and three weeks later the month-end closing fails. If there is truly no alternative, get the written agreement of the system owner and vendor, and test the complete business cycle, including month-end.
:::

:::check
? single: Which way of writing back is the last resort?
- [ ] The stored procedure that the application itself calls
- [ ] A supported import file
- [x] A direct INSERT into the tables
> It skips every rule that the application enforces.
:::

## Exactly once does not exist. Effectively once does.

Your service sends a work order. The network fails before the answer arrives. Did TOPS create it? You cannot know. If you repeat, there may be two. If you do not, perhaps none.

The way out: give each intention a **key** that remains the same for every repetition, and let the receiver recognise it.

```python
def create_work_order(move):
    key = f"yardplan-{move.id}-v{move.version}"        # stable for this intention
    existing = tops.find_order(external_ref=key)       # did an earlier attempt succeed?
    if existing:
        return existing.id
    return tops.create_order(external_ref=key, visit=move.visit_id, target=move.target)
```

Almost every old system has a free field that can hold the reference: "remarks", "external number", "customer reference". If two processes might do this at the same time, a unique constraint or a lock is needed too, since "look, then write" has a gap between the two.

## The outbox

A second gap lies on your own side. The planner clicks *accept*. You save this in your database, and then call TOPS. If the service crashes in between, the planner sees "accepted", and TOPS knows nothing.

Write the decision and the **task to send it** in one transaction, and let a separate worker deliver:

```sql
BEGIN;
UPDATE suggestion SET status = 'accepted', decided_by = :user WHERE id = :id;
INSERT INTO outbox (id, kind, payload, created_at)
VALUES (:key, 'work_order', :payload, now());
COMMIT;
-- worker: read outbox, send with the key, mark as sent, retry with growing pauses
```

Either both exist or neither. The worker may try as often as it likes, because the key makes repetition harmless.

And show the user the truth: *accepted, being sent* → *confirmed in TOPS, order 88213* or *failed: container is blocked by customs*. Three states, not one green tick.

:::check
? single: The connection breaks after sending a work order. How do you avoid a duplicate?
- [x] Send again with the same key
- [ ] Never send anything a second time
- [ ] Wait for an hour, and then create a new work order
> The receiver recognises the key. Exactly once does not exist, effectively once does.

? single: What does the outbox guarantee?
- [x] Decision and send task are saved together
- [ ] That the old system accepts the order
- [ ] That messages arrive within a few seconds of the decision
> Both exist or neither does. A separate worker then delivers.
:::

## People in the loop, by risk

| Action | Reversible? | Suggested control |
|---|---|---|
| Add a note to a container | yes | automatic |
| Create a work order for a normal move | yes, at some cost | one click by the planner |
| Move hazardous goods | limited | a second person confirms |
| Release a container from customs | no | not by your software |

Begin one level more careful than you think necessary, and loosen with evidence: "In 1,900 suggestions of this type the planner changed none in six weeks. Shall we let them go through automatically?" The customer decides this, not you.

## Reconcile

However careful you are, the two systems will drift apart. Someone cancels the order in TOPS by hand, an import fails. So compare them **daily**:

- in ours, but not in theirs
- in theirs, but not in ours
- in both, but different

Give each category a rule: which system wins, who is informed. **One system is the master for each field**, and it should be written down which. Two masters mean a tug-of-war in which each run overwrites the other's.

:::anchor Key, outbox, reconcile
**Key**: repeat without duplicating. **Outbox**: decide and send without a gap. **Reconcile**: notice what slipped through anyway. Three nets, one below the other.
:::

## Be able to stop

Before the first automatic write, build a switch that stops all writes within seconds and that the customer's staff can operate, without you, at 3 am. Practise it once with them.

## Work it out

:::reveal The old system has no field for an external reference. How do you prevent duplicates?
Search for a natural key: the same visit, the same target, status open, created within the last hours. Before you repeat, query for such an order. That is weaker than a real key, because a person could have legitimately created the same order, but in practice it is usually enough. Record what you found, and let the daily reconciliation catch the rest.
:::

@quiz
? order: Order the write paths from safest to riskiest
= official API | supported import | stored procedure of the application | direct table writes
> The further you get from the paths the vendor intended, the more checks you bypass.

? single: The connection fails after you have sent a work order. What do you know?
- [ ] The order was not created, so it must be sent again :: It may have been.
- [ ] The order was created :: It may not have been.
- [x] Nothing certain, so repeating must be safe :: That is why each intention has a stable key.
- [ ] The system is down :: Perhaps only the answer was lost.

? single: What problem does an outbox solve?
- [ ] Slow networks :: It tolerates them but is not for that.
- [x] A crash between saving your decision and calling the other system :: Decision and task are stored in one transaction.
- [ ] Too many emails :: Nothing to do with email.
- [ ] Wrong data types that the other system would refuse to accept :: No.

? single: Why must the idempotency key be built from the intention and not from the time of the attempt?
- [x] Each repetition would otherwise get a new key and create a duplicate :: The key must be the same for all attempts.
- [ ] Times are hard to read :: Unimportant.
- [ ] Time zones could conflict :: A side issue.
- [ ] The other system refuses numbers that it did not generate itself :: No.

? multi: Which risks does a direct INSERT into another system's tables carry?
- [x] Bypassed validation :: The application's checks do not run.
- [x] Problems that only appear at month-end :: Downstream processes expect complete records.
- [x] Loss of vendor support :: Often stated in the contract.
- [ ] Slower performance than the API :: It is usually faster, and that is the temptation.

? single: Which control fits "release a container from customs"?
- [ ] Automatic, with a log :: Irreversible and legally sensitive.
- [ ] One click by the planner :: Not the planner's authority.
- [x] Not carried out by your software :: Irreversible, and another authority's responsibility.
- [ ] A second planner confirms each one :: Two people without authority do not make one with it.

? single: After six weeks, planners have accepted all 1,900 suggestions of one type unchanged. What now?
- [ ] Automate at once, as the evidence is clear and each confirmation costs planners time :: The customer has to decide.
- [x] Propose automation to the customer with these figures, and keep sampling :: Loosen control with evidence, not by assumption.
- [ ] Keep the click for ever :: Unnecessary work makes people careless.
- [ ] Remove the suggestions :: They work.

? type: Each field should have exactly one system that wins in a conflict. What is this system called? (one word)
= master | the master | owner | source of truth | system of record
> The master, or system of record. Two masters overwrite each other in turn.

@cards
Ladder of write paths | API, supported import, stored procedure, screen automation, direct table writes (almost never)
Idempotency key | A stable reference per intention, equal for all repetitions
Outbox pattern | Store the decision and the task to send it in one transaction; a worker delivers
Three nets for write-back | Key, outbox, daily reconciliation
Rule for conflicts | One master system per field, written down
Before the first automatic write | A stop switch the customer can operate without you
