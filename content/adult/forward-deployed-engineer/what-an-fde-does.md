---
title: What a forward deployed engineer does
kind: lesson
summary: The role in one sentence, where it came from, and how it differs from the jobs it is confused with.
minutes: 25
---
@objectives
- Define the role by its output and not by its location
- Distinguish it from solutions architecture, consulting and product engineering
- Explain why AI companies revived the role
- Judge whether a given task is forward deployed work

## The job in one sentence

A forward deployed engineer (FDE) **writes production software inside a customer's environment, for a problem the customer has not been able to specify, and carries responsibility until the software changes how work is done**.

Each part of that sentence excludes something:

- *Writes production software* excludes advice. An FDE who only produces slides is a consultant with an unusual title.
- *Inside a customer's environment* means their network, their data, their permissions, their users. Not necessarily a desk on their premises.
- *Has not been able to specify* excludes contract programming. If a correct specification existed, a normal team could build from it.
- *Until it changes how work is done* sets the finish line. Not deployment and not sign-off, but use.

## Where it came from

Palantir created the role in the early 2010s. Its customers were intelligence agencies and later banks and manufacturers, whose problems could not be described to outsiders, or at times even to each other. Sending requirements back and forth failed, so engineers were sent instead. Internally the role was called **Delta**. For several years, up to about 2016, the company had more of these engineers than conventional software engineers. As its Foundry platform matured, the balance shifted: work that Deltas had repeated by hand became product.

That arc is worth remembering, because it is the healthy version: *bespoke work, observed pattern, product feature*.

From about 2024 the role returned at AI companies. The reason is structural. A language model is general, and a customer's value is specific. Between them lies a gap full of private data, unwritten rules, evaluation and trust. Neither the vendor's product team nor the customer's IT department can close it alone.

:::key The gap an FDE closes
Traditional software fails when **features** are missing. AI and data platforms usually fail when **context** is missing: which data counts, what a good answer looks like, who acts on it. Context cannot be shipped. Someone has to go and get it.
:::

## Not the same job

| Role | Main output | Writes code that runs in production | Measured by |
|---|---|---|---|
| Product engineer | One capability for many customers | yes | adoption across customers |
| **Forward deployed engineer** | Many capabilities for one customer | **yes, in the customer's environment** | the customer's outcome |
| Solutions architect | Designs, reference implementations, advice | rarely | deals, sound designs |
| Consultant | Analysis, recommendations, projects to a scope | sometimes | delivery to the statement of work |
| Support engineer | Restored service | fixes | time to resolution |

Real teams blur these lines. What matters in an interview or on a project is that you can say **which hat you are wearing now**, because each implies a different definition of done.

:::check
? match: Who is measured by what?
- Product engineer => one capability for many customers
- Forward deployed engineer => many capabilities for one customer
- Solutions architect => designs and reference implementations
- Support engineer => restored service
> The titles blur in real teams. The main output is what tells them apart.

? single: Someone gives excellent advice on site but never ships code there. Is that forward deployed work?
- [x] No, it leaves out production software
- [ ] Yes, being on site is what counts
- [ ] Yes, provided that the customer is satisfied with the advice
> Presence and advice are not enough. The job is software that runs in the customer's environment.
:::

## A day, honestly

You are deployed at **Meridian Ports**, a fictional operator with container terminals in Karachi and Felixstowe. It will accompany this whole course. A Tuesday might look like this:

- 07:30: stand in the control room during the shift change, because that is when the real problems are discussed.
- 09:00: find out why last night's extract has 4,112 rows fewer than usual.
- 11:00: tell the head of operations that the feature they announced to their board will not be ready.
- 13:00: write code for three uninterrupted hours.
- 16:30: show the result to the two planners who will use it, and watch one of them ignore it.
- 17:30: write down why.

:::pitfall The hero trap
FDEs are often praised for saving the day single-handedly. A customer that depends on you personally is a failure that has not yet become visible. If only you can restart the pipeline, you have not delivered software, you have become part of it.
:::

:::check
? single: Which habit describes the hero trap best?
- [ ] You ask the customer's staff to do too much of the work
- [ ] You refuse to help outside working hours
- [x] You fix everything yourself, and nobody else can
> Rescue work feels useful, but it makes the customer dependent on one person.
:::

## Skills, in order of rarity

1. **Judgement about problems.** Seeing which of ten complaints is worth solving.
2. **Composure in ambiguity.** Making progress while the facts are still changing.
3. **Breadth.** SQL in the morning, a network problem at noon, a user interface in the afternoon.
4. **Plain communication.** Telling a dock supervisor and a finance director the same truth in different words.
5. **Depth in one area.** Enough to be trusted by the customer's own engineers.

