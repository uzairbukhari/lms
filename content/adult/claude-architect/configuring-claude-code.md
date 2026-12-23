---
title: Configuring Claude Code for a team
kind: lesson
summary: CLAUDE.md, rules, skills, commands and settings: which file does what, who sees it, and when it is loaded.
minutes: 40
---
@objectives
- Assign instructions to the right level
- Use path-scoped rules instead of scattered copies
- Build skills with their own context and limited tools
- Find out why an instruction does not apply

## Where instructions live

| Place | Applies to | Shared? |
|---|---|---|
| `~/.claude/CLAUDE.md` | you, in all projects | **no** |
| `CLAUDE.md` or `.claude/CLAUDE.md` in the project | everyone in the project | yes, by Git |
| `CLAUDE.md` in a subdirectory | work in this directory, loaded on demand | yes |
| `CLAUDE.local.md` | you, in this project | no |

The most frequent riddle, in daily life and in the exam: **"A new colleague does not get our conventions."** They are in someone's `~/.claude/CLAUDE.md`. They belong in the project file.

With **`/memory`** you see which files are loaded. This is always the first step if behaviour differs between people or sessions.

### Keep it short

CLAUDE.md is in the context of **every** session. 600 lines cost money each time and dilute the important. Keep there what always applies: build commands, conventions, warnings. The rest goes elsewhere:

- **Import**: `@docs/api-conventions.md` in the text includes a file. Good for modular organisation and for monorepos in which each package imports only what suits it.
- **Rules** in `.claude/rules/`, one file per topic.
- **Skills** for procedures needed only occasionally.

:::check
? single: A new colleague does not get the team's conventions. Why?
- [ ] Their model is older
- [x] They are in someone's home directory
- [ ] The project file is too long, so the second half is skipped
> Team rules belong in the project's `CLAUDE.md`. Check with `/memory`.
:::

## Path-scoped rules

```markdown
---
paths:
  - "**/*.test.ts"
  - "**/*.test.tsx"
---
# Tests
- Use the factories in `test/factories`, never hand-written objects.
- One behaviour per test. The name says what is expected.
```

This file is loaded only when files matching the pattern are worked on. The great advantage over a CLAUDE.md in a subdirectory: it applies **by file type**, wherever the files lie. Tests beside the code in 50 directories need one rule and not 50 copies.

:::key Directory or pattern?
Does the convention concern **a place** ("everything in `payments/`")? Then CLAUDE.md in this directory. Does it concern **a kind of file** scattered everywhere? Then a rule with `paths`.
:::

## Skills and commands

A **skill** is a directory with a `SKILL.md`. At the start only name and description are loaded, and the content only when used. So a hundred skills cost hardly any context.

```markdown
---
name: release-check
description: Checks whether a branch is ready for release. Use before each release or when asked about release readiness.
context: fork
allowed-tools: Read, Grep, Bash(git log:*), Bash(npm test:*)
argument-hint: "[version]"
---
Check for version $ARGUMENTS:
1. All tests pass.
2. CHANGELOG has an entry.
3. No unresolved merge markers or debug output in changed files.
Return only a table: check, result, evidence.
```

| Setting | Effect |
|---|---|
| `context: fork` | runs in a **separate context**; only the result returns. For wordy or exploratory work |
| `allowed-tools` | which tools the skill may use without asking |
| `argument-hint` | shows what is expected when someone calls it without details |
| `disable-model-invocation: true` | only people can start it, not the model |

**Slash commands** in `.claude/commands/name.md` are the older, simpler form of the same thing. Location decides the audience: in the project (`.claude/`) for the team, at home (`~/.claude/`) for you. If you want your own variant of a team skill, give it a **different name** in your home directory, so that you change nothing for others.

:::reveal CLAUDE.md or skill? (a) "We use pnpm, not npm." (b) A 14-step guide to database migrations. (c) "Never commit to main." (d) How we write release notes.
(a) and (c) in CLAUDE.md: always relevant and short. (d) as a skill: used occasionally. (b) as a skill as well, perhaps with a script. And (c) additionally as a protected branch on the server, since it is a rule that must *always* hold.
:::

## Settings

`settings.json` controls **technology**, not style: permissions, hooks, environment variables, model. From strong to weak:

1. managed settings of the organisation (cannot be overridden)
2. command line
3. `.claude/settings.local.json` (you, in this project)
4. `.claude/settings.json` (team)
5. `~/.claude/settings.json` (you, everywhere)

