---
title: Retrieval, long context and caching
kind: lesson
summary: Whether to search, to load everything, or to let the agent look for itself; and how caching changes the arithmetic.
minutes: 40
---
@objectives
- Decide between retrieval, long context and agentic search
- Design a retrieval pipeline and find its weak link
- Arrange prompts so that caching works
- Calculate the break-even of a cache

:::beyond Beyond the exam
Embeddings, vector databases and the inner workings of caching are not in CCAR-F. In practice, this is one of the first questions any customer asks: "How does it get to know our documents?"
:::

## Three ways to knowledge

| | Long context | Retrieval (RAG) | Agentic search |
|---|---|---|---|
| Idea | load everything into the prompt | find suitable passages first, then answer | the agent searches with tools until it has enough |
| Strong for | up to a few hundred pages, questions across the whole | very large or changing collections, permissions | code, connected questions, "find out why" |
| Weak for | millions of pages | questions about the whole ("what are the main themes?") | strict limits on time |
| Cost | high per request, low with a cache | low | varies |

**Begin with the simplest that can work.** 200 pages of manual? That is about 100,000 to 150,000 tokens. Load it in full and cache it. No vector database, no splitting, no missed passages. Many retrieval systems exist only because the context window was small when they were built.

Retrieval is right if the collection does not fit, changes constantly, or if **not everyone may see everything**.

:::reveal Which way? (a) An assistant for a single contract of 80 pages. (b) 2 million support tickets. (c) "Why has checkout been slow since Tuesday?" in a repository. (d) A handbook of 400 pages, 5,000 questions a day.
(a) Long context. (b) Retrieval. (c) Agentic search: each finding determines the next step. (d) Long context with a cache: a stable prefix, high frequency, no risk of missing passages.
:::

:::check
? single: One manual of 200 pages, many questions. What do you try first?
- [ ] An agent that opens the pages one after another
- [ ] A search index with reranking
- [x] The whole manual, with a cache
> Begin with the simplest way that can work.
:::

## A retrieval pipeline and its weak links

```
documents -> split -> index (meaning + words) -> search -> rerank -> answer with sources
```

- **Splitting**: along headings and paragraphs, not after 500 characters. A passage "It amounts to 30 days" is useless without context. Give each part its **origin**: document, chapter, date, and perhaps one explanatory sentence.
- **Search by meaning and by words together.** Vectors find "terminate the contract" for "cancel". Keyword search finds `ERR-4471`. You need both.
- **Rerank**: fetch 50 candidates, let a model choose the best 5 to 10.
- **Permissions** in the search, with the rights of the person asking.
- **Answer**: only from the passages, with a source for each, and an honest "not found".

When answers are bad, measure the **two halves separately**: Was the right passage among those found? If not, repair the search. If so, repair the prompt. Most teams polish the prompt while the passage was never there.

## Caching: how it works

When a request begins with **exactly the same tokens** as an earlier one, the processed prefix can be reused. The order is fixed: **tools → system → messages**. The first difference ends the match, and everything after it is processed anew.

```python
client.messages.create(
    model="claude-opus-5-6", max_tokens=4000,
    system=[
        {"type": "text", "text": INSTRUCTIONS},
        {"type": "text", "text": HANDBOOK, "cache_control": {"type": "ephemeral"}},   # up to here: stable
    ],
    messages=[{"role": "user", "content": question}],                                  # from here: variable
)
```

| | Price relative to normal input |
|---|---|
| Writing, kept for 5 minutes | 1.25 × |
| Writing, kept for 1 hour | 2 × |
| Reading | about 0.1 ×, on Opus 5.6 and Sonnet 5.6 even 0.05 × |

### When is it worthwhile?

With a write factor of 1.25 and a read factor of 0.1: two requests without a cache cost 2.0, with a cache 1.25 + 0.1 = 1.35. **From the second request within the period, you win.** With one hour (factor 2): 2 + 0.1 + 0.1 = 2.2 against 3.0, so from the third.

:::reveal Calculate: the handbook has 150,000 tokens, with 5,000 questions a day spread evenly over 10 hours, on Opus 5.6 ($4 per million input). Cost per day for the handbook part, without and with a cache (reading at 0.05 ×)?
Without: 5,000 × 0.15 million × $4 = **$3,000**. Questions arrive every 7 seconds, so the 5-minute cache never expires, since each reading renews it. One write: 0.15 × $4 × 1.25 = $0.75. Reading: 5,000 × 0.15 × $0.20 = **$150**. A factor of 20, without changing the answer in the least.
:::

