---
title: Coordinators and subagents
kind: lesson
summary: When several agents are better than one, what each has to be told, and how to divide work without gaps or duplication.
minutes: 40
---
@objectives
- Explain the hub-and-spoke pattern and the coordinator's duties
- Give subagents complete, self-contained tasks
- Run independent subagents in parallel
- Find the cause of gaps in multi-agent results

## Why more than one?

Three good reasons, and one bad one:

- **Separate context.** A subagent reads 60 files and returns ten lines. The main context stays clean.
- **Parallel work.** Four independent questions at the same time.
- **Separate roles**, with different tools and rights.
- *Bad reason*: "It feels more professional." Several agents cost many times the tokens and add new sources of error. Begin with one.

## Hub and spoke

```
                    +--> web search     --+
  user --> COORDINATOR --> document analysis --> COORDINATOR --> report
                    +--> verification   --+
```

All communication goes through the **coordinator**. Subagents do not talk to each other. This gives one place for observation, error handling and control of information.

The coordinator:

1. analyses the question and decides **which** subagents are needed (not always all of them),
2. divides the work **without gaps and without overlap**,
3. passes on the necessary context,
4. **examines the results for gaps** and commissions more where needed,
5. combines everything, with sources.

:::key Nothing is inherited
A subagent begins **empty**. It does not know the user's question, the history, or what others have found. Whatever it needs must be in its task. This is the most frequent mistake and the most frequent exam question.
:::

:::check
? single: What does a subagent know about the conversation so far?
- [ ] The last few messages before it was started
- [x] Only what its task says
- [ ] Everything
> Nothing is inherited. The coordinator must pass on the context.
:::

## A good task for a subagent

Bad: "Research the point from before in more detail."

Good:

```
Goal:      Find out how three UK ports reduced lorry waiting times between 2022 and 2026.
Purpose:   Section 2 of a report for the board of a port operator. They will decide on a booking system.
Known:     Felixstowe introduced mandatory slots (source: https://...). Do not repeat this.
Scope:     Only measures with published figures. Not: rail, customs.
Return:    JSON list: claim, figure, source URL, publication date, exact quote.
Quality:   At least two independent sources for each figure, or marked as "single source".
```

State the **goal and quality criteria** and not each step. If you prescribe "first search for A, then for B", the subagent cannot react when A leads nowhere.

Pass on findings in **structured** form: content separate from metadata (URL, document, page, date). Otherwise the sources are lost on the way to the report.

## Technically, in the Agent SDK

Subagents are started by a tool. In the exam guide it is called **`Task`**, and it must be among the coordinator's permitted tools, otherwise it cannot delegate at all.

```python
options = ClaudeAgentOptions(
    allowed_tools=["Task", "Read", "Grep"],
    agents={
        "web-researcher": AgentDefinition(
            description="Finds and quotes sources on the web. Use for every question about published facts.",
            prompt="You research... Return JSON with claim, source, date, quote.",
            tools=["WebSearch", "WebFetch"]),            # only what the role needs
        "verifier": AgentDefinition(
            description="Checks single claims against their source.",
            prompt="...", tools=["WebFetch"]),
    })
```

**Parallel** means: the coordinator makes several `Task` calls **in one answer**. If it makes one per turn, they run one after another.

:::beyond Names change
In current versions of Claude Code the tool is called `Agent`, and `Task` continues to work as an old name. In the exam: `Task`.
:::

**Fork**: with `fork_session` you branch a session from a common state, for example after an analysis of the code base, to pursue two approaches independently. Unlike a subagent, a fork **does** take the previous history with it.

## Dividing the work

Two patterns:

- **Prompt chaining** for predictable tasks: a fixed sequence, for example analyse each file, then look at the whole.
- **Dynamic decomposition** for open ones: the next subtasks arise from the results.

The classic failure: a report on "the effect of AI on creative professions" covers only visual arts. All subagents worked flawlessly. The log shows the coordinator's division: "AI in digital art", "AI in graphic design", "AI in photography". Music, writing and film were never commissioned.

:::pitfall Blaming the last in line
If the report has gaps, people look first at the agent that wrote it, then at the search. Look at the **division of work** first. If each subagent did what it was told and something is missing anyway, the coordinator is to blame.
:::

:::check
? single: A report on creative professions covers only visual arts. Where is the fault?
- [ ] In the subagent that wrote the last part of the report
- [x] In how the work was divided
- [ ] In the web search
> Each subagent did its task well. The tasks had a gap.

