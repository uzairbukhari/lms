---
title: Checkpoint: agents and Claude Code
kind: checkpoint
summary: Fifteen questions in exam style on domains 1 and 3, together almost half of the exam.
minutes: 30
---
@objectives
- Recognise in seconds whether judgement or a guarantee is required
- Trace faults in multi-agent systems to their origin
- Choose the right place for every kind of configuration

## Two scenarios

**A. Customer support agent.** Built with the Agent SDK. Tools: `get_customer`, `lookup_order`, `process_refund`, `escalate_to_human`. Goal: solve 80 % of cases at first contact and know when to hand over.

**B. Code generation with Claude Code.** A team of nine works on a monorepo with a web interface, an API and shared packages. Claude Code is used for features, restructuring and documentation, and in CI for reviews.

:::pitfall Reading too fast
"Usually", "always", "in 45 files", "a new colleague", "after the weekend": in most questions, one such detail decides. Find it before you read the options.
:::

:::reveal Warm up: "The coordinator should start three subagents in parallel, but they run in sequence." Name the cause in one sentence.
The coordinator makes one Task call per turn and not three in the same answer.
:::

@quiz
? single: (A) The agent ends after "I'll check your order." without having checked. The code ends as soon as the answer contains text. What do you change?
- [ ] Forbid text before tool calls :: Symptom, and unreliable.
- [x] End only at `stop_reason == "end_turn"`, and run tools at `tool_use` :: The right signal.
- [ ] Search for "check" in the text :: Language is no signal.
- [ ] Always run at least three turns :: Arbitrary.

? single: (A) In 12 % of cases `process_refund` is called without prior verification. The most effective measure:
- [ ] Emphasise in the system prompt that verification is mandatory, and give two worked examples of the order :: Remains probabilistic.
- [ ] Examples with the correct order :: Likewise.
- [x] Block `lookup_order` and `process_refund` in code until `get_customer` has returned a verified ID :: Guarantee.
- [ ] A classifier for each message :: Misses the problem.

? single: (A) The three systems return dates in three formats, and the agent miscalculates deadlines. What is best?
- [ ] Explain the formats in the prompt :: Costs thinking and tokens each time.
- [x] A `PostToolUse` hook that converts all dates into one format :: Reliable, before the model sees them.
- [ ] A tool `convert_date` that the agent calls whenever it meets an unfamiliar format :: Extra step, easily forgotten.
- [ ] Ask the customer for the date :: No.

? single: (A) A customer writes: "I want to speak to a person now." The agent could solve the matter. What does it do?
- [ ] Solve it first, then offer :: Ignores an explicit wish.
- [x] Hand over at once :: Explicit requests are honoured.
- [ ] Ask for the reason twice :: Obstruction.
- [ ] Analyse the mood and then decide :: Not needed: the wish is clear.

? single: (Research) The verifier receives "Check the findings from before" and answers that it has none. Why?
- [ ] Its context window is full :: It is empty.
- [x] Subagents do not inherit context; the findings must be in the task :: Pass on explicitly.
- [ ] It lacks a tool :: Perhaps, but that is not the message.
- [ ] The coordinator is too slow :: No.

? single: (Research) A report on "electric mobility" deals only with cars. The log shows three tasks: "electric cars in Europe", "… in Asia", "… in America". What is the cause?
- [ ] The search agent :: It searched for what it was told to.
- [x] A division of work by the coordinator that is too narrow :: Buses, lorries, bicycles and trains were missing.
- [ ] The final agent :: It had no material.
- [ ] Too few tokens :: No.

? single: (B) Rules for React components should apply only when working on files in `apps/web/**/*.tsx`. Where?
- [ ] In the main CLAUDE.md :: Always loaded.
- [x] In `.claude/rules/react.md` with `paths: ["apps/web/**/*.tsx"]` :: Loaded on demand.
- [ ] In a skill `/react` :: Someone would have to call it.
- [ ] In each developer's `~/.claude/CLAUDE.md`, under a heading for React :: Not shared.

? single: (B) A command `/review` should be available to all nine after cloning. Where is it stored?
- [x] In `.claude/commands/` or `.claude/skills/` in the repository :: Shared by Git.
- [ ] In `~/.claude/commands/` :: Private.
- [ ] In `.mcp.json` :: For servers.
- [ ] In CLAUDE.md :: For instructions.

? single: (B) "Migrate from library X to Y, about 45 files, two ways of integrating are possible." How do you begin?
- [ ] Directly, file by file :: The way of integrating is still undecided.
- [x] In plan mode, compare the two ways, then implement :: There is something to decide.
- [ ] Distribute the files among nine people and combine the results afterwards :: Nine different solutions.
- [ ] As a nightly batch :: No tool loop in batches.

? single: (B) A skill that explores the architecture leaves 400 lines in the conversation, and later answers get worse. What do you add?
- [ ] `allowed-tools: Read` :: Limits tools, not output.
- [x] `context: fork` :: Its work remains separate, and only the result returns.
- [ ] `argument-hint` :: No.
- [ ] "Be brief" :: Lowers the number of lines, not the principle.

? single: (B) CI review: the job never ends. What is the first thing you look for in the command?
- [x] `-p` :: Without it Claude waits for input.
- [ ] `--verbose` :: No influence.
- [ ] `--model` :: No.
- [ ] A larger machine :: No.

? multi: Which rules belong in hooks or permissions and not in CLAUDE.md?
- [x] No changes to `migrations/` without approval :: Must always hold.
- [x] Secrets are never read :: Must always hold.
- [ ] We prefer small functions :: A matter of judgement.
- [x] Format every file after editing :: A normal program does it reliably.
- [ ] Explain changes in clear language :: Style.

? match: Match the situation to the session strategy
- continue yesterday's work, nothing has changed => resume
- try two approaches from the same state => fork_session
- many files have been rebuilt since => new session with a summary
- history full of old search results => /compact
> Valid, branching, stale, overfull.

? order: Order a good handoff to a person
= who and what is concerned | what has been established | why it is being handed over | what is recommended | what was promised to the customer
> Complete without knowledge of the conversation.

? single: (B) A colleague suggests letting the session that wrote a feature check it "with maximum thinking". Your answer:
- [ ] Good idea, more thinking finds more :: It remains within its own reasoning.
- [x] Better a new instance with only the diff and the criteria :: An independent view finds what the author overlooks.
- [ ] Checking is superfluous if tests pass :: No.
- [ ] Rather three passes in the same session, each asked to be more critical :: The same view three times.
