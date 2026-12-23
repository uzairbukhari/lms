---
title: Errors an agent can recover from
kind: lesson
summary: "Operation failed" helps nobody. Categories, retry hints and the difference between "nothing found" and "could not look".
minutes: 25
---
@objectives
- Return structured errors with `is_error`
- Distinguish four categories of errors
- Separate an empty result from a failure
- Decide what is handled locally and what is passed on

## An error is a message to the model

If a tool fails, the agent has to decide: try again, ask differently, inform the customer, hand over? To do so it needs information. "Operation failed" leaves only guessing.

In the Messages API you return a `tool_result` with `is_error: true`. (In MCP the field is called `isError`.) What matters is the content:

```json
{
  "type": "tool_result",
  "tool_use_id": "toolu_01A...",
  "is_error": true,
  "content": "{\"category\":\"business\",\"retryable\":false,\"message\":\"Refund of £740 exceeds the £500 limit for automatic refunds.\",\"next\":\"Call escalate_to_human with the order number and the amount.\"}"
}
```

Four pieces of information: **category**, **is retrying worthwhile**, **what happened** in clear words, and **what is a sensible next step**.

## Four categories

| Category | Example | Retry? | Sensible reaction |
|---|---|---|---|
| **transient** | timeout, service overloaded | yes, after a pause | repeat, best of all in the tool itself |
| **validation** | order number with 4 digits | after correction | correct the input or ask |
| **business** | refund above the limit | no | explain, alternative, hand over |
| **permission** | no access to this account | no | hand over, do not try workarounds |

If you treat all alike, two things happen: the agent repeats a prohibited refund five times, or gives up after a single timeout.

:::key Empty is not an error
"No orders for this customer" is a **successful** search with zero results. "The order database did not respond" is a **failure**. Whoever confuses the two will either tell customers that they have no orders, although the database was down, or search in vain for something that does not exist.
:::

```python
def lookup_orders(customer_id):
    try:
        rows = with_retries(lambda: db.orders(customer_id), attempts=3)   # transient: handle here
    except DatabaseTimeout:
        return error("transient", True, "Order database did not respond after 3 attempts.",
                     "Tell the customer the system is slow, or try again in a minute.")
    if not rows:
        return ok({"orders": [], "note": "Search succeeded. This customer has no orders."})
    return ok({"orders": [slim(r) for r in rows]})
```

:::check
? match: Which kind of error is it?
- Service overloaded => transient
- Order number with 4 digits => validation
- Refund above the limit => business
- No access to this account => permission
> Only the first is worth repeating unchanged.
:::

## Where is it handled?

**Locally, if possible.** Short-term failures are repeated in the tool or in the subagent. The coordinator does not need to learn about each hiccup.

**Pass on what cannot be solved**, together with what was tried and what is available:

```json
{
  "status": "partial",
  "attempted": "3 searches in the patent database for 'solid-state battery 2025'",
  "failure": { "category": "transient", "detail": "Timeout after 30 s, 3 times" },
  "partial_results": [ "... 4 hits from the first search ..." ],
  "alternatives": [ "Use the public register, with a delay of 2 weeks" ]
}
```

With this the coordinator can decide: carry on with four hits, ask another agent, or mark the gap in the report.

Two extremes are wrong, and popular as distractors in the exam:

- **Swallowing**: return an empty list as "success". The final report looks complete and is not.
- **Aborting everything**: a single timeout ends the whole research, although nine of ten sources have delivered.

:::pitfall Raw technical errors
A stack trace of 200 lines costs context and gives no guidance. It may also contain internal paths or secrets. Write it to your log with an ID, and give the model the sentence plus the ID.
:::

:::check
? single: A search finds nothing. Is that an error?
- [ ] Yes, but only when the user expected to find something
- [x] No, it is a valid result
- [ ] Yes, with `is_error: true`
> Empty is not an error. Confusing the two causes needless retries or false conclusions.

? single: A subagent gets a timeout that it cannot solve. What does it report?
- [ ] Nothing, and the whole research run is stopped
- [x] What it tried, and what it has
- [ ] An empty list
> Swallowing and aborting are the two popular distractors.
:::

## Tone towards the customer

For business errors, a customer-friendly explanation helps, since the model may pass it on nearly word for word: "Refunds above £500 are checked by a colleague. This usually takes one working day." Otherwise it invents a reason.

## Work it out

:::reveal A payment tool answers "Error 409". The agent repeats the payment three times. What went wrong, and what should the message say?
409 usually means a conflict: the payment probably exists already. The agent does not know and treats it as a passing fault. Better: `category: "business"`, `retryable: false`, "A payment of £49.90 for order 48213 was already recorded today at 10:14.", `next: "Do not pay again. Confirm to the customer that the payment has arrived."` In addition, the tool itself should have an idempotency key, so that even a stubborn agent cannot pay twice.
:::

@quiz
? match: Match each error to its category
- the service does not respond => transient
- the date is written as 31/02/2026 => validation
- a refund exceeds the limit => business
- no rights to this account => permission
> Only the first is worth repeating unchanged.

? single: A search in the order database finds nothing. What should the tool return?
- [ ] `is_error: true` with "nothing found" and a note that a retry is not worthwhile :: The search was successful.
- [x] A successful result with an empty list and a note that the search worked :: Empty is an answer.
- [ ] Nothing at all :: The model would have to guess.
- [ ] A made-up example :: No.

? single: After a timeout a subagent returns an empty list marked "success". What is the consequence?
- [ ] The coordinator repeats the search :: It has no reason to.
- [x] The final report looks complete although a source is missing :: Swallowed errors are invisible.
- [ ] The system stops :: No, unfortunately.
- [ ] The model notices the missing data itself :: Hardly possible.

? single: Where should a brief network fault be handled?
- [x] Locally, in the tool or subagent, by repeating it a few times :: The coordinator only hears of what cannot be solved.
- [ ] In the coordinator, always, since only it has the overview of all agents :: Overloads it with details.
- [ ] By the user :: No.
- [ ] In the system prompt :: Prompts do not repair networks.

? multi: What should a subagent send on failure?
- [x] The type of failure :: To decide on repetition.
- [x] What was attempted :: So that nobody does the same again.
- [x] Partial results :: Often enough to carry on.
- [x] Possible alternatives :: The coordinator can choose.
- [ ] The complete stack trace :: Belongs in the log.

? type: In the Messages API, which field of a `tool_result` marks a failure?
= is_error | iserror | is_error: true | isError
> `is_error`. In MCP it is `isError`.

? single: One of ten research sources fails for good. What is the best behaviour?
- [ ] Cancel the entire research :: Disproportionate.
- [ ] Finish with nine and say nothing about it, as nine sources are enough for a report :: The reader is deceived.
- [x] Finish with nine and state in the report which area is thinly covered :: Useful and honest.
- [ ] Repeat without end :: No.

? single: Why is `retryable: false` useful for a business error?
- [ ] It makes the answer shorter :: No.
- [x] It prevents useless repetitions and points to another way :: The limit does not change on the fifth attempt.
- [ ] The API requires it :: It is your convention, not a field of the API.
- [ ] It hides the error from the customer until an employee has looked at it :: The opposite: you explain it.

@cards
Four contents of a good error | Category, retry worthwhile?, what happened, next step
Four error categories | Transient, validation, business, permission
Empty result vs failure | Successful search with zero hits vs search that did not take place
Two extremes to avoid | Swallowing errors; aborting everything because of one
Local or passed on? | Repeat brief faults locally; pass on what cannot be solved, with partial results
Stack traces | Into your log, not into the context
