# Adult learning portal: expansion plan

Requested 22 December 2026. The children's LMS stays exactly as it is. A second, separate portal for two adults is added
beside it at `/adult`, with its own accounts, session, tables, routes, styling and course engine.

## 1. What exists today (audit)

| Area | Finding | Consequence for this work |
|---|---|---|
| Hosting | One Cloudflare Worker (Hono) serves `/api/*` and the built React app. Merging to `main` applies D1 migrations and deploys. | Add to the same Worker. No new infrastructure or secrets. |
| Accounts | `users` holds children (`student`) and admins/teachers. Children sign in with a password; `/admin` sits behind Cloudflare Access. | Adults must not go in `users`: every report, email, widget and streak query reads it. |
| Session | Cookie `lms_session` on path `/`, stored in KV as `sess:<id>`. | Adults get a different cookie, path and KV prefix. |
| Login limits | KV counters `rl:user:*` and `rl:ip:*`, shared by household IP. | Adult failures need their own counters, or a parent's typo could lock a child out. |
| Content | `lessons`, `courses`, `quizzes`, `questions` with age bands, semesters and children's subjects. | The shape does not fit adult courses. Separate schema. |
| Routing | `apps/web/src/App.tsx`: `/admin/*` and everything else (children). `AuthProvider` calls `/api/me`. | Mount `/adult/*` above `AuthProvider`, lazy loaded. |
| Styling | Global `themes.css`, set by `data-theme`; Google Fonts for the children's typefaces. | Everything adult is scoped under `.sx-root`, with its own fonts and tokens. |
| Backup | `lib/backup.ts` lists tables by name. | Append the adult tables, so adult progress is backed up as well. |

## 2. Isolation

| Layer | Children | Adults |
|---|---|---|
| URL | `/`, `/lesson/...` | `/adult/...` |
| API | `/api/...` | `/api/adult/...` |
| Accounts | `users` | `adult_users` |
| Cookie | `lms_session`, path `/` | `lms_adult_session`, path `/api/adult` (the browser never sends it to a children's route) |
| KV keys | `sess:`, `rl:` | `asess:`, `arl:` |
| Tables | existing 40 or so | `adult_*` only, no foreign key in either direction |
| Course content | D1 `lessons` | `content/adult/` in the repository, plus `adult_course_files` for imported courses |
| Front-end code | `src/pages`, `src/anim`, ... | `src/adult/`, its own bundle chunk |

Files shared with the children's app that change, and how: `App.tsx` (one route), `index.html` (skip the theme script on
`/adult`), `worker/src/index.ts` (one route), `admin.ts` + `AdminApp.tsx` + `Shell.tsx` + `More.tsx` (one new admin page),
`backup.ts` (more tables). `worker/src/adult/isolation.test.ts` proves the separation.

### Accounts
The parent creates adult accounts in **Admin > Adult learners** (behind Cloudflare Access), so nobody can self-register on
a public site and no password is stored in the repository. Each account has its own password, progress, quiz history,
review queue, streak, bookmarks, notes and settings. "Can manage courses" is a switch on each account.

## 3. Course engine

`Course -> Stage (module) -> Lesson | Checkpoint | Capstone -> blocks + quiz -> flashcards`

A course is a folder of Markdown files with a small set of directives, documented in `docs/ADULT_COURSES.md`.
One parser in `packages/schema/src/adult` is used by the Worker, by the importer and by the content checks.

- Built-in courses: `content/adult/<slug>/`. They ship with the Worker, so there is no seed step.
- Imported courses: pasted or uploaded in **Adult > Manage courses**, validated with line-level errors, stored in D1 as drafts,
  then published. A built-in course can be edited there too: the edit is saved as an override and can be reverted.
- Question types: single choice, multiple choice, typed answer (with Arabic keyboard), matching, sentence building,
  and scenario questions that carry a case description. Every option can carry its own explanation.
- Grading happens on the server; answers are not in the lesson payload.
- **Transliteration is generated from the vowelled Arabic**, never typed by hand, so script and transliteration cannot disagree.
  A word with a missing vowel mark fails the content check.

