---
title: Prompts with explicit criteria
kind: lesson
summary: Why "be careful" does nothing, how categories and examples create consistency, and how to improve a prompt like an engineer.
minutes: 35
---
@objectives
- Replace vague wishes with testable criteria
- Choose and write few-shot examples for ambiguous cases
- Structure a production prompt
- Improve prompts with evidence

## Vague instructions change little

A code review bot reports too much. The team adds: "Be conservative. Only report findings with high confidence." The false alarms hardly decrease. Why?

"Conservative" is not a criterion. The model has no yardstick that tells it what *you* consider important. It is just as sure of a trivial style remark as of a real bug, so a filter by confidence does not separate them.

What works is a **decision** made in advance:

```
Report:
- Bugs: code that gives a wrong result or crashes for a reachable input. Name the input.
- Security: untrusted data reaches a query, command, path or HTML without treatment.
- Comments that contradict the code they describe.

Do not report:
- Formatting, naming, personal style.
- Patterns that are used consistently elsewhere in this repository.
- Missing tests, unless the change repairs a bug.

Severity
- high: data loss, security hole, wrong money amounts.   Example: ...
- medium: wrong result in a rare but reachable case.      Example: ...
- low: misleading comment or message.                     Example: ...
```

:::key Describe categories, not character
"What should be reported and what not" is testable. "Be thorough", "be careful" and "be conservative" are wishes about character. If two colleagues could not agree on whether an answer follows the instruction, neither can the model.
:::

### Trust is lost by category

If one category, say "possible performance problem", is wrong in 60 % of cases, developers will soon ignore **all** findings, even the correct security ones. A strong measure is to **switch off** this category for now, improve its prompt separately, and bring it back when it is reliable.

:::check
? single: Which instruction really changes the reports of a review bot?
- [x] "Report bugs. Skip style."
- [ ] "Only report findings when you are highly confident."
- [ ] "Be more conservative."
> Name categories. Adjectives do not make a decision.
:::

## Examples for the grey area

When instructions are clear and results still vary, few-shot examples are the most effective tool. They show **judgement**, not only format.

- **Two to four** examples are often enough.
- Choose the **ambiguous** cases. The easy ones already work.
- Show the **reasoning**: why this action and not the obvious alternative.
- Show also when **nothing** is to be done, or when a field remains empty.

```xml
<example>
  <request>My order 4471 arrived broken and I also want to change my address.</request>
  <reasoning>Two separate concerns. Damage needs the order, so look it up first. The address
  change concerns the account and must not be mixed into the claim.</reasoning>
  <actions>lookup_order(4471); then get_customer; answer both points in one message</actions>
</example>
```

Because the example contains the reasoning, the model can transfer it to cases which look different. A list of bare input-output pairs is imitated more literally.

For extraction, examples reduce invention: show a document whose date is missing, with `"date": null` as the correct output. Show different forms of the same thing: a citation in the text and one in a bibliography, measurements in a table and in a sentence.

## Building a production prompt

A proven order:

1. **Role and goal** in one or two sentences, including who will use the result.
2. **Context**: rules, definitions, policy.
3. **Task with criteria**, including what is *not* to be done.
4. **Examples** for the grey area.
5. **Output format**, better still as a schema.
6. **The variable input**, clearly delimited, at the end.

XML tags such as `<policy>` or `<document>` separate instruction from material. This helps the model and prevents a sentence inside a document from looking like an instruction of yours. (It is not a security barrier.) The order "stable at the front, variable at the back" also pays off in caching.

Give **reasons**. "Never use abbreviations" is followed. "Never use abbreviations, because the text is read out by a speech program" is understood, and applied to symbols too, which you had not thought of.

:::pitfall Shouting
`CRITICAL: YOU MUST ALWAYS …` comes from a time when models overlooked instructions. Current models follow them closely, and shouting leads to exaggeration: the rule is then applied where it does not fit. If everything is "critical", the word means nothing. State normally what applies and when.
:::

:::check
? single: Which cases make the best examples?
- [x] The ambiguous ones, with the reasoning
- [ ] Those with the longest texts
- [ ] The most typical ones, as many as possible
> The easy cases already work. Two to four good examples are often enough.

