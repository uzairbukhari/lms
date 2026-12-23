---
title: Tools a model can choose correctly
kind: lesson
summary: The description is the interface. How to write tools that are neither confused nor misused, and how many an agent should have.
minutes: 30
---
@objectives
- Write tool descriptions with purpose, limits and examples
- Repair overlapping tools
- Distribute tools among agents
- Shape results so that context is not wasted

## How a model chooses

The model sees names, descriptions and parameter schemas. Nothing else. It does not see your code, your wiki, or the reason why there are two similar functions. If it makes the wrong choice, the cause is nearly always in this text.

```json
{ "name": "get_customer", "description": "Retrieves customer information" }
{ "name": "lookup_order", "description": "Retrieves order details" }
```

Both accept an "identifier". A customer writes: "What is happening with 48213?" The model guesses. The repair is not a router and not a classifier, but better descriptions:

```json
{
  "name": "lookup_order",
  "description": "Find one order by its order number (5 digits, e.g. 48213) and return its status, items and delivery dates. Use this whenever the customer refers to a purchase, delivery or return. It does NOT return account data such as address or email: use get_customer for that. Returns an empty result if the number does not exist; ask the customer to check it.",
  "input_schema": {
    "type": "object",
    "properties": {
      "order_no": { "type": "string", "pattern": "^[0-9]{5}$", "description": "Order number, 5 digits, without '#'." }
    },
    "required": ["order_no"]
  }
}
```

A good description answers five questions:

1. **What** does it do and return?
2. **When** should it be used? With typical phrasing.
3. **When not**, and what instead?
4. **Which inputs** in which format, with an example?
5. **What happens in special cases**, such as nothing found?

:::key The first and cheapest repair
When a tool is chosen wrongly, first improve the description. It costs minutes and treats the cause. Examples in the prompt, routing layers and merged tools come later, if at all.
:::

:::check
? single: The agent keeps choosing the wrong one of two tools. What do you repair first?
- [x] The descriptions
- [ ] The model, by moving to the most capable one
- [ ] The number of retries
> It is the cheapest repair, and nearest to the cause.
:::

## Overlap

`analyze_content` and `analyze_document` do almost the same. No description saves names like these. Three repairs:

- **Rename** according to purpose: `extract_web_results`.
- **Split** a general tool into precise ones: `analyze_document` becomes `extract_data_points`, `summarize_content` and `verify_claim_against_source`.
- **Merge** when the model always needs both: instead of `list_slots`, `check_slot` and `book_slot`, perhaps `book_first_free_slot(after, before)`.

Also check the **system prompt** for words that point at a tool unintentionally. "Always analyse documents carefully" can cause `analyze_document` to be called where a simple read was enough.

## How many tools?

The more there are, the harder the choice. Four to five suitable tools per agent work more reliably than eighteen. And an agent with tools outside its role will use them: a summarising agent with web search begins to search.

So: **each agent only what its role needs**. If the summarising agent has to check a simple fact in 85 % of its cases, one narrow tool `verify_fact` is worthwhile. The complicated 15 % still go through the coordinator. It is not a question of purity but of frequency.

**Restrict instead of generalising.** `load_document(url)`, which only accepts addresses of documents, is better than `fetch_url(url)`, which can fetch anything.

:::beyond Many tools today
If you really need hundreds of tools, tool search is available: definitions are marked with `defer_loading` and only loaded when the model looks for them. This saves context and keeps the choice small. It does not replace clear descriptions, because these are what is searched.
:::

## Results are context too

A lookup returns 40 fields. Five matter. After ten calls, 350 useless values stand in the history, are sent again each time and distract.

- Return what is needed for the **next decision**.
- Names that speak: `status: "in_transit"` and not `st: 4`.
- For long lists: the first 20, the total count and how to get more.
- For large results: write to a file or store and return a reference and a summary.

:::pitfall One tool for each endpoint
Turning an existing API one to one into tools gives 60 tools in the language of programmers. A model works in the language of **tasks**. Ask: which five things does an employee do with this system? Build those.
:::

:::check
? single: Which tool is the better design?
- [x] `load_document(url)`
- [ ] `do_everything(action, target, options, format, mode)`
- [ ] `fetch_url(url)`
> Restrict instead of generalising. It only accepts addresses of documents.

