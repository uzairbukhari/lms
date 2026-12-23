---
title: Checkpoint: prompting, output and tools
kind: checkpoint
summary: Fourteen questions in exam style on domains 2 and 4.
minutes: 28
---
@objectives
- Answer scenario questions in two minutes each
- Tell the cause from the symptom

## The scenario

**Extraction of structured data.** Your system reads delivery contracts from more than 300 suppliers, in PDF and Word, extracts 22 fields as JSON through a tool, checks them and passes them on to purchasing. Documents differ greatly in structure. Some fields are missing in many contracts. Results with doubts go to two employees.

Read each option as if a colleague had suggested it, and ask: *would it remove the stated cause, and is it the smallest measure that does so?*

:::pitfall The tempting sentence
In half of the questions, one option is "add an instruction to the system prompt". Sometimes that is right, namely when judgement or a criterion is missing. It is wrong when a guarantee is needed or when the information does not exist.
:::

:::reveal A warm-up: the field `penalty_clause` is filled with plausible text in 11 % of contracts that contain no such clause. Name the cause in one sentence.
The field is required, and the schema offers no way of saying "not present", so the model fills it. Make it nullable and describe when null applies.
:::

@quiz
? single: The extraction returns invalid JSON in 0.4 % of cases, although the prompt demands valid JSON. The most effective measure:
- [ ] Repeat the instruction at the end :: The rate falls but remains above zero.
- [x] Define a tool with a JSON schema, or use structured outputs, and read the result from it :: Syntax errors are excluded.
- [ ] Repair missing brackets and commas with a regular expression before the result is parsed :: Symptom.
- [ ] Use a larger model :: No guarantee.

? single: For `payment_terms`, the enumeration knows "30 days", "60 days" and "90 days". For contracts with "45 days", "30 days" appears. What do you change?
- [ ] Add "45 days" :: Until "50 days" comes along.
- [x] Add `other` with a free-text field for the original wording :: Open to the unforeseen.
- [ ] Ask the model to be more accurate and to choose the closest category every time :: It had no correct option.
- [ ] Remove the field :: Purchasing needs it.

? single: Validation finds that the partial amounts do not match the total. What do you do?
- [ ] Send the same request again :: Without information about the error.
- [x] Send the document, the failed extraction and the exact difference, and ask for correction :: Retry with specific feedback.
- [ ] Take the total and ignore the parts :: You do not know which is wrong.
- [ ] Set both to null :: Throws away data.

? single: The delivery date is missing in the extract. The contract says: "as per Annex C". Annex C was not sent. Three retries follow. What is right?
- [ ] A fourth retry with a stronger model and a sterner note about the missing amount :: The information is not there.
- [ ] Take the contract date plus 30 days :: Invention.
- [x] No retry: obtain Annex C, or set the field to null and hand it to a person :: A retry cannot find what is missing.
- [ ] Increase `max_tokens` :: No truncation.

? single: Informal measures ("about two pallets") are handled differently each time, despite detailed instructions. What helps most?
- [ ] An even longer instruction :: That is what has failed.
- [x] Two to four examples with such phrases and the desired result, including the reasoning :: Examples convey judgement.
- [ ] Switch to batch :: Changes the price, not the result.
- [ ] Forbid informal measures :: Suppliers write as they wish.

? single: 60,000 old contracts are to be processed by the end of the month. How?
- [ ] Synchronously with 200 parallel connections, so that errors show at once :: Possible, but twice as expensive for no benefit.
- [x] As batches with `custom_id`, after testing the prompt on a sample :: Nobody is waiting, and errors do not multiply.
- [ ] In a single request with one million tokens :: Too much, and attention suffers.
- [ ] By hand :: No.

? single: In a batch of 5,000 requests, 37 failed because the documents were too long. The best way:
- [ ] Submit the complete batch again :: You pay for 4,963 twice.
- [x] Identify the 37 by `custom_id`, divide the documents, and resubmit only these :: Targeted.
- [ ] Ignore them, as it is under 1 % :: 37 contracts would be missing.
- [ ] Shorten all the documents to be on the safe side and submit the entire batch again :: Harms the good ones.

? single: Overall accuracy is 97 %. Management wants to do without human checks from tomorrow. What do you check first?
- [ ] The cost :: Not the risk.
- [x] Accuracy by document type and field, since an average can hide a bad group :: For example handwritten amendments with 71 %.
- [ ] Whether employees agree :: Important, but not a measure of quality.
- [ ] The response time :: No.

? single: An agent has `search_contracts` ("Searches contracts") and `search_documents` ("Searches documents") and mixes them up. What first?
- [ ] A preceding request to a small model that decides which of the tools is to be used :: Extra cost, and the cause remains.
- [x] State clearly in names and descriptions what each covers and what it does not :: Cause.
- [ ] Remove one at random :: No.
- [ ] Set a lower temperature :: No.

? single: The supplier register does not respond. The tool returns `[]`. The agent tells purchasing: "This supplier is not registered." What needs to change?
- [ ] The prompt: "Check twice" :: The second time gives `[]` too.
- [x] The tool: on failure return an error with category and retry hint, and an empty list only after a successful search :: Separate empty from failed.
- [ ] The agent should be instructed never to give information about suppliers that it has not looked up twice :: No.
- [ ] A longer timeout only :: Reduces frequency, and confusion remains.

? single: A team wants to give the extraction agent web search, email and calendar as well, "in case it is useful". Your answer:
- [ ] Yes, more abilities do no harm :: They make choice harder and invite misuse.
- [x] No, only tools that its role needs :: Small, suitable tool sets.
- [ ] Yes, but forbid use of the others in the prompt :: Then why provide them?
- [ ] Only the calendar :: No reason.

? multi: Which measures suit the goal "reduce invention in extraction"?
- [x] Nullable fields with a description of when null applies :: An honest way out.
- [x] A field with the supporting sentence from the document :: Verifiable.
- [x] An example in which information is missing and null is correct :: Shows the desired behaviour.
- [ ] Make all fields required :: Forces inventions.
- [ ] Praise the model for complete results :: Rewards filling in.

? single: The same conversation that extracted the data is asked: "Are you sure?" It says yes, and errors remain. Better:
- [ ] Ask three times :: The same reasoning three times.
- [x] A new, independent request with the document, the result and the criteria :: Without the history of its own reasoning.
- [ ] Ask for a confidence from 1 to 10 :: Poorly calibrated.
- [ ] Put the question more politely :: No.

? order: Order the construction of a reliable extraction
= schema with honest ways out | test on a labelled sample | validation with targeted retry | routing of doubtful cases to people | batches for the bulk
> First the shape, then the evidence, then the volume.
