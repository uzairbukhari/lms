---
title: Enforcement, hooks and handoffs
kind: lesson
summary: Where a prompt is not enough: prerequisites in code, hooks before and after each tool call, and handing over to people who do not have the history.
minutes: 35
---
@objectives
- Decide between instruction and enforcement
- Use hooks before and after tool calls
- Build prerequisites into multi-step processes
- Write a handoff which a person can act on

## Probably or always

An instruction in a prompt works *very often*. For tone, order of presentation or choice of approach, that is enough. For three kinds of rule it is not:

- **Money**: no refund above £500 without approval.
- **Identity**: no account data before verification.
- **Law and safety**: no deletion without the retention check.

If the exam says "must", "in every case", "financial consequences" or "in 8 % of cases, despite the instruction", then **deterministic enforcement** is wanted.

:::anchor The barrier and the sign
A sign says "Please wait". A barrier stays closed. Signs are cheap, friendly and sufficient nearly everywhere. At a level crossing you want a barrier.
:::

:::check
? single: In 8 % of cases the agent skips verification, despite the instruction. What helps?
- [x] A check in code before the tool
- [ ] More examples of correct verification in the prompt
- [ ] A clearer instruction in capitals
> The barrier and the sign: a prompt asks, code prevents.
:::

## Prerequisites

The simplest enforcement is in the tool itself: it only works when the preceding step has demonstrably taken place.

```python
class Session:
    verified_customer: str | None = None

def process_refund(session, order_no, amount):
    if session.verified_customer is None:
        return error("business", False, "Customer is not verified.", "Call get_customer first.")
    order = orders.get(order_no)
    if order.customer_id != session.verified_customer:
        return error("permission", False, "Order belongs to another customer.", "Ask for the right order number.")
    if amount > 500:
        return error("business", False, "Amount above the £500 limit.", "Call escalate_to_human.")
    return payments.refund(order_no, amount, key=f"refund-{order_no}")
```

The model can call the tools in any order it likes. The wrong order simply has no effect, and the error message shows the right way.

## Hooks

Hooks are your own code which the agent framework runs at fixed points, **independently of what the model wants**.

| Hook | Time | Typical use |
|---|---|---|
| `PreToolUse` | before a tool call | block, change, demand approval |
| `PostToolUse` | after it, before the model sees the result | normalise, shorten, record |
| `Stop`, `SubagentStop` | when work is to be ended | check whether everything has been done |
| `SessionStart` | at the beginning | load context |

**Before**: intercept an outgoing call that violates a rule, and redirect it to another path, for example to a person.

**After**: three MCP servers give dates as Unix time, as `03/04/2026` and as ISO. A `PostToolUse` hook converts everything into one format **before** the model has to think about it. More reliable than the sentence "please note the different date formats", and it saves tokens in each turn.

In Claude Code, hooks are entered in `settings.json`:

```json
{
  "hooks": {
    "PreToolUse": [
      { "matcher": "Bash", "hooks": [ { "type": "command", "command": ".claude/hooks/no-prod-db.sh" } ] }
    ],
    "PostToolUse": [
      { "matcher": "Edit|Write", "hooks": [ { "type": "command", "command": "npx prettier --write \"$(jq -r .tool_input.file_path)\"" } ] }
    ]
  }
}
```

If a `PreToolUse` script ends with **exit code 2**, the call is blocked, and its error output goes to the model as the reason.

:::key Hook or prompt?
Would a single violation be a **disaster** or merely **untidy**? Disaster: hook or prerequisite. Untidy: prompt. And whatever a normal program can do (formatting, for example) should be done by a normal program.
:::

:::pitfall A gap beside the barrier
You block `rm -rf` with a hook, but a script the agent writes and executes does the same. Ask of each barrier: what other paths lead there? Real security comes from **rights** (the database account cannot delete), and the hook is a second layer.
:::

:::check
? match: Which hook fits?
- Block a refund above the limit => `PreToolUse`
- Turn three date formats into one => `PostToolUse`
- Load notes at the beginning => `SessionStart`
> Before the call you can prevent. After it you can tidy up.

? single: A `PreToolUse` script ends with exit code 2. What happens?
- [ ] The session ends
- [ ] The call runs, and a warning is written to the log
- [x] The call is blocked
> Its error output goes to the model as the reason.
:::

## Requests with several concerns

