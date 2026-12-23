---
title: Final case: the hospital that is full at eleven
kind: capstone
summary: A complete engagement in twenty-one decisions, from the first telephone call to the visit six weeks after handover.
minutes: 60
---
@objectives
- Run a complete engagement on paper
- Defend decisions with evidence and not with preference
- Recognise which skill a situation calls for

## The customer

**St Aldhelm's**, a fictional hospital in England with 780 beds. The Chief Operating Officer, Dr Priya Nair, phones you: "We are full every day at eleven. Patients wait on trolleys in the emergency department, while upstairs people who could go home are still in bed at four in the afternoon. We have a budget for a command centre with large screens. Can you help?"

## What you find in the first week

- A patient can go home when the **doctor's decision**, the **medication** from the pharmacy, the **discharge letter** and **transport** are ready.
- The median time between the doctor's decision and leaving the ward is 5 h 40 min.
- Each ward keeps a whiteboard. Magnets show what is missing for each patient. It is photographed for the night shift and wiped in the morning.
- Pharmacy has its own system (2009). Transport is ordered by telephone with a private firm. The electronic patient record (EPR) contains the decision, as free text.
- **Sister Joan Mbeki**, ward manager on Ward 7, phones the pharmacy at 9:30 every day to say which three patients to do first. Ward 7 discharges people two hours earlier than the average.
- The pharmacy works through requests in order of arrival. 40 % of the prescriptions arrive between 11 and 12, after the ward rounds.
- The information security manager, Mr Osei, learned about your visit from the canteen.

## Your brief, after correction by Dr Nair

```markdown
Decision:    which discharge prescriptions does the pharmacy prepare first, 8:30 to 13:00
Deciders:    ward managers (propose), duty pharmacist (decides)
Target:      median decision-to-departure under 4 h on 4 trial wards in 10 weeks
Out:         command centre, transport contract, emergency department
We stop if:  no feed of prescriptions by day 15; or under half of the wards' lists sent by 9:30 in week 5
Owner after: Digital Services, name by week 4
```

:::pitfall Do not skip the hospital
Clinical settings have rules that do not appear in general software guides: clinical safety, consent, professional responsibility. In this case your software never decides whether a patient goes home. It helps decide **in which order** medication is prepared. If you ever lose sight of that line, stop and ask the clinical safety officer.
:::

:::reveal Before the questions: why not build the command centre with screens?
Because it answers no decision. Everyone already knows that the hospital is full at eleven. What is missing is not visibility but the order of work in one place, the pharmacy, in the morning. Joan's telephone call is the prototype of the solution. It works, on one ward, by hand.
:::

@quiz
? single: What is Joan's daily telephone call?
- [ ] An unauthorised favour that should be reported and stopped at once :: Then the best ward would lose its advantage.
- [x] A workaround that has already tested the solution :: Ward 7 is two hours faster.
- [ ] A sign that the pharmacy works badly :: It has no information about urgency.
- [ ] An irrelevant detail :: It is the key to the whole case.

? single: What does the pharmacy lack?
- [ ] More staff :: Perhaps, but this has not been shown.
- [ ] A new pharmacy system that shows every prescription in the hospital :: The present one processes what it receives.
- [x] Knowledge of which prescription would free a bed this morning :: It works through by arrival, since nothing else is known.
- [ ] Motivation :: Nothing suggests this.

? type: Value: a bed freed 100 minutes earlier for 45 patients a day. How many bed-hours does that yield per day?
= 75 | 75 hours | 75 bed-hours
> 45 × 100 minutes = 4,500 minutes = 75 hours. Note that these only count when they fall before the crush at eleven.

? single: Dr Nair wants to tell the board that 75 bed-hours equal "three additional beds". What do you add?
- [ ] Nothing, the arithmetic is right :: 75 / 24 is about 3, but arithmetic is not the point.
- [x] That hours only help when they are free at the right time, so the trial also measures beds free at 11 :: Bundled, scarce, timed: here timing decides.
- [ ] That beds cannot be calculated :: They can, with care.
- [ ] That it must be at least ten :: No basis.

? single: Whom do you visit first after learning how the news reached them?
- [ ] The supplier of the screens, who knows how such lists have been installed in other hospitals :: No.
- [x] Mr Osei, information security, with a data flow diagram and a request for advice :: Gatekeepers belong in the first week, and you have some ground to recover.
- [ ] The press office :: No.
- [ ] The transport firm :: Out of scope.

? order: Order your first slices
= Joan's list on paper to the pharmacy from two more wards | a shared list on a simple page, entered by hand | prescriptions fed automatically and matched to the list | priority proposed from the ward's data
> Each step answers a question before the next one costs money.

? single: The EPR contains the decision as free text: "MFFD, home w/ son pm, TTO pls". Where does a language model fit?
- [ ] It decides whether the patient can leave :: Never: that is a clinical decision.
- [x] It extracts "medically fit", "afternoon" and "medication requested" and shows the original text beside them :: Understanding language, with the source visible.
- [ ] It orders the medication :: That is an action with responsibility, for a professional.
- [ ] Nowhere, as abbreviations and typing errors in clinical notes make it impossible for a model to extract anything :: They can be tested on labelled examples.

? single: Two ward managers disagree on whether "home w/ son pm" means *this afternoon* or *once the son is available*. What follows for the evaluation set?
- [ ] Drop the example :: It is one of the most instructive.
- [x] Agree a rule, or permit "unclear, ask the ward" as a correct answer :: "Correct" must be agreed before it is measured.
- [ ] Ask three models and take the answer of the majority as correct :: Models cannot settle an unclear custom.
- [ ] Let the pharmacist guess :: No.