? single: A lookup returns 40 fields and the agent needs five. What do you do?
- [x] Return the five
- [ ] Ask the model to ignore the rest
- [ ] Choose a model with a larger context window
> Results stay in the context and are paid for on every turn.
:::

## Work it out

:::reveal An agent has `search_kb` ("searches the knowledge base") from your MCP server and also the built-in Grep. It nearly always uses Grep and overlooks the better results. What do you change first?
The description of the MCP tool. It says neither what is in the knowledge base nor why it is better. "Semantic search over 12,000 internal articles about products, faults and policies. Finds matches even if other words are used. Prefer this to Grep for all questions about how our products work. Returns title, excerpt and link of the 10 best articles." Now the model has a reason.
:::

:::reveal Design a tool for "refund up to £500 allowed, above it a person decides". What belongs in the description, what in the code?
In the description: purpose, required verified customer ID and order number, limit of £500 and what to do above it (`escalate_to_human`). In the code: the same limit, enforced, with a structured error if exceeded. The description lets the model do the right thing in most cases. The code makes sure in all.
:::

@quiz
? single: The agent often confuses `get_customer` and `lookup_order`, both with one-line descriptions. What is the most effective first step?
- [ ] A classifier in front that reads the question and leaves only the right tool visible to the model :: Over-engineered before the cause is fixed.
- [ ] Merge the two into one tool :: Possible, but more effort, and it hides the problem.
- [x] Extend the descriptions by inputs, examples, limits and "use the other one if …" :: Cause, small effort.
- [ ] Eight examples in the system prompt :: Costs tokens in each request, and the reason remains.

? multi: What belongs in a good tool description?
- [x] When it should not be used and what instead :: Limits against neighbours.
- [x] Input format with an example :: Avoids wrong arguments.
- [x] What happens when nothing is found :: So that empty is not taken for an error.
- [ ] The programming language of the implementation :: Irrelevant to the choice.

? single: An agent that only summarises starts to search the web. The most likely cause is:
- [ ] The model is disobedient :: It uses what it is offered.
- [x] It was given a search tool that does not belong to its role :: Limit tools by role.
- [ ] The texts are too short :: No.
- [ ] A higher effort setting :: Not the cause.

? single: The summarising agent must check a simple fact in 85 % of cases and goes back through the coordinator each time. What is best?
- [ ] Give it all search tools :: Too much for its role.
- [x] Give it one narrow `verify_fact` tool and leave complicated cases with the coordinator :: Suited to frequency.
- [ ] Forbid checking :: Quality suffers.
- [ ] Collect all the questions until the end and have them answered together by the search agent :: Blocks when later parts depend on them.

? type: Roughly how many tools per agent does the guide regard as reliable, rather than 18? Answer "4-5".
= 4-5 | 4 to 5 | 4–5 | four to five | 5 | 4
> Four to five that fit the role.

? single: A lookup returns 40 fields, five are needed. Where do you reduce?
- [ ] In the prompt: "ignore the other fields" :: They still occupy context in each turn.
- [x] In the tool, before the result enters the context :: Then they cost nothing and do not distract.
- [ ] In the final answer :: Too late.
- [ ] Nowhere, since one million tokens of context is enough :: Attention is scarce, not only space.

? single: `fetch_url` is used to load arbitrary pages, although only documents are meant. Better:
- [ ] A sentence of warning in the prompt :: Probabilistic.
- [x] A tool `load_document` that checks the address in code :: Narrow by construction.
- [ ] A second agent as a supervisor :: Too much.
- [ ] More tokens :: No.

? match: Match each symptom to the repair
- two tools with nearly the same name => rename or combine
- one tool does five different things => split into precise tools
- the prompt contains words that sound like a tool => rephrase the prompt
- three tools always used in the same sequence => one tool for the whole task
> Look at how the model really uses them.

@cards
What a model sees of a tool | Name, description and parameter schema, nothing else
First repair for wrong tool choice | Improve the description
Five questions for a description | What, when, when not, which inputs, what in special cases
Number of tools per agent | Four to five that suit its role
Tools and APIs | Build tools for tasks, not one per endpoint
Trim results where? | In the tool, before they enter the context
