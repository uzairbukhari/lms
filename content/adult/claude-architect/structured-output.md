---
title: Structured output
kind: lesson
summary: Get JSON that always parses, design schemas that do not invite invention, and know what a schema cannot guarantee.
minutes: 35
---
@objectives
- Choose between tool use with a schema, structured outputs and plain instructions
- Design schemas with empty, unclear and other values
- Distinguish syntax errors from errors of meaning
- Use `tool_choice` as the exam expects it

## Three ways to JSON

| Way | Guarantees | Use |
|---|---|---|
| "Answer in JSON" in the prompt | nothing | quick experiments |
| **Tool with a JSON schema** | arguments in the shape of the schema | the method the exam teaches |
| **Structured outputs** (`output_config.format`, or `strict: true` on tools) | valid JSON according to the schema | today's standard for extraction |

Asking in the prompt alone sooner or later produces a friendly sentence before the bracket, or a missing comma. At 10,000 documents a night, one in a thousand is ten errors.

The classic pattern defines a tool that is never "executed". Its only purpose is that its arguments are the desired data:

```python
extract = {
    "name": "record_invoice",
    "description": "Record the data of exactly one invoice.",
    "input_schema": {
        "type": "object",
        "properties": {
            "invoice_no":   {"type": "string"},
            "issued_on":    {"type": ["string", "null"], "description": "ISO date. null if not stated."},
            "currency":     {"type": "string", "enum": ["GBP", "PKR", "USD", "EUR", "other"]},
            "currency_raw": {"type": ["string", "null"], "description": "Original text if currency is 'other'."},
            "lines":        {"type": "array", "items": {"$ref": "#/$defs/line"}},
            "total_stated": {"type": ["number", "null"]},
            "total_calculated": {"type": "number", "description": "Sum of the lines, calculated by you."},
        },
        "required": ["invoice_no", "issued_on", "currency", "currency_raw", "lines", "total_stated", "total_calculated"],
        "$defs": {"line": {"type": "object", "properties": {"text": {"type": "string"}, "amount": {"type": "number"}},
                            "required": ["text", "amount"]}},
    },
}
```

With current models, the same is done more directly:

```python
result = client.messages.parse(
    model="claude-opus-5-6", max_tokens=8000,
    messages=[{"role": "user", "content": document}],
    output_format=Invoice,          # a Pydantic class
)
invoice = result.parsed_output
```

## `tool_choice`

| Value | Meaning | Typical use |
|---|---|---|
| `auto` | the model decides, and may answer in text | conversation |
| `any` | some tool must be called | several extraction schemas, type of document unknown |
| `{"type": "tool", "name": …}` | exactly this one | a fixed first step, e.g. extract metadata before enrichment |

:::beyond Current models
Claude Opus 5.6, Sonnet 5.6 and Fable 5.2, among others, **reject** `any` and a named tool with error 400. There you use structured outputs when you only want data, or `auto` with a clear instruction and `strict: true`, and check whether a call was made. In the exam, `any` remains the right answer to "guarantee that a tool is called, whichever fits".
:::

:::check
? match: What does each value mean?
- `auto` => the model may answer in text
- `any` => some tool must be called
- `{"type": "tool", …}` => exactly this tool
> Current models no longer accept the two forced values. For the exam you need all three.
:::

## Schemas that do not invite lies

If a field is required and cannot be empty, the model has to write something, even if the document contains nothing. **The schema forces the invention.** Therefore:

- **Nullable fields** for everything that might be missing, with "null if not stated" in the description.
- **`unclear`** as a value in enumerations when the evidence is ambiguous.
- **`other` plus a free-text field** for values you did not foresee. Otherwise a "ferry company" is pressed into "airline".
- **Normalisation rules** in the prompt: "Dates as YYYY-MM-DD. 03/04/2026 in British documents means 3 April."
- **Evidence**: a field for the sentence on which a value is based. This makes checking easier and inventing harder.

:::key Syntax, not truth
A schema guarantees the **shape**. It does not guarantee that the date is right, that the sum matches the lines, or that the amount is in the right field. Errors of meaning need checks of meaning: in code, in a second pass, or by people.
:::

That is why the schema above contains `total_stated` **and** `total_calculated`. If they differ, code notices immediately, and the document goes to a person. The model has been given a way to reveal a contradiction and not to smooth it over.

