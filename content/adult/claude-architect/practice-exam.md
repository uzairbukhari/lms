---
title: Practice exam: 60 questions
kind: capstone
summary: Four scenarios in the official proportions. Allow 120 minutes and answer without looking anything up.
minutes: 120
---
@objectives
- Complete a full-length exam under realistic conditions
- Find out by domain where to study further
- Learn from the explanation of every option

## Conditions

Set aside **120 minutes** without interruptions. No documentation, no second window. Two minutes per question on average. The real exam draws four scenarios out of six; here there are four as well.

| Part | Scenario | Questions | Domains covered |
|---|---|---|---|
| A | Customer support agent | 1 to 15 | agents 6, tools 5, reliability 4 |
| B | Claude Code in a team and in CI | 16 to 33 | Claude Code 12, prompting 4, agents 2 |
| C | Multi-agent research | 34 to 48 | agents 8, tools 4, reliability 3 |
| D | Extraction of structured data | 49 to 60 | prompting and output 8, tools 2, reliability 2 |

That gives 16 questions on agents, 11 on tools, 12 on Claude Code, 12 on prompting and output, and 9 on reliability, which matches the weights of 27, 18, 20, 20 and 15 per cent.

## The scenarios

**A. Customer support agent.** A retailer uses an agent built with the Agent SDK for returns, invoices and accounts. Tools through MCP: `get_customer`, `lookup_order`, `process_refund`, `escalate_to_human`. The goal is to solve 80 % of enquiries at first contact.

**B. Claude Code in a team and in CI.** Eleven developers work in a monorepo with a web interface, an API and infrastructure code. They use Claude Code every day and have it review pull requests in CI.

**C. Multi-agent research.** A coordinator directs agents for web search, document analysis, synthesis and reports. The results are reports with sources.

**D. Extraction of structured data.** A system reads invoices, contracts and reports of varying structure, extracts JSON according to a schema, checks it and passes it to other systems.

:::key How to use the result
80 % or more on the first attempt: you are well prepared. 65 to 80 %: repeat the stage in which most mistakes lie. Below: work through the lessons again, in particular the seven principles in the first one. Use "Retry missed questions" only **after** reading the explanations.
:::

@quiz
? single: 1 (A). The loop of the agent is to be implemented. Which condition ends it correctly?
- [ ] The answer contains a text block and is longer than one sentence :: Text can accompany a tool call.
- [x] `stop_reason` is `end_turn`, while `tool_use` leads to a further turn :: The signal intended for this.
- [ ] The answer contains a phrase such as "Is there anything else?" :: Language is not a control signal.
- [ ] Five turns have been completed, which is enough for most enquiries of this type :: Cuts off long cases.

? single: 2 (A). Audits show that in 3 % of refunds the amount exceeds the £500 limit, although the limit is in the system prompt. What do you do?
- [ ] Repeat the limit in the description of `process_refund` :: Another request, not a guarantee.
- [x] Intercept the call before execution and redirect it to `escalate_to_human` :: A hook or check in code is deterministic.
- [ ] Have a second agent review all refunds at the end of the day and report those that are too high :: Finds violations when the money has gone.
- [ ] Add examples of refunds that were handed over correctly :: Lowers the rate, no more.

? single: 3 (A). For "Where is my parcel 55190?" the agent often calls `get_customer`. The descriptions read "Gets customer data" and "Gets order data". What first?
- [ ] Put a request in front that classifies the enquiry and offers only the matching tool :: Effort before the cause is dealt with.
- [ ] Combine both into `get_information` :: Moves the ambiguity inside.
- [x] Describe inputs, typical questions and limits against the other tool :: Descriptions guide the choice.
- [ ] Remove `get_customer` from enquiries about parcels :: Needs just the classification you lack.

? single: 4 (A). `lookup_order` returns `is_error: true, "Error"` for four different problems. The agent repeats prohibited calls and gives up on brief faults. What do you change?
- [ ] Instruct the agent to try each call exactly twice :: Treats all errors alike.
- [ ] Return an empty result on errors so that the conversation continues without interruption :: Conceals failures.
- [ ] Log errors in detail for the operations team :: Useful, but no help to the agent.
- [x] Return category, whether a retry makes sense, and a comprehensible reason :: Enables the right reaction.

