---
title: Modelling the business: an ontology
kind: lesson
summary: Tables describe systems. An ontology describes the customer's world: things, links, and the actions people take.
minutes: 35
---
@objectives
- Distinguish a data model from an ontology
- Derive objects, links and actions from decisions
- Resolve conflicts of meaning between departments
- Keep a model small, versioned and alive

## Why a third layer?

You have the raw data and a clean copy. Users do not think in either. Rosa does not think of `mtr_rdg_15m`, and Bilal does not think of `YRD_MV_HDR`. They think of *pipes*, *containers* and *lorries*, and of what they can **do** with them.

An **ontology**, as the term is used in this trade, is a model of the customer's world made up of:

- **objects**: Container, Visit, Lorry Booking, Stack, Haulier
- **properties**: the arrival time of a Visit
- **links**: a Booking *collects* a Container
- **actions**: *move container*, *reject suggestion*, with rules about who may do it and what happens next

The last point is the decisive one. A classical data model describes what **is**. An ontology also describes what people can **change**, and so can carry software and not only reports.

## Derive it from decisions

Do not begin with the tables. Take your decision map and underline the nouns and the verbs:

> "The **planner** *re-stacks* **containers** whose **lorry booking** is early tomorrow, unless the **crane** is down."

Nouns become objects, verbs become actions, conditions become properties and links. If a table contributes nothing to a sentence like this, leave it out. You can add it later.

```yaml
objects:
  Container:   { key: container_no, props: [size, type, hazard_class] }
  Visit:       { key: visit_id,     props: [arrived_at, departed_at, stack, tier] }
  Booking:     { key: booking_id,   props: [slot_start, slot_end, status] }
  Haulier:     { key: haulier_id,   props: [name, usual_earliness_min] }
links:
  Visit    -> Container : many-to-one      # a container returns many times
  Booking  -> Visit     : one-to-one
  Booking  -> Haulier   : many-to-one
actions:
  proposeMove:  { on: Visit, by: system }
  acceptMove:   { on: Visit, by: planner, writes: TOPS work order }
  rejectMove:   { on: Visit, by: planner, requires: reason }
```

`Container` and `Visit` are two objects. A container exists for fifteen years, a visit for five days. Squeezing both into one is the most frequent modelling error in this field, and it returns in every industry: *product* and *batch*, *patient* and *admission*, *vehicle* and *journey*. The test: **can one of them happen several times for the other?**

`usual_earliness_min` is Bilal's notebook, now a property of the haulier. The pocket has become part of the company.

:::check
? match: "The planner re-stacks containers whose booking is early." What becomes what?
- Container => object
- Re-stack => action
- Early => property
- Booking belongs to container => link
> Nouns, verbs and conditions of a decision give you the model.
:::

## When departments disagree

Ask three departments how many containers left yesterday:

- Gate: 1,204 (barrier opened)
- Yard: 1,197 (crane set it on the lorry)
- Finance: 1,151 (invoice triggered)

None is wrong. There are three **events**, and everyone calls theirs "departure". The lazy solution is to declare one of them the truth. The good one names all three:

`lifted_at`, `gated_out_at`, `billed_at`

And then a new, valuable question appears: why does it take two days from the second to the third in 46 cases? Many insights in this trade consist of nothing but the difference between two dates that had previously had the same name.

:::key One name, one meaning, one owner
Every property in the ontology has a definition in one sentence, a source and a person who can answer for it. If a term needs two sentences joined by "or", there are two properties.
:::

:::pitfall The model of everything
It is tempting to model the whole company before you build anything. Six months later there is a beautiful diagram with 300 objects and no user. A first slice needs **four to eight** objects. Grow by one decision at a time, and only model what an action or a view uses.
:::

## History

Decide for each property whether you need the current value or the **course over time**. "Where is the container?" is a state. "How often was it moved?" needs events. If in doubt, store events, since the state can be calculated from events but never the reverse.

A frequent consequence: evaluation must only use what was known **at the time**. If you test your yard suggestions with today's version of the bookings, you include changes made after the decision. The result looks brilliant and fails in practice. This is called leakage.

