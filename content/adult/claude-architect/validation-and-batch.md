---
title: Validation, retries, batches and review
kind: lesson
summary: What to do when the shape is right and the content wrong, when retrying is pointless, and how to process a hundred thousand documents.
minutes: 30
---
@objectives
- Build a loop of validation and targeted retry
- Recognise when a retry cannot succeed
- Decide between synchronous and batch processing
- Use independent and multi-pass review

## Retry with information

A failed validation is useful information. Do not simply send the same request again, but say what was wrong:

```python
def extract(document, attempts=3):
    messages = [{"role": "user", "content": f"<document>{document}</document>\nExtract the invoice."}]
    for _ in range(attempts):
        reply = client.messages.parse(model=MODEL, max_tokens=8000, messages=messages, output_format=Invoice)
        errors = check(reply.parsed_output)           # our own rules: sums, dates, codes
        if not errors:
            return reply.parsed_output
        messages += [
            {"role": "assistant", "content": reply.content},
            {"role": "user", "content": "The extraction fails these checks:\n- " + "\n- ".join(errors)
             + "\nCorrect only what the document supports. If a value is not in it, use null."},
        ]
    return send_to_human(document, errors)
```

Three parts matter: the **original document** remains in the conversation, the model sees **its own attempt**, and the errors are **specific** ("lines add up to 1,180, total_stated is 1,280", not "invalid").

### When repeating is pointless

| Error | Retry helps? |
|---|---|
| date in the wrong format | yes |
| sum does not match, digit misread | often |
| value in the wrong field | often |
| **the information is not in the document** | **no** |
| the information is in an attachment you did not send | no: send it |

In the penultimate case each repetition only raises the pressure until the model invents something. The right reaction is `null` or a person.

:::key Learn from corrections
Store with each finding or extraction the **pattern** that triggered it, for example `detected_pattern: "date in letterhead"`. When people reject results, you can see which patterns are to blame, and improve these alone.
:::

:::check
? single: When is a retry pointless?
- [x] The information is not in the document
- [ ] Two digits were exchanged, and so the sum does not match
- [ ] The date has the wrong format
> Repeating only adds pressure, until the model invents something.
:::

## Batches

The Message Batches API processes many requests asynchronously:

- **50 % cheaper**
- result within **up to 24 hours**, often much sooner, but without a promise
- each request has a **`custom_id`** with which you match results, since the order is not guaranteed
- **no tool loop within a request**: a batch request cannot run your tool and continue with the result

| Task | Way |
|---|---|
| check before a merge, developer is waiting | **synchronous** |
| report on technical debt every night | **batch** |
| 40,000 old contracts | **batch** |
| chat with customers | synchronous |
| weekly audit | batch |

:::pitfall "Usually it only takes an hour"
Do not plan with the usual, but with the promised duration. If a blocking step depends on it, a batch is wrong, however tempting the price. If you must deliver within 30 hours and a batch can take up to 24, you must submit at least every 6 hours, or else a document that arrives just after a submission will be late.
:::

**Failures in a batch**: find them by `custom_id`, and submit only those again, changed where necessary (for example divide documents that were too long). Test the prompt on a **small sample** before you send 40,000. An error in the prompt multiplies by 40,000.

:::check
? match: Batch or synchronous?
- Check before a merge => synchronous, someone is waiting
- 40,000 old contracts => batch, half the price
> Ask who is waiting. A batch may take up to 24 hours.

? single: What links a batch result to its request?
- [x] The `custom_id`
- [ ] The time at which the request was accepted
- [ ] The order in the file
> Results may come back in any order.
:::

## Who reviews?

If you ask the same conversation "Is that right?", it remembers its own reasoning and tends to defend it. Better:

- **Independent instance.** A new request, without the history of how the work was produced, that sees only the result and the criteria.
- **Several passes.** A change with 14 files in one request gives uneven results: detailed comments on some files, superficial ones on others, even contradictions. Review **each file by itself** first, then in a **separate pass** the interplay between files.
- **Routing by confidence**, with care: a second pass may give a confidence per finding, which helps in sorting. As a threshold it is only suitable after comparison with labelled cases.

What does *not* help: a larger context window. The problem is not lack of space, but divided attention.

## Work it out

:::reveal A team wants to move two workflows to batches in order to save 50 %: (1) a check that must pass before each merge, (2) a nightly report. What do you advise?
Only (2). The first blocks people, and there is no guaranteed time under 24 hours. "Batch with a fallback to synchronous after 10 minutes" would be possible, but adds complexity to save a little. For the first, look instead at caching the repeated prefix.
:::

:::reveal In 5 % of contracts the notice period is missing in the result. A retry with the message "notice_period must not be empty" fills in all of them. The team is pleased. And you?
Alarmed. Check ten by hand: is the period in the contract at all? If not, the loop has forced inventions, and "100 % complete" is worse than 95 %. The error message should be: "If a notice period is stated, extract it with the clause. If not, null."
:::

@quiz
? single: What belongs in a good retry?
- [ ] The same request again, with a request to be more careful :: Sometimes works, teaches nothing.
- [x] The document, the failed attempt and the specific errors :: So the model can correct in a targeted way.
- [ ] Only the errors :: Without the document it can only guess.
- [ ] A higher `max_tokens` :: Only in case of truncation.

? single: When is a retry pointless?
- [ ] When the format is wrong :: It helps there.
- [ ] When the sum of the items does not match the total :: Often helps.
- [x] When the information is not in the document :: Pressure produces invention.
- [ ] When the attempt was slow :: Irrelevant.

? match: Match the task to the way of processing
- check before each merge => synchronous
- analysis of 40,000 old contracts => batch
- customer chat => synchronous, with a person waiting
- nightly report on technical debt => batch, ready by the morning
> The question is always: is somebody or something waiting?

? type: What is the name of the field with which you match batch results to requests?
= custom_id | customid | custom id
> `custom_id`. The order of the results is not guaranteed.

? single: A deadline is 30 hours, and a batch may take up to 24. How often must you submit at the latest?
- [ ] once a day :: A document can then wait 24 hours and be processed for 24: 48.
- [x] every 6 hours :: 6 waiting + 24 processing = 30.
- [ ] every 12 hours :: 12 + 24 = 36.
- [ ] every hour, in any case :: Works, but is not required.

? single: A review of 14 files at once yields contradictory, uneven findings. What is most effective?
- [ ] A model with a larger context window :: Space is not the problem.
- [ ] Ask developers to submit smaller changes :: Shifts the burden.
- [x] First review each file alone, then make a separate pass for the interplay :: Attention is no longer divided.
- [ ] Run the review three times on everything and report only what appears in all of the runs :: Suppresses real findings that appear only sometimes.

? single: Why does an independent instance find more errors than the author?
- [ ] It uses more tokens :: Not the reason.
- [x] It does not carry the reasoning that led to the errors :: A fresh eye.
- [ ] It is a larger model :: It can be the same one.
- [ ] It has access to the internet :: No.

? multi: What applies to batches?
- [x] 50 % discount :: In return for flexibility in time.
- [x] Up to 24 hours :: Without a promise of anything faster.
- [ ] They can run your tools during a request and continue :: No tool loop in a batch request.
- [x] Failed requests can be resubmitted individually :: By `custom_id`.
- [x] A small sample beforehand saves money :: Errors in the prompt multiply.

@cards
Three parts of a good retry | Document, failed attempt, specific errors
When a retry is pointless | When the information is not in the source
Batches in four facts | 50 % cheaper, up to 24 h, `custom_id`, no tool loop within a request
Batch or synchronous? | Is somebody or something waiting for the answer?
Large reviews | Each file by itself, then a separate pass across files
Best reviewer | An independent instance without the author's reasoning
