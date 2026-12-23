---
title: Managing context
kind: lesson
summary: A million tokens of space, but limited attention. What to keep, what to cut and what to write down outside the conversation.
minutes: 30
---
@objectives
- Explain why more context can make answers worse
- Preserve exact facts through summaries
- Place and trim material for attention
- Carry state across long or interrupted tasks

## Space is not attention

A large context window solves the question of whether everything **fits**. It does not solve whether the important part is **noticed**. Three effects:

- **Lost in the middle.** Material at the beginning and end is used more reliably than what lies between.
- **Dilution.** 300 irrelevant lines make one relevant line harder to find.
- **Decay through summaries.** With every condensation, "£1,284.50 by 14 March" becomes "a larger amount soon".

:::key Context is a budget
Ask of every piece: does it help with the **next decision**? If not, it does harm, even though it fits.
:::

:::check
? single: A key fact stands in the middle of 200 pages. What is the risk?
- [ ] It is cut off
- [ ] It is billed at a higher rate than the beginning and end
- [x] It gets too little weight
> Lost in the middle. Put key findings first and the question last.
:::

## 1. Hold facts outside the summary

When a conversation is summarised, numbers, dates, order numbers and promises are the first to suffer. So keep them in a **block of their own** that goes with every request unchanged:

```xml
<case_facts>
customer: C-10482 (verified 10:02)
order: 48213, laptop, £1,284.50, delivered 2026-03-02
claim: damaged on arrival, photo received
customer expects: full refund by 14 March
promised: answer within one working day (10:09)
second concern: address change, still open
</case_facts>
```

The history may be shortened. This block may not.

## 2. Trim results at the source

An order record has 40 fields, you need five. Reduce **before** it enters the history, in the tool or with a `PostToolUse` hook. Every field that is not there costs nothing in any later turn.

## 3. Arrange

For long inputs, such as results from five research agents:

- **Key findings first**, in a short overview at the top.
- Then details, under **clear headings**.
- The question or task at the **end**, after the material.

Request **structured findings** from upstream agents and not their reasoning: claim, source, date, relevance. That saves room and preserves evidence.

## 4. Externalise

**Scratchpad.** In a long investigation the agent writes important results to a file and consults it later:

```markdown
# Findings: refund logic
- Entry point: services/refund/handler.ts:41 `handleRefund`
- Limit £500 in config/limits.yaml, NOT in the code
- Open: who calls `forceRefund`? (3 places found, 1 unexplained)
```

**Delegate.** Subagents answer specific questions ("find all callers of `forceRefund`"), the main agent keeps the overview.

**Manifest for recovery.** In a run of many hours, each agent saves its state at a known location. After a crash the coordinator loads the manifest and distributes only the remaining work:

```json
{ "run": "audit-2026-03", "done": ["billing", "auth"], "in_progress": {"search": "agents/search/state.json"}, "pending": ["export"] }
```

:::check
? single: A long conversation is to be summarised. What do you keep outside the summary?
- [ ] Nothing, since the summary contains everything
- [ ] The greeting and the tone of the customer
- [x] Amounts, dates and promises
> Exact facts are the first to suffer in a summary.

? single: A run of many hours may crash. What do you prepare?
- [ ] A prompt that asks the agents to work more quickly
- [ ] A larger context window
- [x] A saved state for each agent
> A manifest lets the work continue instead of starting again.
:::

## 5. Condense and forget

`/compact` in Claude Code condenses the history when it is full of old searches. The API offers similar features:

:::beyond Beyond the exam: tools of the API
**Compaction** summarises older parts on the server when a threshold is reached. **Context editing** removes old tool results. The **memory tool** gives the agent a directory in which it can store knowledge across sessions. All three cost a little of the cache, since they change the prefix.
:::

:::pitfall Forgetting what was decided
Summaries tend to keep *what was done* and lose *why something was rejected*. An hour later the agent tries the same dead end again. Record explicitly: "Tried and rejected: Redis cache, as the data must not leave the network."
:::

## Work it out

:::reveal A support agent handles a long conversation. After 25 turns it says "your refund of about £1,300", though the amount is £1,284.50, and it has forgotten that an answer was promised by 5 pm. Diagnose and repair.
A progressive summary has rounded the amount and dropped the promise. Repair: extract amounts, dates, order numbers and promises into a persistent block of facts, sent with each request in full and excluded from summarising.
:::

:::reveal Five agents deliver 40,000 tokens of results. The final report uses mostly the first and last. What do you change?
Lost in the middle. Demand shorter, structured findings, place an overview of all five at the beginning, separate the parts by headings, and place the task at the end. If it is still too much, summarise section by section and then combine.
:::

@quiz
? single: After several summaries the agent gives approximate amounts. The best measure:
- [ ] A larger context window, so that a summary only becomes necessary much later in the conversation :: Summaries remain lossy.
- [x] Keep exact facts in a separate block that is sent with every request and never summarised :: Exactness is preserved.
- [ ] Ask the customer again :: Annoying.
- [ ] Never summarise :: Not possible in long conversations.

? single: What does "lost in the middle" mean?
- [ ] Middle tokens are deleted :: They are present.
- [x] Information in the middle of long inputs is used less reliably than at the beginning and end :: So arrange deliberately.
- [ ] The model forgets the first message :: That would be the beginning.
- [ ] The network loses packets :: No.

? order: Arrange a long input well
= overview of the key findings | details under headings | the task or question
> Important things at the beginning and end.

? single: An order query returns 40 fields, five are needed. Where do you trim?
- [x] In the tool or by a hook, before the result enters the history :: Saves in every later turn.
- [ ] In the final answer :: Too late.
- [ ] By asking the model in the system prompt to ignore the rest :: It still costs attention.
- [ ] Not at all :: Dilution.

? single: A run of many hours crashes. How do you avoid starting again?
- [ ] Resume the entire history of every agent, so that nothing which was said before the crash is missing :: Expensive and perhaps outdated.
- [x] Each agent saves its state in a manifest, and the coordinator loads it and distributes the rest :: Structured recovery.
- [ ] Buy a more stable server :: Reduces crashes, does not solve them.
- [ ] Set `max_turns` higher :: No.

? match: Match each problem to the remedy
- exact figures get lost => persistent block of facts
- verbose search fills the context => subagent with a short return
- the agent forgets findings after an hour => scratchpad file
- history full of old tool results => condense with /compact
> Four remedies, four causes.

? multi: What should a summary expressly preserve?
- [x] Amounts, dates and numbers :: They are the first to be lost.
- [x] Promises to the customer :: Otherwise they are broken.
- [x] What was tried and rejected, and why :: Or the dead end is repeated.
- [ ] Every greeting :: No.

? type: What is the name of the kind of file in which an agent records findings for later? (one word)
= scratchpad | scratch pad | notes | scratchpad file
> A scratchpad.

@cards
Context window vs attention | Fitting is not the same as being noticed
Persistent block of facts | Amounts, dates, numbers and promises; sent each time and never summarised
Lost in the middle | Place overviews at the start and the task at the end
Trim tool results | In the tool or by a hook, before they enter the history
Recovery after a crash | A manifest of saved states loaded by the coordinator
What summaries lose first | Exact figures, promises, and reasons for rejecting something
