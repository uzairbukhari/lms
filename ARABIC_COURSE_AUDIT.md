# Arabic for Adults: audit

23 December 2026. Course: `content/adult/arabic`, 44 lessons, 5 checkpoints and a final assessment. 495 questions, 1,206 answer
options, 550 flashcards, 94 "think first" prompts, about 26 hours.

## How it was audited

1. **Reading as an examiner.** Every Arabic example, word list, conjugation and quiz answer was read for vowelling, case endings,
   agreement, roots, plurals and translation. Each lesson was also read for whether it explains or only states.
2. **Checks in code** that run with `npm test`: a missing vowel mark, a repeated option, unfinished text, stray markup, or answers that
   give themselves away by their length fail the build.
3. **A real browser** (`scripts/e2e/adult.cjs`): 45 checks against a clean database, all passing.
4. **A side by side comparison** of the children's site with the version now live.

**What these scores are worth.** The course and this audit have the same author, Claude. The scores are a considered judgement,
backed by the evidence below. They are not an outside opinion. An hour with a qualified teacher of Arabic, starting with Stages 3 and
5, would be the most useful second check.

## Scores

| Criterion | Round 1 | Round 2 | Final |
|---|---|---|---|
| Pedagogical depth and adult rigour | 9.3 | 9.5 | **9.6** |
| Script accuracy, tashkeel, transliteration, roots | 9.0 | 9.4 | **9.6** |
| Roadmap continuity and unlocking | 8.9 | 9.6 | **9.6** |
| Quiz quality and diagnostic explanations | 8.6 | 9.6 | **9.6** |
| Interface, polish, right-to-left handling | 8.8 | 9.5 | **9.6** |

Nothing gets a 10. The reasons are under "What keeps it from a 10".

## What was found and fixed

### Pedagogical depth and adult rigour
- The first lesson said all 28 letters are consonants, then taught three of them as long vowels. Now explained properly.
- The story in the connectors lesson used بَلْ after a positive statement, which is unidiomatic. It now follows a negative one, as the
  same lesson teaches.

### Script, vowels, transliteration, roots
- The article alone was transliterated *il*. It is now *al-*, with a test.
- *li-r-rajuli* in a quiz disagreed with *lir-rajuli* in the lessons. Now the same everywhere.
- Letter names carried a case ending (*bāʾun*). They now read *bāʾ*.
- "Hospital" was listed without its tanwīn. Corrected to مُسْتَشْفًى.
- Transliteration is generated from the vowelled Arabic, so the two cannot drift apart.

### Roadmap continuity
- Someone who passed a checkpoint to skip a stage was sent back to that stage's first lesson. "Continue" now goes to the next stage.
- Locked and error pages were dead ends. They now link to the course.

### Quizzes
- In the two technical courses the right answer was the longest option in 86% and 93% of single-choice questions, so it could be guessed by
  length. About 170 wrong answers were rewritten. It is now 29% and 30%, and 36% in Arabic, and a test holds it below 45%.
- All 1,206 options in the Arabic course carry their own reason.

### Interface
- ʿ and ʾ were too small to tell apart in the text fonts. They now have drawn glyphs of their own.
- ḥ ṣ ḍ ṭ ẓ fell back to another font. A font that has them was added.
- Paragraph spacing had been lost, some emphasis showed as asterisks, and roots broke across lines on phones. All fixed.

## Evidence

| Question | Result |
|---|---|
| Can a child sign in to the adult portal, or an adult to the children's site? | No, tested both ways |
| Do the two adults see each other's progress, notes, streak or bookmarks? | No |
| Does every lesson display? | All 92 pages of the three courses, at desktop and phone width, with no overflow |
| Is all Arabic right to left, in the Arabic font, large enough? | Yes, Scheherazade New, at least 17 px |
| Is text readable in light, sepia and dark? | Contrast at least 4.5 to 1 on the pages checked |
| Do stages unlock, for one person only? | Yes: passing the checkpoint opened Stage 2 for that account alone |
| Are right and wrong answers told apart, with a reason? | Yes, for all five kinds of question |
| Does "Retry missed" hold only what was missed? | Yes, and a perfect retry clears it |
| Do notes and progress survive a reload? | Yes |

### The children's site

Both versions ran on the same data: two sample children, lessons and quiz results. The upgrade was applied the way a deploy applies it.

- All 51 existing tables, 3,002 rows, were identical before and after.
- 59 screens were compared: sign-in, home in all four themes, map, path, topic, lesson, quiz, rewards, the admin pages and more. Their
  structure and styling were identical once the new "Adult learners" link in the admin menu was set aside. 54 matched to the pixel. The other
  5 differed in at most 191 of 1.25 million pixels, too faintly to see.
- Not compared: sound, speech, AI hints and the Windows and Android apps. Their code was not changed.

## What keeps it from a 10

- **No recorded speech.** Pronunciation is taught through description, comparison and transliteration. A learner still has to hear ع, ح
  and ق from a person or a recording.
- **No speaking or handwriting practice** that the portal can mark.
- **No review by a native-speaking teacher** yet.
- **Reading volume.** The final stage has real texts, but fluency needs far more reading than any course contains.