### What silently breaks it

- A **date or time** at the start of the system prompt: "Now: 14:03:22".
- A **random ID** or username in the prefix.
- **JSON with changing order** of the keys, tools in changing order.
- **Changing tools** in the middle of a conversation, since they stand first.
- Switching the **model**: caches are separate.

You notice it only in the `usage` field: `cache_read_input_tokens` is 0. Monitor this figure like an error rate.

:::key Stable at the front, variable at the back
First tools (sorted), then instructions, then documents, then the history, and last the new question. If the date is needed, put it in the **last** message.
:::

:::pitfall Shortening history and destroying the cache
In a long conversation, someone removes old messages from the beginning in each turn "to save tokens". This changes the prefix each time, and nothing is ever read from the cache. Rarely and in large steps is cheaper than constantly and in small ones.
:::

:::check
? single: `cache_read_input_tokens` is always 0. Which cause fits?
- [ ] The question comes last
- [x] The prompt begins with the time
- [ ] The system prompt has not changed for several weeks
> The prefix must be exactly the same. Stable at the front, variable at the back.

? single: From how many requests does a 5-minute cache pay off?
- [ ] Only from about a hundred within the five minutes
- [x] Two
- [ ] Ten
> 1.25 + 0.1 = 1.35, compared with 2.0 without a cache.
:::

## Work it out

:::reveal A team has a RAG system for 180 pages of guidelines. 15 % of answers miss an exception that is stated in another chapter. They want to test a better embedding model. What do you suggest?
Leave out retrieval altogether: 180 pages are roughly 100,000 tokens. Load everything, cache it, demand sources. Exceptions in other chapters are then in view. Compare both on 50 labelled questions before you invest further in the search.
:::

@quiz
? match: Match each situation to the approach
- one manual of 200 pages, many questions => long context with a cache
- 3 million documents with access rights => retrieval
- investigate the cause of a fault in a repository => agentic search
- questions about error codes such as ERR-4471 => keyword search in addition to meaning
> Size, rights, type of question.

? order: In which order does the prefix for caching run?
= tools | system | messages
> A change to the tools therefore invalidates everything after them.

? single: `cache_read_input_tokens` is always 0. The system prompt begins with "Today is 14 March, 10:42:17". What do you do?
- [ ] Keep the cache for longer, for example for one hour :: The text changes every second.
- [x] Move the time into the last message, or leave it out :: The prefix becomes stable.
- [ ] Set more breakpoints :: They all come after the change.
- [ ] Use a larger model :: No.

? type: Write factor 1.25, read factor 0.1. What do two requests cost with a cache, in units of one normal input?
= 1.35
> 1.25 + 0.1 = 1.35, against 2.0 without a cache.

? single: A RAG system answers badly. What do you measure first?
- [ ] The length of the answers compared with last month :: A side issue.
- [x] Whether the right passage was among those found :: It separates a search problem from an answer problem.
- [ ] The number of vectors :: No.
- [ ] User satisfaction :: Important, but does not locate the fault.

? single: Why does splitting after a fixed 500 characters often do harm?
- [ ] The database cannot store it :: It can.
- [x] Sentences lose their context: "It amounts to 30 days" says nothing by itself :: Split by meaning and add the origin.
- [ ] 500 is an even number :: No.
- [ ] Vectors need at least 1,000 characters each before they can be compared with one another :: No.

? multi: What destroys the cache unnoticed?
- [x] Tools in changing order :: They stand at the very front.
- [x] Unsorted JSON keys :: Different characters, no match.
- [x] Removing the oldest message in every turn :: The prefix changes constantly.
- [ ] A new question at the end :: That is just as intended.
- [x] Switching the model :: Caches are separate by model.

? single: Which question is poorly suited to classic retrieval?
- [ ] "What is the notice period in contract 4471?" :: One passage is enough.
- [x] "What are the five most frequent complaints in all reports?" :: Needs the whole and not single passages.
- [ ] "Which form do I need for holidays?" :: One passage.
- [ ] "What does ERR-4471 mean?" :: Keyword search.

@cards
Three ways to give a model knowledge | Long context, retrieval, agentic search
First thought with up to a few hundred pages | Load everything and cache it
Hybrid search | Meaning (vectors) and words together
Diagnosis of bad RAG | Was the right passage found? No: repair the search. Yes: repair the prompt
Order of the cached prefix | Tools, system, messages; the first change ends the match
Cache prices | Write 1.25 × (5 min) or 2 × (1 h), read about 0.1 × or less