Gating: Arabic opens a stage when the previous checkpoint is passed at 70% (the checkpoint itself is always open, so an adult can
test out). The two technical courses are open. "Open everything" is a personal setting.

## 4. Study experience
Today (resume, streak, reviews due, accuracy, roadmap progress), course roadmap, focus reader (light, sepia, dark; text and Arabic
size; slides instead of a long page; vowels on or off; transliteration on or off; outline, notes, bookmarks), quizzes with instant explanations and "Retry missed
questions", spaced-repetition review, notebook, command palette (`Ctrl K`) and keyboard control throughout.

Added on 23 December 2026 after first use: lessons as slide decks with less text, mini quizzes in every lesson, recorded Arabic, speaking
exercises with speech recognition, practice sessions, grades, and a mastery grid of lessons against skills. Every answer is one row in
`adult_answers` (migration 0028); grades, levels and charts are all worked out from it. How it works: `docs/ADULT_COURSES.md`.

## 5. Curricula

### Arabic for Adults (Modern Standard Arabic): 44 lessons, 5 checkpoints, 1 capstone
1. **Script and sound** (9): how the script works; dots and short vowels; the throat and the sukun; emphatics and long vowels; ʿayn to hāʾ; hamza and the special endings; shadda and tanwīn; al-, sun and moon letters; syllables, stress and pausing
2. **The nominal sentence** (9): pronouns and the missing "is"; gender; definiteness and adjectives; this and that; the three cases; iḍāfa; possessive endings; dual and plurals; questions, "not" and "have"
3. **Roots and verbs** (9): root and pattern; past tense I and II; present tense; the verbal sentence; object endings; negation, future and moods; kāna and compound tenses; weak verbs
4. **Everyday Arabic** (8): prepositions; numbers 1 to 10; larger numbers, time and dates; meeting people; food and shopping; directions and travel; work and routine; opinions, comparison and health
5. **Forms and real texts** (9): Forms II and III; IV, V and VI; VII, VIII and X (with IX); participles and verbal nouns; connectors; relative clauses; reading without vowels; news and signs; two classical texts

### Forward Deployed Engineer: 16 lessons, 3 checkpoints, 1 final case
Role and engagement model; discovery; integration, ontology and data quality; prototype to production; security, observability and handover; case studies.

### Claude Architect certification prep: 18 lessons, 3 checkpoints, 1 practice exam of 60 questions
Mapped to the official CCAR-F guide v1.2 (December 2026): agentic architecture 27%, Claude Code 20%, prompting and structured
output 20%, tools and MCP 18%, context and reliability 15%. Topics the user asked for that the exam excludes (token economics,
caching, retrieval) are taught and labelled "beyond the exam".

## 6. Milestones
- [x] Codebase audit and this plan
- [x] Course parser, transliterator, content checks
- [x] Database migration, adult auth, progress, quizzes, review, notes, course management API
- [x] Portal UI
- [x] Admin: Adult learners
- [x] Arabic course
- [x] Forward Deployed Engineer course
- [x] Claude Architect course
- [x] `ARABIC_COURSE_AUDIT.md`: audit, fix, repeat until every score is at least 9.5
- [x] Full typecheck, tests, build; browser check of both portals; pull request

## 7. As built
| Course | Lessons | Questions | Flashcards | Study time |
|---|---|---|---|---|
| Arabic for Adults | 44, plus 5 checkpoints and a final assessment | 495 | 550 | about 26 hours |
| Forward Deployed Engineer | 16, plus 3 checkpoints and a final case | 188 | 95 | about 11 hours |
| Claude Architect Certification Prep | 18, plus 3 checkpoints and a 60-question practice exam | 246 | 108 | about 14 hours |

Every one of the 2,603 answer options carries its own reason. Checks: `ARABIC_COURSE_AUDIT.md`. Adding courses and accounts: `docs/ADULT_COURSES.md`.
