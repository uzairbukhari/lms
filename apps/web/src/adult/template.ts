/** What "Download template" gives, and what "Copy instructions for Claude" copies. The full reference is docs/ADULT_COURSES.md. */
export const TEMPLATE: { manifest: object; files: Record<string, string> } = {
  manifest: {
    slug: "my-course", title: "My course", subtitle: "One line on who it is for", description: "Two or three sentences on what you will be able to do at the end.", gating: "open",
    stages: [{ id: "stage-1", title: "Stage 1: Foundations", summary: "What this stage covers.", lessons: ["first-lesson", "stage-1-checkpoint"] }],
  },
  files: {
    "first-lesson": `---
title: First lesson
summary: One sentence that says what this lesson gives you.
minutes: 25
---
@objectives
- Explain the main idea in your own words
- Use it on a real case

## The main idea

Write normally. **Bold**, *italic*, \`code\` and [links](https://example.com) work.

:::key
The one sentence to remember.
:::

:::pitfall Where people go wrong
What the mistake looks like, and what to do instead.
:::

:::check
? single: Which case shows the main idea?
- [x] The right case
- [ ] A tempting case
> One sentence on why.
:::

| Situation | What to do |
|---|---|
| A | First option |
| B | Second option |

:::reveal Try it: what would you do if both were true?
The worked answer, hidden until it is asked for.
:::

@quiz
? single: Which statement is the main idea?
- [x] The right statement :: Why it is right.
- [ ] A tempting wrong one :: Why it is wrong.
? multi: Which two apply?
- [x] First :: Why.
- [x] Second :: Why.
- [ ] Third :: Why not.
? type: What is the missing word?
= answer | another accepted answer
> Explanation shown after answering.
? match: Match each term to its meaning
- Term one => Meaning one
- Term two => Meaning two
> Explanation.
? order: Put the steps in order
= Plan | Build | Check
> Explanation.
? single: What should the team do first?
$ A scenario: two or three sentences that set up the case.
- [x] The right action :: Why.
- [ ] The wrong action :: Why not.
@cards
Question on the front | Answer on the back
`,
    "stage-1-checkpoint": `---
title: Stage 1 checkpoint
kind: checkpoint
summary: Mixed questions from the whole stage.
minutes: 20
---

Answer from memory before you look anything up.

@quiz
? single: A question that draws on the whole stage
- [x] Right :: Why.
- [ ] Wrong :: Why not.
`,
  },
};

export const PROMPT = `Write a complete adult self-study course as ONE JSON object: {"manifest": {...}, "files": {"lesson-id": "lesson text", ...}}.

TOPIC: <write your topic here>
LEARNER: an intelligent adult, 30 to 45 minutes a day.

Rules
- manifest: slug (lower-case-with-hyphens), title, subtitle, description, gating ("open" or "sequential"), and stages: [{id, title, summary, lessons: [lesson ids in order]}]. Add "language": "ar" only for an Arabic course. Every lesson id must have an entry in files.
- "sequential" opens a stage only after the previous stage's checkpoint is passed at 70%.
- End each stage with a lesson of kind: checkpoint (12 or more questions). End the course with one of kind: capstone.
- Each lesson: 1,000 to 1,800 words of real teaching with worked examples, then 8 or more questions. No placeholders.
- The app cuts each lesson into slides. Keep paragraphs short and put the point first.
- Put two :::check blocks in each lesson, each after the part it asks about, with one or two quick questions.
- Every option of a choice question carries its own reason after "::". Wrong options must be mistakes people really make.
- In an Arabic course every Arabic word carries all its vowel marks. Never write transliteration: it is generated. Put ~ before a word that is unvowelled on purpose.

Lesson format, shown by example:

${TEMPLATE.files["first-lesson"]}
Other blocks: :::note, :::anchor (memory aid), :::beyond, code fences, and for Arabic
:::words Title        rows: Arabic | meaning | root letters | note   (each row also becomes a flashcard)
:::ex Title           rows: Arabic sentence | translation | literal translation
:::breakdown          first row: sentence | translation, then rows: word | gloss | grammar
:::conj Title         rows: label | Arabic | meaning
Inline Arabic goes in double braces. Close every ::: block with a line containing only :::

Reply with the JSON only.`;