? single: 5 (A). A customer reports three problems in one message. The agent solves the first and ends. What helps most?
- [x] Show in the prompt, with an example, how concerns are divided up, examined and answered together :: Conveys the desired procedure.
- [ ] Ask customers through the contact form to send a separate message for each of their concerns, with a subject :: Shifts the work to them.
- [ ] Increase `max_tokens` so that longer answers are possible :: Nothing was cut off.
- [ ] Hand over messages with several concerns to people :: Lowers the solution rate without need.

? single: 6 (A). After 30 turns with summaries, the agent refers to "a refund of a good £600" and not £612.40. What is the best remedy?
- [ ] Summarise more often, in smaller steps :: Even more losses.
- [ ] Switch to a model with a larger context window, so that summaries are rarely needed :: Postpones the problem.
- [x] Keep amounts, dates and promises in a separate block that is never summarised :: Exact facts survive.
- [ ] Ask the customer to confirm the amount :: The system knows it.

? single: 7 (A). A customer is annoyed about a late parcel but does not ask for a person. The matter can be solved. What does the agent do?
- [ ] Hand over at once, since annoyance shows complexity :: Mood is not difficulty.
- [x] Acknowledge the annoyance, offer the solution, and hand over if the customer then asks for a person :: Proportionate.
- [ ] Continue in a factual manner without mentioning the annoyance :: Misses the customer.
- [ ] Offer a discount to improve the mood :: Without any basis in policy.

? single: 8 (A). The person taking over receives "Customer wants refund, please check" and has to begin again. What should the handoff contain?
- [ ] A link to the complete transcript :: They often have no access, and it costs time.
- [ ] The customer's mood on a scale :: Does not help to decide.
- [ ] The names of all the tools used :: Internal detail.
- [x] Customer number, concern, cause, amount, what was established and a recommendation :: Ready for a decision.

? single: 9 (A). Three connected systems return the status as `3`, `"SHIPPED"` and `"en route"`. The agent misreads them. What is most reliable?
- [x] A hook after the call that translates all of them into one uniform status :: Normalised before the model sees it.
- [ ] A table of the codes in the system prompt :: Costs tokens in each turn and remains fallible.
- [ ] A tool `translate_status` that the agent calls whenever it is unsure of a code :: It does not know when it is wrong.
- [ ] A higher effort level :: Thinking does not replace knowledge of codes.

? single: 10 (A). `get_customer` returns 45 fields. After several lookups quality declines. The best measure is:
- [ ] Ask the model to concentrate on what is relevant :: The ballast remains.
- [ ] Put the results in the system prompt :: Same volume, different place.
- [x] Reduce to the fields needed for support before the result enters the history :: Relieves every later turn.
- [ ] Start a new conversation after every third lookup :: Loses the connection.

? single: 11 (A). The policy says nothing about returns after a company has moved abroad. The customer insists. What is right?
- [ ] Refuse, since only what is mentioned is permitted :: An invented rule.
- [x] Hand over, as the policy leaves a gap here :: Reason for escalation.
- [ ] Permit it as a gesture of goodwill up to £500 :: The limit is for amounts and not for exceptions.
- [ ] Ask the model for its confidence and decide accordingly :: Unreliable signal.

? single: 12 (A). The team wants to give the agent twelve further tools from marketing and warehousing. What is the most weighty objection?
- [ ] The API permits at most ten tools :: No such limit.
- [ ] Tools from different departments cannot be combined, as each needs its own server and login :: They can.
- [x] With each further tool that does not fit the role, the choice becomes less reliable :: Small, suitable sets.
- [ ] Each tool needs an agent of its own :: Not true.