:::check
? single: A document has no date, but `date` is required. What happens?
- [ ] The request fails
- [x] The model invents one
- [ ] The model leaves the field out and explains the reason
> Make the field nullable, so that an honest answer is possible.

? single: What does a strict schema guarantee?
- [ ] That every value was found in the document
- [x] The shape of the answer
- [ ] That the total is right
> Syntax, not truth. Sums and sources need their own check.
:::

## Limits you should know

- **Truncation.** If the output reaches `max_tokens`, the JSON is incomplete. Check `stop_reason` before you parse.
- **Refusal.** With `stop_reason: "refusal"`, there is no result according to the schema.
- **`schema_enforcement_failed`** on the newest models: discard the answer and send the request again.
- **Too large a schema.** 80 fields in one pass reduce the quality. Divide it by subject.

:::pitfall Removing the thinking room
If the first field is `"decision": "reject"`, the reasoning comes too late. Put `reasoning` or `evidence` **before** the conclusion in the schema, or allow the model to think before it answers. The order of fields is the order in which they are written.
:::

## Work it out

:::reveal Medical reports are extracted. Field `allergies: string[]`, required. For 9 % of patients the result says `["none"]`, although the report does not mention allergies at all. Repair the schema.
"None known" and "not mentioned" are two different statements, and with medication the difference is dangerous. For example: `allergy_status: "documented" | "explicitly_none" | "not_mentioned"`, plus `allergies: string[]`, empty in the last two cases, plus `evidence: string | null`. Now the model has an honest answer for each case.
:::

@quiz
? single: What does a JSON schema with tool use guarantee?
- [ ] That all values are correct :: Shape, not truth.
- [x] That the arguments have the prescribed shape :: Syntax errors disappear, errors of meaning remain.
- [ ] That no field is ever empty :: That depends on the schema.
- [ ] That the answer is short :: No.

? single: 14 % of documents contain no date, yet the extracted data always has one. The cause is most likely:
- [ ] The model is too small :: Even large ones obey a schema.
- [x] The field is required and may not be null :: The schema forces an invention.
- [ ] The prompt is too long :: Unlikely.
- [ ] The documents are scanned and hard to read :: A missing date is still missing.

? single: According to the guide: documents of unknown type, three extraction tools, and it must be certain that one is called. Which `tool_choice`?
- [ ] `auto` :: The model may answer in text.
- [x] `any` :: Some tool is guaranteed, and the model chooses which.
- [ ] a named tool :: You do not know the type.
- [ ] `none` :: Forbids tools.

? match: Match the design element to its purpose
- nullable field => information may be missing
- value `unclear` => the evidence is ambiguous
- `other` plus free text => an unforeseen category
- `total_calculated` beside `total_stated` => reveal contradictions
> Each offers an honest way out where the model would otherwise invent.

? single: Why should `evidence` stand before `decision` in the schema?
- [ ] Alphabetical order :: No, and it would be the other way round.
- [x] Fields are written in order, so the reasoning can influence the decision :: Afterwards it would only be a justification.
- [ ] The API requires free text before every enumerated value in a schema :: No.
- [ ] It saves tokens :: No.

? type: Which field of the response do you check before parsing, to notice truncation?
= stop_reason | stop reason
> `stop_reason`. At `max_tokens` the JSON is incomplete.

? multi: Which are errors of meaning that a schema does not catch?
- [x] The line amounts do not add up to the total :: Needs a check in code.
- [x] The delivery date is in the field for the invoice date :: Right type, wrong meaning.
- [ ] A comma is missing :: That would be syntax, and excluded.
- [x] The currency is GBP although the document says USD :: A permitted value, but wrong.
- [ ] A field has the wrong type :: Excluded by the schema.

? single: What do you use on Claude Opus 5.6 if you only want data in a fixed shape?
- [ ] `tool_choice: any` :: Rejected with error 400.
- [ ] A half-finished assistant message with "{" :: Prefilling is no longer supported.
- [x] Structured outputs with a schema :: `output_config.format`, or `parse()` in the SDK.
- [ ] A request in the prompt and a regular expression :: No guarantee.

@cards
What a schema guarantees | Shape, never truth
Why models invent missing values | A required field that may not be null leaves no honest answer
`tool_choice: any` | Some tool must be called; the model chooses (exam). Rejected by the newest models
Honest ways out in a schema | null, unclear, other plus free text
Self-checking schema | Both the stated and the calculated total
Order of fields | Evidence and reasoning before the decision
