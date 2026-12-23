---
title: Models and token economics
kind: lesson
summary: Which Claude model for which job, how a bill is made up, and how to calculate the cost of a system before you build it.
minutes: 30
---
@objectives
- Compare the current models by capability and price
- Calculate the cost of a request and of an agent run
- Choose a model by cost per successful result
- Use effort, caching and batches as levers in a sensible order

:::beyond Beyond the exam
Prices and tokenisation are not tested in CCAR-F. They decide, however, whether your architecture is approved. As of December 2026; prices change, so check the pricing page before you quote them.
:::

## The family

| Model | Input per million tokens | Output per million | Suited to |
|---|---|---|---|
| Claude Fable 5.2 | $8 | $40 | the hardest reasoning, very long autonomous work |
| Claude Opus 5.6 | $4 | $20 | the default for demanding work, coding, agents |
| Claude Sonnet 5.6 | $2 | $10 | high volume at high quality |
| Claude Haiku 5.5 | $0.10 (up to 100,000 tokens of prompt; $0.50 beyond) | $0.50 ($2.50 beyond) | classification, extraction, simple subagents |

All four accept a context of up to one million tokens and produce up to 128,000 output tokens.

A **token** is a piece of a word. As a rough guide, 1,000 tokens are about 700 to 750 English words. Other scripts, such as Arabic and Urdu, and code often need more. Do not estimate with a tokeniser from another vendor, but count with the API's own token counting endpoint.

## Two rules of arithmetic

**Output costs five times as much as input**, for every model in the table. Shortening an answer from 1,000 to 400 tokens saves as much as removing 3,000 tokens from the prompt.

**In a loop, the input grows.** Each turn of an agent sends the entire history again.

:::reveal Calculate: a support agent on Opus 5.6 has a system prompt with tools of 6,000 tokens. A conversation takes 8 turns. Each turn adds 1,500 tokens to the history and produces 300 output tokens. What does one conversation cost without caching?
Input over 8 turns: 8 × 6,000 for the fixed part = 48,000. The history before turn n is (n − 1) × 1,500, summed 1,500 × 28 = 42,000. Together 90,000 tokens × $4 per million = $0.36. Output 8 × 300 = 2,400 × $20 per million = $0.048. In total about **$0.41**. With 10,000 conversations a day, that is $4,100. Notice that input makes up 88 %, and most of it is **repetition**. That is what caching is for.
:::

:::check
? single: Why does a long agent loop get expensive?
- [x] Every turn sends the history again
- [ ] The price for each token rises with every turn
- [ ] Tools are billed separately
> Input grows with each turn, so trimming results pays off many times over.
:::

## Levers, in this order

1. **Remove waste.** Tool results with 40 fields of which 5 are needed. Tools nobody calls.
2. **Prompt caching.** A repeated prefix is read for a small fraction of the input price. In the example above, the fixed part becomes almost free. Details in the lesson on retrieval and caching.
3. **Batches.** Half price if the answer may take up to 24 hours.
4. **Effort.** The `effort` setting determines how thoroughly a model thinks. Lower levels suffice for routine tasks.
5. **Smaller model.** Only now, and only after measuring.

The first three lose no quality. The last two may, so they need an evaluation.

```python
response = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=16000,
    output_config={"effort": "medium"},      # low, medium, high, xhigh, max
    system=[{"type": "text", "text": POLICY, "cache_control": {"type": "ephemeral"}}],
    messages=history,
)
print(response.usage)    # input, output, cache_creation, cache_read: measure, don't guess
```

:::key Cost per result, not per token
A cheap model that needs three attempts and a human check is expensive. Compare: **total cost ÷ number of correctly completed tasks**, including human time.
:::

## Choosing properly

| | Model A | Model B |
|---|---|---|
| Cost per attempt | $0.002 | $0.03 |
| Correct at first attempt | 82 % | 97 % |
| Manual correction | $1.50 | $1.50 |
| **Expected cost** | 0.002 + 0.18 × 1.50 = **$0.272** | 0.03 + 0.03 × 1.50 = **$0.075** |

The model that is fifteen times more expensive makes the process cheaper by a factor of nearly four. If errors cost nothing, for instance when sorting suggestions, the calculation is reversed.

A sensible way of working: begin with the **strongest** model to find out whether the task can be solved at all. Once you have an evaluation set, try cheaper settings and keep the cheapest that passes. If you begin small and it fails, you do not know whether the model, the prompt or the idea is to blame.