? single: 13 (A). An answer contains two `tool_use` blocks, one of which fails. What does the next message contain?
- [ ] Only the successful result, so as not to confuse the model with the failed one :: Each call needs an answer.
- [ ] A text describing both outcomes :: The assignment by ID is missing.
- [ ] Nothing, the request is repeated :: Wastes the successful result.
- [x] Two `tool_result` blocks, one of them with `is_error: true` :: Complete and assigned.

? single: 14 (A). "Order 48213" exists, but belongs to a different customer from the one verified. Where is this noticed most reliably?
- [ ] In an instruction to compare name and order :: Probabilistic.
- [x] In the tool, which compares the owner with the verified ID and refuses :: A prerequisite in code.
- [ ] In a weekly sample :: Too late.
- [ ] In a question to the customer whether this is really their own order number :: They might say yes.

? single: 15 (A). The database does not respond. The tool returns `{"orders": []}`. What is the consequence, and what is the repair?
- [ ] The agent tries for too long and keeps customers waiting; reduce the number of repetitions :: It does not repeat, since it sees no error.
- [ ] The agent hands over too often; raise the threshold :: It believes it has an answer.
- [x] The agent claims there are no orders; report failures as errors, separately from empty results :: Empty is not failed.
- [ ] No consequence, as the customer can ask again :: They are given wrong information.

? single: 16 (B). A colleague who has just joined does not get the agreed naming conventions from Claude Code; all the others do. What do you check first?
- [ ] Whether their version of Claude Code is up to date and matches that of the others :: Possible, but not the typical cause.
- [x] Whether the conventions are only in the others' personal `~/.claude/CLAUDE.md` :: Not shared by Git.
- [ ] Whether CLAUDE.md is too long :: It would then affect everyone.
- [ ] Whether they have run `/compact` :: No connection.

? single: 17 (B). Terraform files lie in twelve directories and follow their own rules, which are irrelevant to the rest. What is most sensible?
- [ ] A section "Terraform" in the main CLAUDE.md :: Loaded in every session.
- [ ] A CLAUDE.md in each of the twelve directories :: Twelve copies.
- [ ] A skill that developers call before they begin any work on Terraform files :: Easily forgotten.
- [x] A rule file in `.claude/rules/` with `paths: ["**/*.tf"]` :: Loaded only for these files.

? single: 18 (B). A CI job calls `claude "Analyse this pull request"` and is cancelled after an hour. What is missing?
- [x] The option `-p` for non-interactive operation :: Without it, Claude waits for input.
- [ ] A longer time limit in the CI system :: It would wait for longer.
- [ ] The variable `CI=true` :: Does not switch the mode.
- [ ] A model that answers faster :: It does not begin at all.

? single: 19 (B). The findings of the CI review should appear as comments on the exact line. How do you get dependable data?
- [ ] Ask in the prompt for one finding per line :: Free text, fragile.
- [ ] Search the output with regular expressions :: Breaks with every new wording.
- [x] Use `--output-format json` together with `--json-schema` :: Fixed structure.
- [ ] Have the output converted by a second request :: Additional source of error.

? single: 20 (B). "Add a check so that the end date is not before the start date." One file, clear place. How do you proceed?
- [x] Execute directly :: Small, unambiguous.
- [ ] Plan mode, since every change should be planned :: Disproportionate.
- [ ] An Explore subagent for the entire repository :: Nothing to explore.
- [ ] Compare two approaches with `fork_session` :: There is only one sensible one.

? single: 21 (B). Before a decision between two ways of integrating a payment provider, which touches about 30 files, you should:
- [ ] start with the way that needs fewer files :: Decides without examination.
- [ ] have both implemented completely on two branches and choose afterwards :: Expensive.
- [ ] write detailed instructions for each file :: Assumes the decision.
- [x] use plan mode to explore the code and weigh up both ways :: Decide before you change.

? single: 22 (B). The skill `/architecture-map` produces very long intermediate results which burden the conversation afterwards. Which setting helps?
- [ ] `allowed-tools: Read, Grep` :: Limits tools.
- [x] `context: fork` :: Runs separately and returns the result.
- [ ] `argument-hint: "[directory]"` :: Hint for the input.
- [ ] `disable-model-invocation: true` :: Controls who may start it.

