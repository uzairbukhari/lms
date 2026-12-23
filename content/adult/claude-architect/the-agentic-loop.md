---
title: The agentic loop
kind: lesson
summary: Twenty lines of code turn a model into an agent. What drives the loop, what ends it, and the mistakes everybody makes once.
minutes: 35
---
@objectives
- Write the loop from memory and explain every line
- Use `stop_reason` as the only control signal
- Decide between a fixed workflow and an agent
- Limit an agent without cutting it short

## What an agent is

A **workflow** follows a path that you programmed. An **agent** chooses its next step itself, on the basis of what it has just learned. Technically the difference is a loop:

1. Send the history and the tools to the model.
2. If it wants to use tools: run them, append the results, back to 1.
3. If it is finished: done.

```python
def run(task, max_turns=40):
    messages = [{"role": "user", "content": task}]
    for _ in range(max_turns):                       # safety net, not the normal way out
        reply = client.messages.create(
            model="claude-opus-5-6", max_tokens=16000,
            system=SYSTEM, tools=TOOLS, messages=messages)
        messages.append({"role": "assistant", "content": reply.content})   # complete, unchanged

        if reply.stop_reason == "end_turn":
            return text_of(reply)
        if reply.stop_reason != "tool_use":          # max_tokens, refusal, ...
            return handle(reply)

        results = [
            {"type": "tool_result", "tool_use_id": block.id, **execute(block.name, block.input)}
            for block in reply.content if block.type == "tool_use"]
        messages.append({"role": "user", "content": results})              # ALL results in one message
    raise TurnLimitReached(messages)
```

## `stop_reason` drives the loop

| Value | Meaning | Reaction |
|---|---|---|
| `tool_use` | the model wants to use one or more tools | run, return results, **continue** |
| `end_turn` | the model regards the task as finished | **stop** |
| `max_tokens` | output was cut off | increase the limit or continue; never execute a truncated tool call |
| `refusal` | declined for safety reasons | do not repeat, handle with care |

:::beyond Further values
`pause_turn` can occur with tools that run on Anthropic's servers: send the conversation again as it is to continue. The newest models also know `schema_enforcement_failed`. The exam concentrates on `tool_use` and `end_turn`.
:::

:::key Three wrong ways to end the loop
1. **Searching the text** for "finished" or "task completed". Language is no signal: the model may write "That is finished, now I will check …".
2. **Taking a fixed number of turns** as the main criterion. It cuts off long tasks and lets short ones idle. As a *safety net* it is right.
3. **Assuming that text means the end.** An answer may contain text **and** a tool call: "I am looking for the order." The `stop_reason` decides.
:::

:::check
? match: What do you do next?
- `tool_use` => run the tools and send the results
- `end_turn` => finish
- `max_tokens` => treat the output as cut off
> The loop follows `stop_reason`, not words in the text.
:::

## The history is the memory

The model has no memory between requests. Whatever is not in `messages` did not happen. Consequences:

- Append the assistant's answer **completely**, including tool calls and thinking blocks, not only the text.
- **Every** `tool_use` needs exactly one `tool_result` with the matching ID, even in the case of an error.
- If several calls come in one answer, they can run **in parallel**, and all results return together in **one** message. If you send them separately, the model learns to call tools one at a time.

## Workflow or agent?

| Use a fixed workflow if | Use an agent if |
|---|---|
| the steps are known in advance | the next step depends on the last finding |
| each document is treated alike | the path is different each time |
| predictability is more important than flexibility | the space of possibilities cannot be listed |

A review with fixed aspects (security, then performance, then style) is a **chain of prompts**. "Add tests to this old system" is **adaptive**: first map the structure, then find risky places, then make a plan that changes as you learn.

A frequent mistake in architecture is the decision tree in code *around* an agent: `if "refund" in text: call_refund_tool()`. You are paying for a model that can judge and then judge with keywords. Let it choose, on the basis of good tool descriptions, and secure **the few hard rules** in code.

:::pitfall Silence about the limit
If the safety net `max_turns` applies, do not return the last text as if it were the result. Report that the task was not completed, with the state reached. Otherwise a half-finished investigation looks like a finished one.
:::

:::check
? single: Every document passes through the same four steps. What do you build?
- [x] A fixed workflow
- [ ] An agent with four tools
- [ ] Four agents with a coordinator, so that they can work in parallel
> The steps are known in advance, so predictability wins.

