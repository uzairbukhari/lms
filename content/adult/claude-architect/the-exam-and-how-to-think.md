---
title: The exam and how to think in it
kind: lesson
summary: What CCAR-F tests, how its questions are built, and the seven principles that decide most of them.
minutes: 30
---
@objectives
- Describe the format, domains and weights of the exam
- Recognise the construction of a scenario question
- Apply seven recurring design principles
- Know when real practice has moved ahead of the exam guide

## The facts

These figures come from the official exam guide, version 1.2 (December 2026). Check the current guide before you book, since details change.

| | |
|---|---|
| Name | Claude Certified Architect, Foundations (CCAR-F) |
| Questions | 60, all tied to scenarios |
| Time | 120 minutes, so two minutes per question |
| Scenarios | 4 of a published pool of 6 |
| Passing score | 720 on a scale up to 1,000 |
| Price | 125 US dollars |
| Validity | 12 months |

The scale is not a percentage: 720 does not mean 72 % correct. Aim for a steady 80 % in practice.

### Five domains

| Domain | Weight | Questions out of 60 | Stage here |
|---|---|---|---|
| 1. Agentic architecture and orchestration | 27 % | about 16 | 3 |
| 2. Tool design and MCP integration | 18 % | about 11 | 2 |
| 3. Claude Code configuration and workflows | 20 % | about 12 | 4 |
| 4. Prompt engineering and structured output | 20 % | about 12 | 1 |
| 5. Context management and reliability | 15 % | about 9 | 5 |

### Six scenarios

A customer support agent. Code generation with Claude Code. A multi-agent research system. Developer productivity tools. Claude Code in continuous integration. Extraction of structured data. You already know the situations before you sit down, so the text costs you no reading time if you have thought each one through once.

:::check
? single: The exam lasts 120 minutes and has 60 questions. What follows?
- [x] Two minutes for each question
- [ ] Three minutes for each question
- [ ] One minute for each question, and an hour for checking
> A first pass of 75 minutes leaves time for the marked questions.

? single: Does the passing score of 720 mean 72 % correct?
- [ ] Yes
- [ ] Only if all of the five domains were answered equally well
- [x] No, it is a scaled score
> The scale runs to 1,000 and is not a percentage.
:::

## How a question is built

A typical question describes a system, a **symptom**, and asks for the **most effective** measure. All four options sound sensible. Usually they are:

1. the right measure at the **right place**,
2. a measure that treats the **symptom** (a stronger sentence in the prompt),
3. an **over-engineered** one (train a classifier, add another agent),
4. one that solves a **different** problem.

So the question is not "would this help?" but "**which addresses the stated cause, with proportionate effort?**"

:::reveal Example. "In 12 % of cases the support agent processes a refund before it has verified the customer. The prompt already says that verification comes first. What is most effective?" Decide between: (a) stress the rule in capital letters, (b) add examples showing the right order, (c) block the refund tool in code until verification has returned a customer ID, (d) train a classifier that detects risky requests.
(c). The cause is that an instruction in a prompt is probabilistic, while a financial rule must hold every time. (a) and (b) lower the rate but never to zero. (d) is expensive and addresses something else. The word that decides is "before": a fixed order with financial consequences belongs in code.
:::

## Seven principles

They settle a large part of the exam, and much of daily practice:

1. **Code for guarantees, prompts for judgement.** If a rule must always hold, enforce it with a hook or prerequisite.
2. **Fix the cause nearest to its origin.** If the wrong tool is chosen, improve the description before you build a router.
3. **Explicit beats vague.** "Flag only bugs and security problems" beats "be conservative".
4. **Say what you do not know.** Empty fields, "unclear", structured errors. Never let the model fill gaps silently.
5. **Context is not inherited.** A subagent knows only what you pass on.
6. **A fresh eye reviews better.** The instance that wrote something is poor at finding its own faults.
7. **Measure by category.** An average of 97 % can hide a category at 60 %.

:::key Proportion
When two options are both effective, the exam prefers the **smaller** one: a better description before a new architecture, a clear criterion before a trained model. "Start with the simplest that works" is itself a tested principle.
:::

:::check
? single: A rule must hold in every case. What enforces it?
- [x] Code
- [ ] Several examples that show the model how it is done
- [ ] A firm sentence in the system prompt
> Code for guarantees, prompts for judgement.
:::

## Where practice has moved on