? single: 23 (B). A developer wants a stricter personal version of the team skill `review`. What do you recommend?
- [ ] Extend the skill in the repository by a case for this person :: Burdens everyone.
- [ ] Create a branch with a modified skill :: Has to be maintained for ever.
- [x] Create a skill with a different name in `~/.claude/skills/` :: Personal and free of conflict.
- [ ] Describe the wishes in CLAUDE.md :: Applies to all.

? single: 24 (B). Shared access to the ticket system is to be available after cloning, without tokens in the repository. How?
- [ ] Document the token in the wiki and let everybody enter it in `~/.claude.json` :: Manual and error-prone.
- [ ] Enter the server in CLAUDE.md :: Not a place for servers.
- [ ] Encrypt the token and commit it :: The key then needs a place as well.
- [x] `.mcp.json` with `${TICKET_TOKEN}`, set in each person's environment :: Shared and without a secret.

? single: 25 (B). You want to know who calls the function `applyDiscount`. Which tool?
- [ ] Glob with `**/applyDiscount*` :: Searches file names.
- [x] Grep for `applyDiscount` :: Searches contents.
- [ ] Read on all files in the project :: Floods the context.
- [ ] Bash with `ls -R` :: Shows names only.

? single: 26 (B). Edit fails because the passage occurs five times. You want to change only the second. What do you do?
- [x] Include more surrounding lines so that the passage is unique :: The intended way.
- [ ] Replace all five and undo four of them :: Laborious and risky.
- [ ] Use Glob to find the second :: Finds files.
- [ ] Ask Claude to try again :: Same text, same error.

? single: 27 (B). A transformation of data is interpreted differently each time despite a careful description. What do you do next?
- [ ] Describe it again in other words :: Has already failed.
- [ ] Set the effort to the highest level :: Ambiguity remains.
- [x] Give two or three concrete pairs of input and expected output :: Unambiguous.
- [ ] Have five variants generated and choose the one that comes closest :: Works by chance.

? single: 28 (B). In CI, the same six comments appear after every push, although four have been fixed. What is best?
- [ ] Review only the first push :: Misses what comes later.
- [x] Pass on earlier findings and have only new or still unresolved ones reported :: No repetition, no gap.
- [ ] Delete all earlier comments before each run so that only the latest set can be seen :: Destroys discussions.
- [ ] Limit the bot to two comments per run :: Arbitrary.

? single: 29 (B). The review reports many style questions and few real bugs. The prompt says: "Be thorough but conservative." What is most effective?
- [ ] "Report only what you are more than 90 % sure of" :: Certainty is not relevance.
- [ ] Run the review three times and report only the findings that appear in all of the three runs :: Suppresses real findings too.
- [x] Define which categories are reported and which are not, with examples for each level of severity :: Explicit criteria.
- [ ] Use a more powerful model :: Does not know your priorities either.

? single: 30 (B). The category "performance" is rejected in 70 % of cases, and developers now ignore security findings as well. What do you do first?
- [ ] Inform the team that security findings are reliable and only performance is not :: Trust does not follow announcements.
- [ ] Mark performance findings with a question mark :: Remain as noise.
- [ ] Lower the number of all findings by half :: Affects the good ones too.
- [x] Switch off the category for the time being and improve its prompt separately :: Restores trust in the rest.

? single: 31 (B). A pull request changes 18 files. The review is detailed for the first few and superficial for the rest. What do you change?
- [x] Review each file individually, then look at the interplay in a separate run :: Attention for each.
- [ ] Only permit pull requests with up to five files, so that each review stays thorough :: Shifts the problem to the team.
- [ ] Use a model with a larger context window :: Space was sufficient.
- [ ] Ask for the same thoroughness for every file :: Does not remove the cause.

? single: 32 (B). The nightly analysis of technical debt and the check before the merge are both to become cheaper. What is suitable for batches?
- [ ] Both, as results usually arrive within an hour :: "Usually" does not suffice for a blocking step.
- [x] Only the nightly analysis :: Nobody is waiting for it.
- [ ] Only the check before the merge :: Exactly the wrong one.
- [ ] Neither, as batches do not permit prompts of any length :: Not the reason.