? single: Where does the material that changes with each request go?
- [ ] At the very start
- [ ] Between the role and the rules, so that it is noticed
- [x] At the end
> Stable parts first. This also helps prompt caching.
:::

## Improving like an engineer

1. Collect 30 to 50 real cases, including the difficult ones, with the expected result.
2. Run them, and read the **errors**, not the average.
3. Group the errors by cause. The largest group determines the next change.
4. Change **one thing**. Run them all again.
5. Look at what became **worse**.
6. Put the prompt under version control, like code.

Whoever changes a prompt after a single striking case, without checking the others, usually moves the problem somewhere else.

## Work it out

:::reveal Improve this: "Summarise the customer conversation. Be concise, but do not leave out anything important."
"Important" and "concise" contradict each other without a yardstick. Better: "Summarise the conversation for a colleague who takes over without having read it. State: 1. what the customer wants, 2. what has already been promised, with amounts and dates, 3. what is still open. At most 120 words. If something was promised orally but not confirmed, say so." The reader, the content, the limit and the doubtful case are now settled.
:::

@quiz
? single: "Only report findings with high confidence" barely reduces false alarms. Why?
- [ ] The model cannot understand the sentence, since it is too short for a system prompt :: It does.
- [x] Confidence is not the same as relevance, and no category is defined :: The bot is sure of trivialities as well.
- [ ] The instruction should be at the end :: Position is not the cause.
- [ ] The temperature is too high :: No.

? single: One category of findings is wrong 60 % of the time, and developers now ignore all of them. The best immediate measure:
- [ ] Ask developers to look more closely :: Trust does not return on request.
- [x] Switch off this category for now and improve its prompt separately :: The reliable ones regain credibility.
- [ ] Show the model's confidence next to each finding so that readers can judge :: Shifts the work to the reader.
- [ ] Report everything twice :: No.

? multi: What makes good few-shot examples?
- [x] They show ambiguous cases :: The easy ones already work.
- [x] They contain the reasoning :: So the judgement can be transferred.
- [ ] There are as many as possible, at least 30 :: Two to four targeted ones often suffice.
- [x] They also show when a field remains empty :: This reduces invention.

? single: What is the purpose of XML tags in a prompt?
- [ ] They make it shorter :: Longer, if anything.
- [x] They separate instruction, material and examples clearly :: Less confusion about what is what.
- [ ] They are a protection against prompt injection :: Helpful for clarity, not a security barrier.
- [ ] They are required by the API :: No.

? order: Order the parts of a production prompt
= role and goal | rules and context | task with criteria | examples | output format | variable input
> Stable at the front, variable at the back.

? single: "Never use abbreviations, because the text is read aloud." Why is the reason useful?
- [ ] It sounds more polite :: That is not the effect.
- [x] The model can transfer the intention to cases you did not mention, such as symbols :: Reasons generalise.
- [ ] It makes the rule binding in all cases, since a reason removes any freedom of interpretation :: Prompts remain probabilistic.
- [ ] It saves tokens :: It costs a few.

? single: After a single striking error you change the prompt and it now works. What is missing?
- [ ] Nothing :: One case proves little.
- [x] Running all other cases again to see what has become worse :: Changes shift problems.
- [ ] A larger model :: No.
- [ ] A new example for this very case :: May help, but does not replace the check.

? type: Which kind of prompting technique shows the model a few worked examples? (two words, or one with a hyphen)
= few-shot | few shot | few-shot prompting | few shot prompting | multishot | multi-shot
> Few-shot prompting.

@cards
Vague vs explicit | "Be conservative" gives no yardstick; name what to report and what not
What to do with an unreliable category | Switch it off, improve it separately, bring it back
Good few-shot examples | Two to four, ambiguous, with reasoning, including "nothing to do"
Why give reasons in prompts | The intention transfers to unforeseen cases
Order of a production prompt | Role, context, criteria, examples, format, variable input
Improving a prompt | One change at a time against a fixed set of cases; look at what got worse