An exam freezes a state of knowledge. Some details of newer models differ, and in this course they are marked. Example: the guide teaches `tool_choice: "any"` to force a tool call. Current models such as Claude Opus 5.6 reject forced tool choice, and structured outputs are used instead. In the exam, answer according to the guide. At work, follow the current documentation.

:::beyond Not in the exam
According to the guide, the following are **out of scope**: fine-tuning, billing and authentication, hosting MCP servers, embeddings and vector databases, computer use, image analysis, streaming, rate limits, internals of caching and tokenisation. This course covers token economics, caching and retrieval anyway, because no architect can work without them. If you are short of time before the exam, skip `Models and token economics` and `Retrieval, long context and caching`.
:::

:::pitfall Learning answers by heart
Exam questions are reworded, and two versions of one situation may have different right answers because one detail has changed: "must always" or "usually", "one file" or "45 files", "overnight" or "blocks the merge". Underline that detail first.
:::

## A plan for the exam room

- **First pass, 75 minutes**: answer everything, mark doubtful ones, do not brood for longer than two minutes.
- **Second pass, 30 minutes**: only the marked ones.
- **The last 15 minutes**: change an answer only if you can name the detail you overlooked.

## Work it out

:::reveal Which principle decides: "Four subagents each return a summary. In the final report, sources are missing, although each subagent had found them."
Principle 4 and 5 together: information that is not passed on explicitly is lost. The remedy is a structured format that carries every claim with its source, demanded of each subagent and preserved by the coordinator. "Tell the final agent to look up sources" would treat the symptom.
:::

@quiz
? single: What does a passing score of 720 out of 1,000 mean?
- [ ] 72 % of the questions must be right :: The scale is not a percentage.
- [x] A scaled score whose relation to correct answers may vary slightly between versions :: So aim for a margin in practice.
- [ ] 720 correct points out of 1,000, that is, exactly 72 per cent of the questions answered correctly :: Invented arithmetic.
- [ ] Each domain must reach 72 % :: The total counts.

? match: Match each domain to its weight
- Agentic architecture => 27 %
- Tool design and MCP => 18 %
- Context management and reliability => 15 %
- Claude Code => 20 %, as is prompting
> The largest share goes to agents.

? single: Two options are both effective. Which does the exam usually prefer?
- [ ] The one with the most components :: Complexity is not a virtue.
- [ ] The newest technology :: Not a criterion.
- [x] The smaller one that addresses the stated cause :: Proportion is itself tested.
- [ ] The one with the longest explanation :: A test-taking myth.

? single: A rule must hold in every single case, because money is involved. Where does it belong?
- [ ] In the system prompt, in capital letters :: Still probabilistic.
- [ ] In three good examples :: Better, but not a guarantee.
- [x] In code: a hook or prerequisite :: Deterministic.
- [ ] In the tool's description :: Guides the choice and enforces nothing.

? type: How many questions of 60 fall to a domain with 20 % weight?
= 12 | twelve
> 0.20 × 60 = 12.

? multi: Which topics does the guide exclude from the exam?
- [x] Fine-tuning :: Out of scope.
- [x] Embeddings and vector databases :: Out of scope, though useful at work.
- [ ] Hooks in agent systems :: Domain 1.
- [x] Hosting MCP servers :: Out of scope. Integrating them is in scope.
- [ ] JSON schemas :: Domain 4.

? single: You read "the prompt already contains the instruction, yet it is ignored in 8 % of cases". What does the question hint at?
- [ ] The instruction needs more emphasis; look for the option with capitals or examples :: The symptom is treated again.
- [x] A prompt is not sufficient here; look for the option that enforces the rule :: A typical construction.
- [ ] The model is too small :: Rarely the intended cause.
- [ ] The figure is within tolerance :: Then it would not be a question.

? single: The guide teaches something that current models handle differently. What do you do?
- [ ] Answer in both places by the newest documentation, since the guide is only a draft :: The exam tests the guide.
- [x] Answer by the guide in the exam, and by the current documentation at work :: Know both and keep them apart.
- [ ] Skip the question :: Costs points for no reason.
- [ ] Ignore the guide :: No.

@cards
CCAR-F in numbers | 60 questions, 120 minutes, 720 of 1,000 to pass, 4 of 6 scenarios
Weights of the five domains | Agents 27, Claude Code 20, prompting 20, tools and MCP 18, context 15
Code or prompt? | Code for guarantees, prompts for judgement
Four typical options of a question | Right place, symptom, over-engineered, different problem
Subagents and context | Nothing is inherited; pass it explicitly
Who should review? | A fresh instance, not the one that produced the work