:::check
? single: Gate, yard and finance count different numbers of departures. What do you do?
- [ ] Pick the highest figure
- [ ] Ask management which of the three departments is right
- [x] Give each event its own name
> All three are right about different events. One name, one meaning, one owner.

? single: You test a suggestion against last March. Which data may it use?
- [x] Only what was known at that moment
- [ ] The most complete data that you have today
- [ ] The average of the year
> Otherwise the test looks into the future and flatters the result.
:::

## The model changes

The customer's world changes, and so does your understanding. Treat the ontology like an interface: version it, add rather than rename, announce removals, and keep the definitions beside the code where a pull request can be reviewed by someone from the business.

## Work it out

:::reveal Model the core of a hospital discharge: a patient can go home when medication, transport and a letter are ready. Name objects, one trap, and two actions.
Objects: Patient, **Admission** (a patient returns: that is the trap), Bed, Task (medication, transport, letter), Ward. Links: Admission → Patient, Admission → Bed, Task → Admission. Actions: *markTaskReady* by pharmacy, transport or doctor, and *confirmDischarge* by the nurse in charge, permitted only when all tasks are ready.
:::

:::reveal A colleague wants to add a `customer_type` property with the values "A, B, C or other, or empty if new". What do you ask?
Who uses it, for which decision? Which definition does A have? Is "empty" the same as "new" or the same as "unknown"? Perhaps there are two properties (age of the relationship and revenue class) in one field.
:::

@quiz
? single: What does an ontology have that a classical data model lacks?
- [ ] Tables :: Those belong to storage.
- [x] Actions, with rules about who may do what :: So it can carry software and not only reports.
- [ ] Primary keys and foreign keys for every table :: Both have them.
- [ ] Data types :: Both have them.

? match: Match each "thing" to its "occurrence"
- Container => Visit
- Patient => Admission
- Vehicle => Journey
- Product => Batch
> Test: can one happen several times for the other? Then they are two objects.

? single: Gate, yard and finance report different numbers of "departures". What is the best solution?
- [ ] Use the largest figure :: Arbitrary.
- [ ] Ask the CEO to decide :: They would choose one truth out of three.
- [x] Model three named events and define each :: The difference between them is often itself an insight.
- [ ] Use the average :: A number that corresponds to nothing.

? single: How should the first version of an ontology be bounded?
- [ ] All tables of all source systems, for completeness :: A model of everything without a user.
- [x] Four to eight objects derived from one decision :: Grow by one decision at a time.
- [ ] One object per source table :: You would only rename the tables.
- [ ] As many as fit on a poster :: Not a criterion.

? single: Why store events when in doubt, and not only the current state?
- [ ] Events use less storage :: They use more.
- [x] State can be calculated from events, but not the reverse :: The past cannot be recovered from the present.
- [ ] Databases prefer events :: No.
- [ ] Users ask only about the past, never about the current state :: They ask about both.

? single: Your backtest with today's booking data gives superb results. In practice the tool disappoints. The likely cause:
- [ ] Planners are sabotaging it :: Look for the simpler explanation first.
- [x] Leakage: the test used information that was not known at the time of the decision :: Bookings were changed afterwards.
- [ ] The computer is too slow :: Speed does not alter quality.
- [ ] Overfitting: there were too many objects and properties in the ontology for so few past ships :: Unrelated.

? multi: What does each property in the ontology need?
- [x] A definition in one sentence :: If you need "or", there are two properties.
- [x] A source :: Where does the value come from?
- [x] A person who can answer for it :: Meaning needs an owner.
- [ ] A chart :: No.

? type: In the sentence "The planner re-stacks containers", which word becomes an action?
= re-stacks | restacks | re-stack | restack
> Verbs become actions, nouns become objects.

@cards
Four parts of an ontology | Objects, properties, links, actions
Thing vs occurrence | If one can happen several times for the other, they are two objects
Derive a model from | The sentence of the decision: nouns to objects, verbs to actions
Conflicting numbers between departments | Often different events with the same name; name them all
Leakage | Testing with information that was not known at the time of the decision
Size of a first ontology | Four to eight objects, one decision