:::pitfall The cascade as a reflex
"First Haiku, and if uncertain Opus" sounds efficient. But you need a reliable sign of uncertainty (a model's own statement is not one), you pay twice for hard cases, and the two models share no cache. Measure the simple alternative first: one strong model at low effort.
:::

:::check
? multi: Which levers save money without losing quality?
- [x] Batches
- [ ] Moving to a smaller model
- [x] Prompt caching
- [x] Removing waste from tool results
> Effort and model choice trade quality, so they come later.

? single: A cheap model is right in 82 % of cases, and a correction costs $1.50. What do you compare?
- [x] The cost for each correct result
- [ ] The number of tokens that each model needs for its answer
- [ ] The price for a million tokens
> The dearer model can make the whole process cheaper.
:::

## Thinking

Current models decide for themselves how long to think (adaptive thinking), and `effort` controls how much. Thinking tokens are billed as output. Two consequences: leave enough room in `max_tokens`, since a limit that is too low cuts off the visible answer; and do not demand "think step by step" in the prompt where the model thinks anyway.

## Work it out

:::reveal 50,000 product reviews are to be classified overnight. Each has 200 tokens, the instructions 800, the answer 20. Compare Haiku 5.5 as a batch with Opus 5.6 as a batch.
Input: 50,000 × 1,000 = 50 million tokens. Output: 1 million. Haiku: 50 × $0.10 + 1 × $0.50 = $5.50, half as a batch: **$2.75**. Opus: 50 × $4 + 1 × $20 = $220, as a batch **$110**. The question then is whether Opus is better on *your* 200 labelled examples, and whether the difference is worth $107 a night. For simple sentiment probably not. For fine legal distinctions, perhaps.
:::

@quiz
? type: For all models in the table: how many times more does an output token cost than an input token?
= 5 | five | 5x | five times
> Factor five. Short, precise outputs are a cost lever.

? single: Why does an agent's cost grow faster than its number of turns?
- [ ] Later turns are moved to a larger model automatically :: No.
- [x] Every turn sends the complete history again as input :: The sum grows roughly with the square of the turns.
- [ ] Tools are billed separately :: Not the main effect.
- [ ] The price per token rises :: It is constant within a price tier.

? order: Order the levers from "no loss of quality" to "needs evaluation"
= remove waste | cache the repeated prefix | use batches where time allows | lower the effort | switch to a smaller model
> The free gains first.

? single: Model A costs $0.002 and is 82 % correct, model B $0.03 and 97 %. A correction costs $1.50. Which is cheaper?
- [ ] A, because it costs a fifteenth per call and most tasks succeed :: Corrections dominate.
- [x] B: $0.075 against $0.272 per finished task :: Count cost per correct result.
- [ ] Equal :: No.
- [ ] It cannot be calculated :: It can, as above.

? single: How should you begin a new, difficult task?
- [ ] With the smallest model, to save money :: If it fails, you do not know why.
- [x] With the strongest, to see whether it can be solved, then go down with an evaluation set :: Separate feasibility from cost.
- [ ] With a cascade of three models :: Complexity before knowledge.
- [ ] With the average model, as a compromise between price and quality, and change it only on complaints :: It answers neither question.

? type: What discount does the batch interface give? Answer in per cent.
= 50 | 50% | 50 % | half
> 50 %, in return for processing within up to 24 hours.

? multi: Which statements about thinking are right?
- [x] Thinking tokens are billed as output :: So effort influences cost.
- [x] A `max_tokens` that is too small can cut off the visible answer :: Thinking counts towards the limit.
- [ ] "Think step by step" is always necessary :: Current models think of their own accord.
- [x] `effort` controls the thoroughness :: From low to max.

? single: What is the most reliable way to determine token counts?
- [ ] Divide characters by four :: A rough guide, wrong for other scripts.
- [ ] The open tokeniser of another vendor, corrected by a fixed factor of 1.3 :: It splits differently.
- [x] The API's token counting endpoint and the `usage` field in the response :: Measured, not estimated.
- [ ] Count words :: No.

@cards
Prices of Opus 5.6 (Dec 2026) | $4 input, $20 output per million tokens
Ratio of output to input price | Five to one across the current family
Cheap levers before expensive ones | Remove waste, cache, batch, then effort, then a smaller model
Right measure for choosing a model | Total cost per correctly completed task, including human time
Why agents become expensive | The full history is sent again in each turn
Weakness of model cascades | No reliable signal of uncertainty, double payment, no shared cache