? single: 33 (B). On Thursday Claude Code analysed the API layer. Since then a colleague has restructured half of it. You want to carry on. What is best?
- [ ] Resume with `--resume` and carry on as planned, since the analysis is only a few days old :: Relies on outdated results.
- [ ] Fork the session from Thursday :: Takes the same outdated results with it.
- [x] Start a new session with a summary of what still holds and a note on what has changed :: Clean basis.
- [ ] Ask the colleague to undo the changes :: No.

? single: 34 (C). The coordinator has defined three subagents, but does everything itself. The configuration shows `allowed_tools: ["Read", "WebSearch"]`. What is missing?
- [ ] A more detailed system prompt for the subagents :: They are never started.
- [x] `Task` in the list of permitted tools :: Without it, it cannot delegate.
- [ ] A fourth subagent for distributing work :: That is the coordinator's job.
- [ ] A higher number of turns :: Unconnected.

? single: 35 (C). The synthesis agent answers: "I have no search results." The coordinator had called it with "Summarise the results of the search." What is the cause?
- [ ] The search agent has not saved its results :: It returned them to the coordinator.
- [ ] The synthesis agent needs the tool WebSearch, so that it can obtain the results itself :: Not its role.
- [ ] The results were too long :: They were never passed on.
- [x] The results were not included in the task, and context is not inherited :: Pass on explicitly.

? single: 36 (C). A report on "the consequences of climate change for agriculture" deals only with wheat and maize. The subagents carried out their tasks completely. Where is the cause?
- [ ] In the search queries of the search agent :: They matched the task.
- [ ] In the synthesis, which left something out :: It had nothing else.
- [x] In the coordinator's division of the subject, which was too narrow :: Livestock, fruit and vegetables were missing.
- [ ] In the document analysis, which rejected too many of the sources :: No sign of that.

? single: 37 (C). Four independent searches take 12 minutes, since each begins when the previous one has ended. How do you change this?
- [x] Let the coordinator make four Task calls in one answer :: They then run at the same time.
- [ ] Give the four agents a common history :: Does not make it parallel.
- [ ] Combine the four searches in one agent with a longer task :: Remains sequential.
- [ ] Use the batch interface :: Does not permit a tool loop.

? single: 38 (C). A subagent for web research delivers poor results when the first search phrase fails. Its instructions list seven exact steps. What do you change?
- [ ] Add steps for the case of failure :: The list never ends.
- [x] State goal and quality criteria, and leave the path to it :: Permits adaptation.
- [ ] Have the coordinator approve every step :: Slow and narrow.
- [ ] Assign two agents to the same steps :: Fails twice.

? single: 39 (C). In 85 % of cases the synthesis agent needs only a quick check of a date or name, but each goes back via the coordinator. What is most sensible?
- [ ] Give it all of the search agent's tools :: Invites long searches of its own.
- [ ] Have it collect all checks until the end :: Later parts depend on them.
- [x] Give it a narrow tool for checking simple facts; difficult cases still go to the coordinator :: Suited to frequency.
- [ ] Have the search agent supply every conceivable date, name and figure in advance, so that no question arises later :: Guesswork and ballast.

? single: 40 (C). The report agent has a tool `fetch_url` and uses it to surf the web. It should only load documents that have been named. What do you do?
- [ ] Write in the prompt that surfing is not allowed, and explain the reason :: A request.
- [x] Replace it with `load_document`, which only accepts approved addresses :: Narrow by construction.
- [ ] Limit the number of calls to ten :: Ten wrong ones are still possible.
- [ ] Evaluate the addresses at the end :: Too late.

? single: 41 (C). A source delivers nothing even after three attempts. The search agent has found four of six results. What does it report?
- [ ] "Search failed" :: Throws away four results.
- [ ] The four results, worded as if the search had been completed as planned :: Conceals the gap.
- [ ] Nothing, and it keeps trying :: Blocks everything.
- [x] The four results, the type of failure, what was attempted and an alternative :: Basis for a decision.