? single: The answer contains two `tool_use` blocks. How many `tool_result` blocks go back?
- [ ] None, if one of the two tools failed
- [ ] One, with both results
- [x] Two
> Each call needs its own result with the matching id, even after an error.
:::

## Who writes the loop?

- **Yourself**, as above: when you need approvals or special control.
- **Tool Runner** in the SDK: the same loop, ready made, for your own tools.
- **Claude Agent SDK**: the loop of Claude Code, with file tools, subagents, hooks and sessions.
- **Managed Agents**: Anthropic runs the loop and the environment.

For the exam: know the loop by heart, and be able to say what the Agent SDK adds (subagents, hooks, sessions, permissions).

## Work it out

:::reveal An agent sometimes ends after the first step. The code says: `if reply.content[0].type == "text": return reply.content[0].text`. Explain the fault.
Before a tool call the model often writes a sentence such as "I will look up the order." This is a text block in first position, followed by a `tool_use` block. The code takes the text for the final answer. Right: check `stop_reason`, and only stop at `end_turn`.
:::

:::reveal A support agent calls `get_customer`, then `lookup_order`, then `get_customer` again with the same data. The history shows that only `reply.content[0].text` is being stored. What is happening?
The tool calls and perhaps results are missing from the history. The model sees no trace of having asked already, and asks again. Store the complete `content` and all results.
:::

@quiz
? single: What decides whether the loop continues?
- [ ] Whether the answer contains text :: Text and tool call may occur together.
- [ ] Whether the word "finished" occurs :: Language is not a control signal.
- [x] `stop_reason`: at `tool_use` continue, at `end_turn` stop :: The one reliable signal.
- [ ] Whether ten turns have been reached :: Only as a safety net.

? order: Put one turn of the loop in order
= send history and tools | append the complete answer to the history | check stop_reason | run the requested tools | append all results in one message
> Then it starts again.

? single: An answer contains three `tool_use` blocks. What do you send back?
- [ ] Only the first result, and the others in the messages that follow :: Each call needs its result in the next message.
- [x] One message with three `tool_result` blocks and the matching IDs :: Also in case of errors.
- [ ] Three messages in succession :: This teaches the model not to work in parallel.
- [ ] A summary as text :: The assignment would be lost.

? single: What role does `max_turns` have?
- [ ] It is the normal end of the loop: each task is planned for exactly this number of turns :: The normal end is `end_turn`.
- [x] A safety net against endless loops, whose application is reported as incomplete :: Not a goal but a brake.
- [ ] It improves quality :: No.
- [ ] It is superfluous :: Without it, a mistake can become expensive.

? match: Match the task to the architecture
- check each invoice against the same five rules => fixed workflow
- find out why production has been slow since yesterday => agent
- translate, then proofread, then format => chain of prompts
- add tests to an unknown old system => adaptive decomposition with a plan
> Is the path known in advance?

? single: The code contains `if "refund" in message: process_refund()`. What do you think of it, with an agent available?
- [ ] Good, since it is predictable :: "I do NOT want a refund" also matches.
- [x] It replaces the model's judgement with keywords. Better: let the model choose and secure hard rules in code :: Decision to the model, guarantee to the code.
- [ ] Good, as it saves tokens :: At the expense of correctness.
- [ ] Only the keyword is badly chosen. Better: a longer list of keywords, maintained by the support team and checked weekly :: The principle is the problem.

? type: Which value of `stop_reason` means "the model regards its task as finished"?
= end_turn | end turn
> `end_turn`.

? single: The model forgets that it has already asked. The most likely cause:
- [ ] The context window is too small :: Not after three steps.
- [x] The history does not contain the complete answers and tool results :: What is not in `messages` did not happen.
- [ ] The model is too old :: No.
- [ ] The tool descriptions are too long :: No.

@cards
Loop signal | `tool_use`: run and continue; `end_turn`: stop
Three wrong ways to end | Searching the text, a fixed number of turns, "there is text"
What goes into the history | The assistant's complete content and one result for every call
Several tool calls in one answer | Run in parallel, all results in one message
Workflow or agent? | Path known in advance or dependent on findings
When the turn limit applies | Report as incomplete, with the state reached