Most candidates prepare the last one. Interviews at strong companies mostly test the first two, by giving a vague problem and watching which questions you ask.

## Work it out

:::reveal Meridian asks: "Please build a dashboard with these twelve charts. The specification is attached." Is this forward deployed work?
Not as it stands. It is contract programming to a specification. The forward deployed response is one question: *what will somebody do differently on Monday when they look at it?* If there is a good answer, you have found the real problem, and it rarely needs twelve charts. If there is none, you have saved both sides a month.
:::

:::reveal A solutions architect and an FDE are both asked to help Meridian use a vendor's platform. What should each have produced after four weeks?
The architect: a validated design, a reference implementation and a list of risks the customer's team can work from. The FDE: something small that a named group of people at Meridian has used on real data, and knowledge of what is wrong with it. Both are valuable. Confusion arises when a customer pays for one and expects the other.
:::

@quiz
? single: What best marks the finish line of forward deployed work?
- [ ] The software has been deployed to production :: Necessary, but unused software in production has changed nothing.
- [ ] The customer has signed the acceptance document without reservations :: That is the finish line of a contract.
- [x] The way people work has changed because they rely on it :: Use and outcome are the definition of done.
- [ ] The engineer has left the site :: Presence is a means. Leaving too early or too late are both failures.

? single: Why did AI companies in particular revive the role?
- [ ] Models are too slow to run remotely :: Speed is not the reason.
- [x] A general model needs private context, evaluation and trust to create specific value :: These are found only at the customer's side.
- [ ] Customers have no engineers of their own, so somebody has to write the code for them :: Many have excellent ones. They lack knowledge of the new technology and the time to explore it.
- [ ] Sales teams needed technical presenters :: That is the work of solutions engineers.

? match: Match each role to its main output
- Product engineer => one capability for many customers
- Forward deployed engineer => many capabilities for one customer
- Solutions architect => designs and reference implementations
- Support engineer => restored service
> The first two mirror each other. That is why the best FDE organisations let people move between them.

? single: A customer sends a complete, correct and stable specification. Who should build it?
- [ ] An FDE, because it is for a customer :: The customer alone does not make it forward deployed work.
- [x] A normal delivery or contract team :: The scarce skill of the FDE is finding out what to build. Here that is done.
- [ ] Nobody, since specifications are always wrong :: The question assumes it is correct.
- [ ] A solutions architect :: They would hand it to a delivery team as well.

? multi: Which of these are warning signs of the "hero trap"?
- [x] Only you can restart the nightly pipeline :: Knowledge that lives in one person is a single point of failure.
- [x] Users message you privately and not through the support channel :: Friendly, but it hides demand and prevents handover.
- [ ] The customer's engineers review your pull requests :: That is the opposite: knowledge is spreading.
- [x] Your holiday has to be planned around their month-end :: The system depends on a person.
- [ ] You know the shift supervisors by name :: That is simply good practice.

? single: What does the history of the role at Palantir illustrate?
- [ ] That FDEs are cheaper than product engineers :: They are usually more expensive per customer.
- [x] That repeated bespoke work should be observed and turned into product :: As the platform matured, the balance shifted away from custom work.
- [ ] That products are unnecessary if engineers are good :: The reverse: the product took over what engineers had repeated.
- [ ] That government customers can never use standard software and always need code of their own :: They later did.

? type: Internally Palantir called the role by a letter of the Greek alphabet. Which one?
= Delta
> Delta. In mathematics it also stands for a change, which suits the job rather well.

? single: In an interview you are told: "A hospital says its beds are always full. Help them." What is the strongest first move?
- [ ] Propose a machine learning model that predicts discharges :: A solution before the problem is understood.
- [ ] Ask for the database schema :: Useful later. You do not yet know which data matters.
- [x] Ask who decides about a bed, what they look at, and what happens when they are wrong :: It finds the decision, the user and the cost of error.
- [ ] Say that the question is too vague :: Vagueness is the working condition of the role.

@cards
FDE in one sentence | Writes production software inside the customer's environment, for a problem not yet specified, and stays responsible until work changes
Finish line of an FDE engagement | Work is done differently because people rely on the software
FDE vs product engineer | Many capabilities for one customer vs one capability for many customers
FDE vs solutions architect | The FDE ships production code; the architect mainly advises and designs
The healthy arc of bespoke work | Bespoke solution, observed pattern, product feature
The hero trap | A customer who depends on you personally instead of on software and a team