? single: 42 (C). The synthesis turns findings into fluent text, and in the report the sources are missing. What do you change?
- [x] Findings are passed on as claim, quote, source and date, and the synthesis must preserve this assignment :: Provenance through all stages.
- [ ] The report agent receives the finished text and searches the web for a suitable source for each of its claims :: Might find a different one.
- [ ] The search agent delivers twice as many sources :: They are lost all the same.
- [ ] A list of all sources at the end is enough :: Nobody knows which belongs where.

? single: 43 (C). Two authorities state 3.1 and 4.4 million. What does the document agent do?
- [ ] It takes the figure of the larger authority :: Decides without basis.
- [ ] It calculates the mean value :: Nobody has measured it.
- [x] It reports both with source, date and definition, marks the conflict and continues :: The coordinator decides.
- [ ] It asks the user and waits :: Blocks, and is not its role.

? single: 44 (C). After the first round, sections on two countries are thin. What does a good coordinator do?
- [ ] It passes the report on, since all agents have reported that they are finished with their tasks :: Finished is not complete.
- [ ] It starts the entire research again :: Wastes good results.
- [ ] It removes the two countries from the report :: Conceals the gap.
- [x] It commissions targeted additions for precisely these gaps and examines the coverage again :: The refining loop.

? single: 45 (C). From one common preliminary analysis, two lines of argument are to be pursued independently. What is suited to this?
- [ ] Two new sessions without any previous knowledge of each other :: The analysis would have to be repeated.
- [x] `fork_session` from the state after the analysis :: Common basis, separate continuation.
- [ ] One session that pursues both in turn :: They influence each other.
- [ ] `--resume` twice on the same session :: No clean separation.

? single: 46 (C). For simple questions, the system always starts all four agents. What is best?
- [x] The coordinator assesses the question and only calls the agents that it requires :: Dynamic selection.
- [ ] Remove two agents :: They are missing for difficult questions.
- [ ] Users tick the agents themselves in a list before they submit their question :: They do not know the system.
- [ ] Give each agent fewer tokens :: Still four agents.

? single: 47 (C). A study by the web agent has no date. In the report, 2019 and 2025 are compared as though they were simultaneous. The best remedy is:
- [ ] Only use sources from the last twelve months :: Excludes useful ones.
- [ ] Have the report agent estimate the years :: Invention.
- [x] Require publication or collection date as a mandatory field for each finding, with "unknown" permitted :: Visible and honest.
- [ ] Mention at the end that sources vary in age :: Does not help in detail.

? single: 48 (C). An internal database is connected through MCP. The agent makes 15 exploratory calls just to find out which reports exist. What do you offer?
- [ ] A tool `list_everything` without parameters :: Still a call, with a large result.
- [ ] A note in the prompt to explore less :: Then it guesses.
- [ ] One tool per report :: Too many tools.
- [x] The catalogue of reports as an MCP resource :: Overview without searching.

? single: 49 (D). In 0.7 % of cases the JSON cannot be parsed. What removes this class of error?
- [ ] "Return valid JSON only" at the beginning and at the end of the prompt, in capitals :: Lower, not zero.
- [x] Extraction through a tool with a JSON schema or structured outputs :: Shape is guaranteed.
- [ ] A second request that repairs faulty JSON :: Treats the symptom.
- [ ] Shorter documents :: No connection.

? single: 50 (D). Invoices without an order number receive an invented one. In the schema, `order_no` is a required string. What do you change?
- [ ] "Do not invent anything" in the prompt :: The schema still demands a value.
- [ ] Check the number against a pattern :: The invented one matches it.
- [x] Permit `null` and describe when it applies :: An honest way out.
- [ ] Delete the field from the schema if it is often missing :: It is needed.

