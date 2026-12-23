---
title: The shape of an engagement
kind: lesson
summary: Scoping, validation, delivery and exit: what each phase must prove, and when to stop.
minutes: 30
---
@objectives
- Describe the phases of an engagement and the question each answers
- Write an engagement brief of one page
- Set kill criteria before work begins
- Explain why the smallest end-to-end slice comes first

## Phases are questions

Plans fail when phases are defined by activities ("four weeks of data engineering"). Define each phase by the **question it must answer**, and you will know when it is over.

| Phase | Question | Typical length | Evidence at the end |
|---|---|---|---|
| Scoping | Is there a problem worth solving, and can we reach the data? | days to 2 weeks | a named decision, a named owner, one real extract |
| Validation | Does our approach work on **their** cases, in the eyes of **their** users? | 2 to 6 weeks | results on an agreed test set, users who want more |
| Delivery | Does it work every day without us? | 6 to 16 weeks | real use, monitoring, support, trained owners |
| Exit | Who owns it, and what did we learn? | 1 to 4 weeks | handover, product feedback, a decision about what is next |

OpenAI has described its own work in much the same way: a short period of early scoping, often on site and with synthetic data while access is being arranged, then validation with evaluations built together with users, then delivery of the smallest unit that works from end to end.

:::check
? match: Which question does each phase answer?
- Scoping => Is it worth solving, and can we reach the data?
- Validation => Does it work on their cases, for their users?
- Delivery => Does it work daily without us?
- Exit => Who owns it now?
> A phase ends when its question is answered, not when its activities are finished.
:::

## Smallest end-to-end slice

Meridian's planners decide each afternoon which containers to move to which stack, so that lorries arriving the next morning do not have to wait. A plan by layers would be:

```
weeks 1-4   connect all data sources
weeks 5-8   build the data model
weeks 9-12  build the optimiser
weeks 13-16 build the interface, show it to users
```

Every layer is reasonable, and the first contact with a user takes place in week 13. A plan by slices is:

```
week 1  one stack, yesterday's data as a CSV file, a list on paper: "would you have moved these?"
week 3  one terminal block, daily extract, a plain web page, two planners
week 6  that block every day, with corrections recorded
week 10 the whole terminal
```

The second plan produces less code in the first month and far more knowledge. It also places the largest risk, *will planners trust a suggestion?*, at the beginning.

:::key Order work by risk, not by dependency
Ask: what single fact, if false, makes the rest worthless? Test this first, even if it means faking everything around it.
:::

:::check
? single: You fear that planners will ignore suggestions. What comes first in the plan?
- [x] A rough suggestion shown to one planner
- [ ] The complete data platform, since everything else depends on it
- [ ] A polished screen design
> Order the work by risk. The greatest doubt is tested first and cheaply.

? single: When are kill criteria written?
- [x] At the start, while everyone is optimistic
- [ ] In the final report
- [ ] When the pilot begins to disappoint the sponsor
> Later, nobody can agree on them without losing face.
:::

## The one-page brief

Before you write code, write this, and have the sponsor correct it:

```markdown
# Engagement brief: Meridian Ports, yard planning
Decision we improve:  which containers to re-stack each afternoon
Who makes it:         shift planners (6 people); owner: Head of Yard Operations
Today:                experience plus a printed list; about 340 unplanned moves a day
Target:               under 250 unplanned moves a day in Block C within 10 weeks
We need:              read access to the terminal system; 2 planners, 3 hours a week
Not in scope:         vessel planning, customs, the Felixstowe site
We stop if:           no extract by day 10, or planners reject >50% of suggestions in week 6
Afterwards owned by:  Yard Systems team (lead to be named by week 4)
```

Three lines do most of the work. **Not in scope** protects the schedule. **We stop if** protects both parties' money. **Afterwards owned by** prevents the hero trap from the first day.

## Kill criteria

Nobody likes to write them, and that is why they have to be written while everyone is still optimistic. A good criterion is **observable**, has a **date**, and names a **consequence**. "We stop if the project isn't going well" meets none of the three. "If we have no production extract by day 10, we pause and the sponsor escalates" meets all.