? single: How are subagents started in parallel?
- [ ] With `fork_session`, once for each of the subagents
- [ ] With one `Task` call for each answer
- [x] With several `Task` calls in one answer
> Calls in the same answer can run at the same time.
:::

## The refining loop

After the first round, the coordinator asks: *What is missing, seen from the question? Where are sources weak? What is contradictory?* It commissions targeted additions and stops when coverage suffices, or a limit is reached. In the latter case, the gap is named in the report.

## Work it out

:::reveal The verifying agent complains that it does not know what to check. Task: "Please verify the previous results." Repair it.
"Previous" does not exist for it. Send the claims themselves: "Check these six claims against the sources given. For each: confirmed, refuted or not verifiable, with the quote. 1. Waiting time in Felixstowe fell from 74 to 41 minutes (URL, March 2025). 2. …"
:::

:::reveal Four subagents take a total of 8 minutes, each about 2. They are independent. What do you change?
They are running one after another. Instruct the coordinator to make all four calls in one answer. The total time then approaches that of the slowest, about 2 minutes.
:::

@quiz
? single: What does a subagent know when it starts?
- [ ] The coordinator's entire history :: No, it begins empty.
- [x] Only its own instructions and the task passed to it :: So everything necessary must be in it.
- [ ] The results of the other subagents that ran before it :: Only if the coordinator passes them on.
- [ ] The user's last message :: Only if it is passed on.

? single: A report on "renewable energy" only covers sun and wind. All subagents worked without error. Where do you look first?
- [ ] At the search agent, which should have extended its search to all the other sources of energy :: It did what it was told.
- [ ] At the agent that wrote the report :: It had no material.
- [x] At the coordinator's division: hydropower and geothermal were never commissioned :: Gaps arise in the plan.
- [ ] At the context window :: No sign of this.

? single: How do you make independent subagents run in parallel?
- [ ] By asking them to hurry :: No.
- [x] By having the coordinator make several `Task` calls in a single answer :: Then they run at the same time.
- [ ] By giving them a common context, so that they notice each other's work and overlap :: Not possible, and not needed.
- [ ] With the batch interface :: It is for something else and allows no tool loop.

? single: The coordinator never delegates, though subagents are defined. What do you check first?
- [x] Whether `Task` is among the permitted tools :: Without it, it cannot start subagents.
- [ ] Whether the subagents have enough tokens :: They are never started.
- [ ] Whether the model is large enough :: Unlikely.
- [ ] Whether there are at least five subagents :: No minimum.

? multi: What belongs in a subagent's task?
- [x] Goal and purpose :: So that it can weigh things up.
- [x] What is already known, with sources :: Avoids duplication.
- [x] The form of the return, with metadata :: So sources survive.
- [ ] A step-by-step instruction for every search :: Takes away its ability to adapt.
- [x] Limits: what is not part of it :: Avoids overlap.

? single: Why does all communication run through the coordinator?
- [ ] Subagents have no network of their own, so they could not reach each other anyway :: They may.
- [x] One place for observation, error handling and control of information :: The advantage of hub and spoke.
- [ ] It is faster :: Rather slower than direct contact.
- [ ] The API permits nothing else :: No.

? match: Match the need to the means
- pursue two approaches from one analysed state => fork_session
- read 60 files without filling the main context => subagent
- treat every file by the same scheme => prompt chaining
- task whose steps only emerge on the way => dynamic decomposition
> A fork takes the history with it, a subagent does not.

? single: Four subagents return prose. In the final report the sources are missing. What is the best measure?
- [ ] Ask the final agent to look up a suitable source again for each statement in the finished report :: Expensive and unreliable.
- [x] Require subagents to return claim, source, date and quote as separate fields, and pass these on :: Provenance is carried through the whole chain.
- [ ] A larger context window :: The sources were not lost for lack of space.
- [ ] Omit sources :: No.

@cards
Hub and spoke | All communication through the coordinator; subagents do not talk to each other
What a subagent inherits | Nothing: the task must contain everything
Good reasons for several agents | Separate context, parallel work, separate roles
Subagents in parallel | Several Task calls in one answer
Report with gaps, all subagents fine | Check the coordinator's division of work
Fork vs subagent | A fork takes the history with it; a subagent begins empty