? single: 51 (D). Documents may be invoices, contracts or reports, each with its own schema as a tool. The type is unknown, and a structured result must always be produced. Which `tool_choice` does the guide envisage?
- [x] `any` :: One of the tools has to be called.
- [ ] `auto` :: Plain text would be possible.
- [ ] `{"type": "tool", "name": "extract_invoice"}` :: Forces the wrong schema on contracts.
- [ ] `none` :: Forbids all.

? single: 52 (D). The schema is always fulfilled, yet in 4 % of invoices the line items do not add up to the total. What does this show?
- [ ] The schema is not being applied :: It is fulfilled.
- [ ] `max_tokens` is too low :: Then the shape would be faulty.
- [ ] Tool use is unsuited to invoices with many line items; plain text would be more exact :: It is suitable.
- [x] Schemas prevent errors of form but not of meaning, so a check in code is needed :: Compare the stated and the calculated total.

? single: 53 (D). A check finds a total that differs. What does the next request contain?
- [ ] Only the note "The last answer was wrong, please try again" :: Too little.
- [x] The document, the faulty extraction and the exact discrepancy :: Permits targeted correction.
- [ ] The document with a higher effort level :: Without a note on the error.
- [ ] Only the total from the document :: The connection is missing.

? single: 54 (D). A contract refers to "Annex B" for the penalty, and Annex B is not there. After four retries, there is an amount. How do you judge this?
- [ ] A success of persistence :: Where should it come from?
- [ ] A reason to raise the number of retries :: More pressure, more invention.
- [x] Probably invented: retries do not help if the information is missing :: Request the annex or `null`.
- [ ] Harmless as long as the schema is fulfilled :: Shape is not truth.

? single: 55 (D). Descriptions of goods are categorised. The list has eight values, and new types of goods are pressed into the wrong ones. What is best?
- [ ] Extend the list to 80 values :: The 81st will come.
- [x] Add `other` with a free-text field :: Open, and it shows which values are missing.
- [ ] Make the field a free text :: Loses comparability.
- [ ] Reject documents with new types until the list has been extended :: Loses data.

? single: 56 (D). Sources appear in reports partly in the text, partly in footnotes, partly in a bibliography. The extraction overlooks some. What helps most?
- [ ] "Find all sources" in capital letters :: Vague and loud.
- [ ] Convert reports into plain text beforehand :: Structure is lost.
- [ ] Extract three times and combine :: Overlooks the same ones each time.
- [x] Examples that show the correct extraction for each of the three forms :: Conveys variety.

? single: 57 (D). 80,000 archived documents are to be processed within a week. Which way is best?
- [ ] Synchronously from the first document on, so that errors are noticed at once :: Twice the price without need.
- [ ] All 80,000 as a batch at once, without a test :: Errors in the prompt multiply.
- [x] Refine the prompt on a sample, then send batches with `custom_id` :: Cheap and controlled.
- [ ] Only the first 10,000, and estimate the rest :: Extraction is not a survey.

? single: 58 (D). Overall accuracy is 96 %. The department wants to drop human review. What do you show first?
- [ ] The average accuracy for each of the last three months :: Still an average.
- [x] Accuracy broken down by document type and field :: Reveals weak groups.
- [ ] The model's average confidence :: Not calibrated.
- [ ] The savings in personnel :: Not the question.

? single: 59 (D). Values above a confidence of 0.9 are accepted automatically. A new supplier uses an unusual form, and errors go unnoticed for weeks. What was missing?
- [ ] A threshold of 0.95 :: The model was sure and wrong.
- [ ] A larger model :: No guarantee for the unknown.
- [x] Regular sampling of accepted cases in every group :: Finds new kinds of error.
- [ ] A shorter schema :: No connection.

? single: 60 (D). `analyze_document` is used for summarising, extracting and checking, with fluctuating results. What do you do?
- [ ] Extend the description by all three uses, with an example and a typical question each :: Remains a tool with three jobs.
- [ ] Add a free-text parameter `mode` :: Hides the ambiguity.
- [ ] Have it called three times :: Fluctuates three times.
- [x] Split it into three tools with one purpose and clear inputs and outputs each :: Unambiguous choice, unambiguous result.