:::pitfall The pilot that never ends
A pilot without an end date becomes a comfortable permanent state: the customer enjoys free attention, the vendor counts a "live customer", and nobody has to decide anything. Time-box it. Ninety days is a common upper limit, and a pilot should end in one of three words: expand, stop, or change.
:::

## Rhythm

Within the phases, the week needs a beat:

- **Twice a week** something new in front of real users, however small.
- **Weekly** a written note of half a page to the sponsor: what we learned, what changed, what we need, what worries us.
- **Every two weeks** a decision meeting. If there is no decision to make, cancel it.

The written note is the most underrated tool of the job. It creates a record, it forces you to think, and it is read by people you have never met.

## Work it out

:::reveal The sponsor says: "Kill criteria sound negative. Let us stay positive." How do you answer?
Agree with the goal and keep the content. "I would like this to be the safest decision you make this year. If we have not got data after ten days, neither of us should be paying for engineers to wait. Shall we call them *checkpoints*?" The name is negotiable, the date and the consequence are not.
:::

:::reveal Halfway through validation, the results are good, but the two planners in the trial have stopped opening the tool. What does the phase tell you?
Validation asks whether it works *in the eyes of their users*. The answer is currently no, whatever the metrics say. Do not proceed to delivery. Sit next to the planners for a shift and find out at which moment they would need it and what they do instead.
:::

@quiz
? order: Put the phases in order
= scoping | validation | delivery | exit
> Is it worth it? Does it work on their cases? Does it work without us? Who owns it now?

? single: What should come first in the plan for an uncertain project?
- [ ] The component that others depend on :: Building by dependency postpones the biggest risks.
- [x] The assumption that would make everything else worthless if false :: Order by risk.
- [ ] The part the team knows best :: Comfortable, but it teaches nothing.
- [ ] The user interface, since it is visible and convinces the sponsor early on :: Only if user acceptance is the greatest risk, and a sheet of paper may do.

? single: Which is a usable kill criterion?
- [ ] We stop if important stakeholders lose interest or if the results are not convincing enough overall :: Not observable, and without a date.
- [ ] We stop if quality is insufficient :: "Insufficient" needs a number.
- [x] If planners reject more than half of the suggestions in week 6, we stop and review the approach :: Observable, dated, with a consequence.
- [ ] We never stop, we adapt :: Then the pilot never ends.

? single: What is the main weakness of the plan by layers (data, model, optimiser, interface)?
- [ ] It needs too many engineers :: Staffing is not the point.
- [x] Users see something only after three months, so the biggest risk is tested last :: By then most of the money is spent.
- [ ] Layers are bad architecture :: The architecture can be layered. The **plan** should not be.
- [ ] The data will be out of date :: A side issue.

? multi: Which lines belong in a one-page brief?
- [x] The decision to be improved and who makes it :: Without it you are building features.
- [x] What is not in scope :: It protects the schedule.
- [x] Who owns the result afterwards :: Handover starts on day one.
- [ ] The full database schema :: A detail for a working document.
- [x] When we stop :: It protects both parties.

? single: The scoping phase should end with:
- [ ] a signed specification of all features and a fixed date for each :: You do not know enough to write one.
- [ ] a finished data model :: That comes later, slice by slice.
- [x] a named decision, a named owner and one real extract of data :: Problem, person and access proven.
- [ ] a price for the full roll-out :: That depends on validation.

? type: A pilot should end in one of three words: expand, change or … ?
= stop
> Expand, change or stop. Anything else means that nobody has decided.

? single: A colleague wants to cancel the weekly written note "because we talk every day anyway". The best reason to keep it is:
- [ ] The contract requires it :: Perhaps, but it is a poor reason.
- [ ] It proves that we are working :: Results do that.
- [x] It is read by people you never meet, and it leaves a record of what was known when :: Decisions about your project are often made in rooms you are not in.
- [ ] It replaces meetings with users, who can read there what has been decided for them :: Nothing replaces those.

@cards
Four phases of an engagement | Scoping, validation, delivery, exit
Question answered by validation | Does it work on their cases, in the eyes of their users?
Order of work under uncertainty | By risk: test first whatever would make the rest worthless
Three qualities of a kill criterion | Observable, dated, with a consequence
Usual upper limit for a pilot | About 90 days, ending in expand, change or stop
Three protective lines of a brief | Not in scope; we stop if; afterwards owned by
