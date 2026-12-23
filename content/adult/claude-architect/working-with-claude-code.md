---
title: Working with Claude Code
kind: lesson
summary: Plan first or start at once, how to steer with examples and tests, which built-in tool to use, and what to do with a long session.
minutes: 35
---
@objectives
- Choose between plan mode and direct execution
- Steer results with examples, tests and questions
- Use Grep, Glob, Read, Edit, Write and Bash appropriately
- Decide between resuming, forking and starting afresh

## Plan or act?

| Plan mode | Direct execution |
|---|---|
| several valid approaches | one obvious way |
| many files (migration of a library in 45 files) | one file, a clear error message |
| decisions about architecture | one additional check |
| you do not know the code yet | you know exactly what is needed |

In plan mode Claude explores and designs **without changing anything**. That is cheap insurance against rework: a wrong assumption is found in the plan and not in the 40th file.

The trap in the exam: "Start directly and switch to planning if it gets complicated." If the complexity is **already stated in the task**, this is the wrong choice.

The **Explore** subagent carries out extensive searches in its own context and returns a summary. Use it when the phase of discovery would otherwise flood the main context.

:::key Size of the decision, not of the text
"Rename this function in 45 files" is large, but not a decision. "Add caching" can be three lines and still have five sensible designs. Plan when there is **something to decide**.
:::

:::check
? single: A library must be migrated in 45 files. How do you begin?
- [ ] With 45 separate sessions, one for each of the files
- [ ] Directly, and plan if it becomes complicated
- [x] In plan mode
> The complexity is already stated in the task.
:::

## Four ways to steer

**1. Show examples.** If a description in words is interpreted differently each time, two or three pairs of input and output achieve more than a further paragraph.

**2. Tests first.** Write tests for behaviour, edge cases and speed, and then let Claude work until they pass. Each failure is precise feedback. It is the most reliable form of cooperation, because "finished" is defined.

**3. Interview.** In an unfamiliar area, have Claude ask **you** questions before it builds: "Before you implement this, ask me about cases I may have overlooked." You then talk about invalidating a cache *before* the first bug.

**4. Together or one after another?** Report faults that **influence each other** in **one** message. Independent ones are better fixed one after another.

:::reveal A conversion function returns `null` for missing values in some cases and an empty string in others. Your third explanation in words did not help. What do you write?
Concrete cases: "`{name: null}` → `{"name": null}`; `{name: ""}` → `{"name": null}`; `{}` → field is absent. Please add these three as tests and make them pass."
:::

## The built-in tools

| Tool | For | Example |
|---|---|---|
| **Grep** | search **contents** of files | who calls `calculateTax`? |
| **Glob** | find files by **name** | `**/*.test.tsx` |
| **Read** | read a file | |
| **Edit** | replace a unique passage | |
| **Write** | write a complete file | |
| **Bash** | run commands | tests, Git, build |

If **Edit** fails because the text occurs several times: include more surroundings, or, if that does not work, Read and then Write the file in full.

**Build understanding gradually**: Grep for entry points, Read those, follow the imports, Grep again. Do not read all the files in advance. If a function is exported under several names by wrapper modules, first find **all** the names, then search for each of them.

:::check
? match: Which tool?
- Find every call of a function => Grep
- Find all files named `*.test.tsx` => Glob
- Replace a unique passage => Edit
> Grep looks inside files, Glob looks at their names.
:::

## Long sessions

In long sessions quality declines. A sign: answers refer to "typical patterns" and not to the classes you found an hour ago. Counter-measures:

- **Scratchpad file**: record findings in `NOTES.md` and refer to it later.
- **Subagents** for delimited questions.
- **Summary** after each phase, before the next begins.
- **`/compact`** condenses the history when it is full of old search results. Add what must be preserved.

:::beyond What survives compaction
The CLAUDE.md in the project's root is read again after compaction. What was only said in conversation may be lost. Lasting agreements therefore belong in a file.
:::

## Resume, fork or start again?

- **`--resume`** by name or ID: continue, when the earlier context is still mostly valid. If files have been changed in the meantime, say **which**, so that they are read again.
- **`fork_session`**: compare two approaches from the same point.
- **New session with a summary**: when the old tool results are **outdated**. A stale history is worse than none, because Claude trusts what it has read.

:::pitfall Resuming on Monday
On Friday, Claude analysed 30 files. Over the weekend a colleague restructured half of them. You resume, and Claude argues with functions that no longer exist. Better: a new session, with ten lines of findings that still hold, and a pointer to the changed directories.
:::

## Work it out

:::reveal Three tasks: (a) error message with line number, null check missing; (b) split a monolith into services; (c) replace a logging library in 45 files, with two possible ways of integrating it. Plan or direct?
(a) Direct: one way, one place. (b) Plan: decisions on boundaries and dependencies. (c) Plan: not because of the 45 files alone, but because the way of integrating must be chosen first. Afterwards the implementation can run directly.
:::

@quiz
? single: "Restructure our monolith into microservices." How do you begin?
- [ ] Directly, file by file, and switch to planning once difficulties arise :: The complexity is already in the task.
- [x] In plan mode: explore, clarify dependencies, choose boundaries :: Decisions before changes.
- [ ] Directly with very detailed instructions :: Assumes you already know the right structure.
- [ ] With a new library :: No.

? match: Match each aim to the tool
- find all callers of a function => Grep
- find all test files => Glob
- replace a unique passage => Edit
- run tests => Bash
> Contents, names, passages, commands.

? single: Edit reports that the text occurs several times. What now?
- [ ] Give up :: No.
- [x] Include more surrounding text, or read the file and write it in full :: As the guide recommends.
- [ ] Use sed to change all occurrences and then undo the ones that were not meant :: Would also change wrong places.
- [ ] Rename the file :: No.

? single: Your verbal description is interpreted differently every time. What helps most?
- [ ] The same description in more detail :: That has already failed.
- [x] Two or three concrete pairs of input and output :: Examples are unambiguous.
- [ ] A larger model :: Not the cause.
- [ ] Say "exactly as I have described" :: No information.

? single: Three bugs influence one another. How do you report them?
- [x] All in one message with details :: So the solution can take account of the interaction.
- [ ] One after another, each in a new session :: The interaction is lost.
- [ ] Only the most serious :: The fix may worsen the others.
- [ ] As a screenshot without text :: Lacks precision.

? single: On Monday half of the files analysed on Friday have been changed. What is best?
- [ ] Resume the old session and say nothing about the changes :: Claude trusts outdated results.
- [x] A new session with a short summary of what still holds :: Stale tool results mislead.
- [ ] Fork the session :: Takes the stale history along.
- [ ] Undo the changes :: No.

? type: Which command condenses a long history in the current session?
= /compact | compact
> `/compact`, if desired with a note on what must be preserved.

? multi: Which are signs of a session that has become too long?
- [x] Answers mention "typical patterns" and not the classes found earlier :: Details have faded.
- [x] Statements contradict earlier findings :: As above.
- [ ] Answers become more precise :: The opposite.
- [x] Questions are asked again that have been answered :: Loss of context.

@cards
Plan mode when | Several approaches, architecture, many files, unknown code
Direct execution when | One obvious way, one place, clear error message
Grep vs Glob | Search contents vs find file names
Best definition of "finished" | Tests written in advance
Interview pattern | Have Claude ask you about overlooked cases before it builds
Resume, fork, new | Context valid; compare approaches; old results outdated
