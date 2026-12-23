# Adult study portal: accounts and courses

The adult portal lives at `/adult`. It has its own accounts, sessions, tables and look, and shares nothing with the
children's site except the server it runs on. Design and isolation: [`ADULT_LMS_EXPANSION_PLAN.md`](../ADULT_LMS_EXPANSION_PLAN.md).

## Accounts

1. Open `/admin` (behind Cloudflare Access) and choose **People > Adult learners**. On a phone: **More > Adult learners**.
2. **Add adult**: a name, a username, and a password (leave it empty and one is made). The password is shown once.
3. Each person signs in at `/adult` and can change their password under their own name in the side bar.

One account per person. Progress, quiz history, streak, review cards, notes and bookmarks belong to the account.
"Can add and edit courses" is a separate switch. A forgotten password is reset on the same admin page.
A child's username does not work at `/adult`, and an adult's does not work on the children's site.

## Three ways to add a course

**In the browser (no deploy).** Sign in at `/adult`, open **Manage > Add a course**. The dialog has a template to
download and instructions to copy into Claude with your topic. Choose the files (`course.json` with the `.md` lessons, or one
`.json` bundle), and they are checked at once. Then save a draft or publish. Problems are listed with file and line, and nothing is saved until there are none.

**One lesson at a time.** In **Manage**, open any course, edit a lesson or write a new one, and save. Editing a built-in course
saves a copy over it. **Undo edits** removes that copy. While a saved copy exists, later updates to the
built-in version stay hidden behind it.

**In the repository (part of the app).**

1. Make `content/adult/<slug>/course.json` and one `<lesson-id>.md` per lesson.
2. Run `node scripts/index-adult-content.mjs`. Repeat whenever a lesson file is added, renamed or removed.
3. Run `npm test`. It checks every course in the folder.

## `course.json`

```json
{
  "slug": "example",
  "title": "Example course",
  "subtitle": "One line under the title",
  "description": "What the learner will be able to do at the end.",
  "gating": "open",
  "stages": [
    { "id": "basics", "title": "1. Basics", "summary": "What this stage achieves.", "lessons": ["first-lesson"] }
  ]
}
```

| Field | Meaning |
|---|---|
| `slug` | The address, `/adult/courses/<slug>`. Lower-case letters, digits and hyphens. Keep it: progress is stored under it. |
| `gating` | `open`, or `sequential`: a stage opens when the checkpoint of the stage before is passed at 70%. The checkpoint itself is always open, so a learner can test out. |
| `language` | Only `"ar"`, for an Arabic course: adds the Arabic keyboard and requires full vowel marks. Leave it out otherwise. |
| `lessons` | File names without `.md`, in order. Keep them once people have started: progress is stored under them. |

## A lesson

```markdown
---
title: First lesson
kind: lesson
summary: One sentence that says what is in it.
minutes: 25
---
@objectives
- Something the learner can do afterwards

## A heading

Text with **bold**, *italic*, `code`, lists, tables and fenced code blocks.

:::pitfall The usual mistake
What goes wrong, and why.
:::

:::reveal What would you do first?
The answer, hidden until it is asked for.
:::

@quiz
? single: Which statement is true?
- [x] The right one :: Why it is right.
- [ ] The tempting one :: Why it is wrong.
- [ ] The careless one :: What it overlooks.

? multi: Which of these apply?
- [x] First :: Reason.
- [x] Second :: Reason.
- [ ] Third :: Reason.

? type: What is the word for this?
= answer | another accepted answer
> Shown after answering.

? match: Match each term to its meaning
- term one => meaning one
- term two => meaning two
> Shown after answering.

? order: Put the steps in order
= first | second | third
+ a word that does not belong
> Shown after answering.

@cards
Front of a flashcard | Back of it
```

- `kind` is `lesson`, `checkpoint` (ends a stage) or `capstone` (ends the course).
- Callouts: `:::note`, `:::key`, `:::pitfall`, `:::anchor` (a memory aid) and `:::beyond` (outside the exam or the core path).
- Every option needs a reason after `::`. The right answer should not stand out by its length: in built-in courses a test fails if it
  is the longest option in 45% or more of the single-choice questions.

### Arabic

Write Arabic as `{{كِتَابٌ}}`, fully vowelled. The transliteration is worked out from the vowels, so never type it by hand.
`{{~كتاب}}` marks text that is unvowelled on purpose. A missing vowel mark is an error.

| Block | Each row |
|---|---|
| `:::ex Title` | `Arabic sentence`, `translation`, optional literal reading |
| `:::breakdown` | first row: sentence, translation. Then: `word`, `meaning`, `what it does here` |
| `:::words Title` | `word`, `meaning`, `root letters`, optional note. Every row also becomes a flashcard. |
| `:::letters` | `letter`, `its name`, `sound`, `shape` |
| `:::conj Title` | `person`, `form`, `meaning` |

Columns are separated by `|`, and each block ends with `:::`.

## Checks

`npm test` covers the format, grading, review schedule, accounts, isolation and all built-in content.
`scripts/e2e/adult.cjs` drives the whole portal in a real browser against a throwaway local database; how to run it is at the top of the file.