? match: Match each object to why it is needed in the model
- Admission => a patient can come several times
- Prescription => the thing the pharmacy works on
- Readiness task => decision, medication, letter and transport have separate states
- Ward list entry => who asked for which priority and when
> Four objects for one decision. Beds, staff and rooms can wait.

? single: EPR and pharmacy use different patient numbers for 3 % of patients. What do you do?
- [ ] Match by name :: Two patients called Mohammed Khan on the same day are certain to occur.
- [x] Match by NHS number and date of birth, show the rest to a person, and never merge automatically by name :: The error "wrong medication" is not acceptable.
- [ ] Ignore the 3 % :: They would fall out of the process unnoticed.
- [ ] Create new numbers :: A third system of numbers makes it worse.

? single: The pharmacy system offers a nightly export, but you need prescriptions during the morning. The smallest change is:
- [ ] Replace the pharmacy system :: Years.
- [ ] Read its database directly without asking :: No.
- [x] Ask for the same export every 15 minutes between 8 and 13 :: A change in the schedule and not a new interface.
- [ ] Let the wards type every prescription a second time into our page :: Double entry fails within a week.

? multi: Which checks must run before the list is shown at 9:30?
- [x] How old is the newest prescription? :: Freshness.
- [x] Are there about as many as on the same weekday? :: Plausibility.
- [x] Does each entry belong to a patient who is still in the hospital? :: Otherwise the list names people who left yesterday.
- [ ] Is the font large enough? :: Useful, but not a check of data.

? single: On day 13 there is still no feed. Your criterion says day 15. What do you do today?
- [ ] Wait until day 15 and then report :: The sponsor would lose two days in which she could help.
- [x] Write to Dr Nair: the date is at risk, why, and which one telephone call from her would help :: Early, with an option.
- [ ] Quietly change the criterion to day 25 :: Then it is no criterion.
- [ ] Say nothing to Dr Nair for now, and begin with the command centre until the access finally arrives :: Out of scope and without a decision.

? single: In week 5, two trial wards are enthusiastic. Ward 12 has sent no list for four days. The best next step is:
- [ ] Remove Ward 12 from the figures as an outlier :: You would hide the most instructive case.
- [ ] Ask Dr Nair to instruct them :: Pressure produces empty lists.
- [x] Be there tomorrow at 9:00 and watch the morning :: Perhaps the ward round begins at 9:15 and nobody can send anything at 9:30.
- [ ] Send a reminder by email :: It will join the other 60.

? single: How do you measure the effect most convincingly?
- [ ] Compare this month with the previous one for the whole hospital, and attribute the difference to the list :: Flu, holidays and staffing vary.
- [x] Introduce wards in a staggered order and compare them with those still waiting, in the same weeks :: The order can even be drawn by lot.
- [ ] Ask the wards whether it has improved :: Useful in addition, not as proof.
- [ ] Count how often the page is opened :: Use, not effect.

? single: The result: median time on the trial wards falls from 5 h 40 to 4 h 05. The target was under 4 h. What do you write in the report?
- [ ] "Target achieved (rounded)" :: One dishonest line devalues all others.
- [ ] "Target missed" and nothing else :: True, but useless.
- [x] "4 h 05, five minutes above the target, down 95 minutes. The remaining delay is mostly transport, which was out of scope." :: Exact, honest, and points to the next step.
- [ ] The mean instead of the median, as it looks better :: Changing the measure afterwards is cheating.

? single: The duty pharmacist wants to follow the list automatically without looking at it. Is that desirable?
- [ ] Yes, it saves time :: And responsibility disappears.
- [x] Not yet: the pharmacist also sees interactions and shortages that the list does not know :: Loosen control with evidence and with the consent of clinical safety.
- [ ] Yes, provided the model is large enough and its suggestions were right in 95 % of the past cases :: Size does not confer responsibility.
- [ ] Only at weekends :: No.

? order: Order the last eight weeks
= Digital Services watch you work | you work together | Digital Services work, you watch | Digital Services are on call, you answer when asked
> A slope, not a cliff.

? single: Six weeks later, you visit. The whiteboards are back, with the magnets, beside your screen. What do you think?
- [ ] The project has failed :: The figures decide that, and they are still good.
- [ ] They should be banned :: Then the information would move into someone's pocket.
- [x] The board does something our page does not: perhaps everyone sees it while walking past :: A workaround is a tested requirement. Ask Joan.
- [ ] Nurses do not like technology, and the board should be removed so that they have to use the page :: A prejudice, not an observation.

? single: Three hospitals later: which part goes into the product?
- [ ] The rule that the list is due at 9:30 :: Differs from hospital to hospital.
- [ ] The name "Ward 7 list" :: No.
- [x] A priority queue between two departments, with a reason, a state and a freshness check :: The primitive, one level below "discharge".
- [ ] The complete discharge application :: Too specific for the next industry.

? multi: Which statements summarise the work of a forward deployed engineer?
- [x] Find the decision before the solution :: That is where each engagement begins.
- [x] Learn early, in small steps, with real data and real users :: Order by risk.
- [x] Leave behind something others can run :: Otherwise you are part of the system.
- [ ] Always do what the customer asks for :: Then there would now be a command centre.
- [ ] The best technology wins :: The best-understood problem wins.