"The delivery is late, one item is broken, and I was charged twice." A good agent divides this into three concerns, investigates them in parallel using the common context (one customer, perhaps one order), and answers with **one** coherent message. If it only answers the first, the prompt lacks an instruction, or better an example, for several concerns.

## Handing over to people

The person who takes over usually **does not see the conversation**. A handoff is therefore self-contained:

```json
{
  "customer_id": "C-10482",
  "concern": "Refund for a damaged laptop, order 48213",
  "established": ["Identity verified", "Damage visible in photo", "Delivered 12 days ago"],
  "cause": "Transport damage",
  "requested_amount": 740,
  "why_escalated": "Above the £500 limit",
  "recommendation": "Approve in full, replacement not in stock",
  "promised_to_customer": "Answer within one working day"
}
```

The last line is easily forgotten and is often the most important one: what has already been promised?

## Work it out

:::reveal In 12 % of cases the agent calls `lookup_order` using only the name, without `get_customer`, and occasionally shows data of the wrong customer. The team suggests more examples in the prompt. What do you say?
Examples lower the rate but leave a remainder, and each remaining case is a data protection incident. So build a prerequisite: `lookup_order` and `process_refund` are blocked until `get_customer` has returned a verified ID. Examples may be added, for a smoother flow, but not as protection.
:::

:::reveal A hook should block refunds above £500. `PreToolUse` or `PostToolUse`?
`PreToolUse`. After the call, the money has gone. `PostToolUse` is for processing results.
:::

@quiz
? single: In 8 % of cases an agent violates a rule with financial consequences, though it stands in the prompt. What is right?
- [ ] Put the rule in capital letters at the start and end :: Lowers the rate, no guarantee.
- [ ] Six examples of correct behaviour :: Likewise.
- [x] A prerequisite in code that blocks the call :: Deterministic.
- [ ] A weekly evaluation of violations :: Detects, does not prevent.

? match: Match each task to the hook
- block a refund above the limit => PreToolUse
- bring different date formats into line => PostToolUse
- check before finishing whether the tests pass => Stop
- load the project's current status => SessionStart
> Before, after, at the end, at the beginning.

? single: Why is normalising by `PostToolUse` better than an instruction in the prompt?
- [ ] It looks tidier :: Not the reason.
- [x] It is reliable, costs no thinking and no tokens in each turn :: Work for ordinary code.
- [ ] The model may not see dates :: It may.
- [ ] Prompts cannot mention dates, whereas hooks are permitted to :: They can.

? type: With which exit code does a `PreToolUse` script in Claude Code block a call?
= 2 | exit 2 | exit code 2
> 2. The error output is shown to the model as the reason.

? multi: Which contents does a handoff to a person need?
- [x] What has been established :: So that they do not begin again.
- [x] Why it is being handed over :: What decision is needed?
- [x] A recommendation :: Speeds up the decision.
- [x] What was promised to the customer :: Otherwise promises are broken.
- [ ] The complete transcript as the only information :: Too long, and often not accessible.

? single: Tone should always be friendly. Hook or prompt?
- [ ] Hook, as "always" is demanded :: Tone cannot be checked with a simple rule, and a slip is no disaster.
- [x] Prompt, perhaps with examples :: A matter of judgement.
- [ ] Neither :: The prompt has an effect.
- [ ] A second agent for each sentence :: Disproportionate.

? single: You block the command `DROP TABLE` in Bash by a hook. What remains the more reliable protection?
- [ ] A second hook that also recognises the command in lower case :: Always one step behind.
- [x] A database account without the right to delete :: Rights limit all paths, including those you did not foresee.
- [ ] A sentence in CLAUDE.md :: Probabilistic.
- [ ] Trust in the model :: No.

? single: A message contains three concerns, and the agent answers only the first. The best measure is:
- [ ] Ask customers to send only one concern per message, so that each conversation stays focused and brief :: Shifts the burden.
- [x] Instruct and show by example: divide up concerns, investigate each, answer in one message :: Judgement by examples.
- [ ] Always hand over to a person :: Unnecessary.
- [ ] Three separate agents for all messages :: Over-engineered.

@cards
When a prompt is not enough | Money, identity, law and safety: enforce in code
PreToolUse vs PostToolUse | Before: block, change, approve. After: normalise, shorten, record
Exit code 2 | Blocks the call in Claude Code and tells the model why
Prerequisite in a tool | Works only when the earlier step has demonstrably happened
Contents of a handoff | Concern, established facts, cause, reason, recommendation, promises
Strongest layer of protection | Restricted rights; a hook is the second layer