Lists such as `permissions.allow` are **merged**, not replaced. And `deny` beats `allow`.

:::pitfall CLAUDE.md as protection
"Do not read `.env`" in CLAUDE.md is a request. `"deny": ["Read(./.env)"]` in `settings.json` is a lock. What must be guaranteed belongs in permissions or hooks.
:::

:::check
? match: Where does it belong?
- Conventions for everyone => project `CLAUDE.md`
- Rules for `*.test.ts` in all folders => `.claude/rules/` with a path pattern
- A procedure needed now and then => a skill
- Permissions and hooks => `settings.json`
> Always, by pattern, on demand, and technically enforced.
:::

## Custom subagents

In `.claude/agents/reviewer.md` you define a subagent with a description, tools and its own instruction. The main session delegates suitable work to it, and its context remains separate. A "reviewer" with only read rights cannot repair secretly what it is meant to assess.

## Work it out

:::reveal A repository has React components, API handlers and database models, each with its own conventions; tests lie beside the code everywhere. Design the configuration.
`CLAUDE.md`: 40 lines with commands and general matters. `.claude/rules/react.md` with `paths: src/components/**`, `api.md` with `src/api/**`, `db.md` with `src/models/**`, and `tests.md` with `**/*.test.*`. Skills for migration and release. `settings.json` with permissions and a formatting hook.
:::

@quiz
? single: A new team member does not get the coding conventions, everyone else does. The most likely cause:
- [ ] They have an older model :: Not the first suspicion.
- [x] The conventions are in the others' `~/.claude/CLAUDE.md` :: Personal files are not shared by Git.
- [ ] The repository is too large :: No.
- [ ] CLAUDE.md must be confirmed individually :: Not the explanation here.

? single: Test files lie beside the code in 50 directories and need the same rules. The best solution:
- [ ] A CLAUDE.md in each directory :: 50 copies to be maintained.
- [ ] Everything in the main CLAUDE.md :: Loaded always, even without tests.
- [x] A file in `.claude/rules/` with `paths: ["**/*.test.*"]` :: Applies by type and only when needed.
- [ ] A skill that everyone has to call before they write a test :: Conventions should apply automatically.

? match: Match each content to its place
- "We use pnpm" => project CLAUDE.md
- a 14-step migration guide => skill
- "Reading .env is forbidden" => permissions in settings.json
- my personal preference for short answers => ~/.claude/CLAUDE.md
> Always valid, sometimes needed, must be guaranteed, only for me.

? single: A skill analyses the whole code base and floods the conversation with intermediate results. What do you add?
- [ ] `argument-hint` :: Only a hint for input.
- [x] `context: fork` :: Runs separately, and only the result returns.
- [ ] `disable-model-invocation` :: Controls who starts it.
- [ ] More text in the description :: Changes nothing about the output.

? type: Which command shows which memory files are loaded?
= /memory | memory
> `/memory`: the first step when behaviour differs.

? single: Why do a hundred skills hardly burden the context?
- [ ] They are compressed :: No.
- [x] At first only name and description are loaded, and the content only when used :: Loading in stages.
- [ ] They are stored on another server, which charges nothing for them :: No.
- [ ] They do burden it heavily :: Only when they are used.

? multi: Which statements about settings are correct?
- [x] Managed settings of the organisation cannot be overridden :: The highest level.
- [x] `deny` beats `allow` :: Prohibition prevails.
- [x] Lists from several levels are merged :: Not replaced.
- [ ] CLAUDE.md can cancel a `deny` :: Instructions do not alter permissions.

? single: You would like your own version of a team skill without affecting others. How?
- [ ] Change the file in `.claude/skills/` in the project and commit it :: It would change for all.
- [x] Create a skill with a different name under `~/.claude/skills/` :: Personal, no conflict.
- [ ] Delete the team skill :: No.
- [ ] Rewrite CLAUDE.md :: The wrong place.

@cards
Shared or private? | Project CLAUDE.md is shared by Git; ~/.claude/CLAUDE.md is yours alone
Path-scoped rules | `.claude/rules/*.md` with `paths:`; by file type, only when needed
`context: fork` in a skill | Runs in a separate context; only the result returns
Skill or CLAUDE.md? | Occasional procedure: skill. Always valid and short: CLAUDE.md
Order of settings | Managed, command line, local, project, user
Request or lock? | CLAUDE.md is a request; permissions and hooks are a lock
