---
title: Discovery on site
kind: lesson
summary: Watch the work, not the workshop. Techniques for learning in three days what documents will never tell you.
minutes: 30
---
@objectives
- Plan and run a discovery of three days
- Interview for facts and not opinions
- Find workarounds and treat them as evidence
- Turn notes into a map of the decision

## The official process and the real one

Every organisation has two descriptions of its work: the process diagram, and what people do. The diagram was drawn by somebody who no longer works there. You need the second one, and nobody will hide it from you: they simply will not think to mention it. They do not see their own workarounds any more.

Hence the first rule: **observe before you ask**. An hour next to a planner is worth a day of workshops.

## Three days at Meridian

**Day 1: follow one thing.** Choose a single container and trace it from ship to lorry. Everyone who touches it, every system it is typed into, every piece of paper. You get a cross-section of the company in one day, and people enjoy explaining their part.

**Day 2: follow one person.** Sit beside a planner for a full shift, including the dull parts. Write down the time whenever they switch windows, phone someone, or sigh.

**Day 3: follow one failure.** Take last month's worst day and reconstruct it with everybody involved. Failures reveal which rules matter and which are decoration.

:::anchor One thing, one person, one failure
If you have only a single day, take a morning for the thing, an afternoon for the person, and ask about the failure over tea.
:::

:::check
? match: What do you follow on each day?
- Day 1 => one container, from ship to lorry
- Day 2 => one planner, for a full shift
- Day 3 => one failure, reconstructed
> One thing, one person, one failure.
:::

## Questions that produce facts

| Instead of | Ask |
|---|---|
| "How do you plan the yard?" | "Show me what you did with the last one." |
| "Would this be useful?" | "What did you do yesterday when this happened?" |
| "How often does that occur?" | "When was the last time? And before that?" |
| "What do you need?" | "What do you check first when you start your shift?" |
| "Is the data reliable?" | "Which number here would you not trust?" |

The pattern: **past and specific** beats **general and hypothetical**. People are poor at predicting their behaviour and rather good at describing Tuesday.

After an answer, wait. Three seconds of silence often bring the sentence that matters: "…well, except on Fridays."

:::check
? single: Which question gives you the most reliable answer?
- [ ] Would a warning be useful to you?
- [x] What did you do yesterday when it happened?
- [ ] How do you normally plan the yard on a busy afternoon?
> Past and specific beats general and hypothetical.

? single: A planner keeps a private notebook of early lorries. What is it to you?
- [ ] A breach of process that you should report to the manager
- [x] A requirement, already tested by its user
- [ ] An old habit that the new system will end
> Workarounds show what the official system does not do. Never embarrass the person who wrote one.
:::

## Workarounds are specifications

When you find a private spreadsheet, a sticky note or a WhatsApp group, you have found a requirement that the official system does not meet, already tested by its users. Photograph it (with permission), and ask three questions: What does it know that the system does not? Who else uses it? What breaks if it is lost?

At Meridian, planner Bilal keeps a notebook of lorry companies that "always come early". The terminal system has a booking time and nothing else. That notebook is a feature with years of training data, and it lives in a coat pocket.

:::pitfall Do not embarrass the workaround
Many of these are against policy. If you mention "Bilal's notebook" to his manager as a problem, no one will ever show you anything again. Report the **need** ("planners use knowledge about hauliers which the system does not hold"), not the person.
:::

## Map the decision

At the end, condense everything to one page:

```
DECISION   Which containers to re-stack this afternoon
TRIGGER    16:00, when tomorrow's bookings close
DECIDER    Shift planner (one per block)
INPUTS     Booking list (system), yard map (system), haulier habits (notebook),
           weather (phone), crane availability (radio)
RULES      Reefers stay near power. No hazardous goods beside food.
           "Never bury a Tuesday vessel" (unwritten)
OUTPUT     A handwritten list, read out over the radio
FEEDBACK   None. Nobody checks next day whether it was right.
COST       A wrong guess costs 2 to 3 extra moves, about 50 pounds
```

Two lines usually hold the opportunity. **Inputs outside the system** show what your software must capture. **Feedback: none** shows why nobody improves. If you do nothing except tell planners the next morning how yesterday's decisions turned out, you have probably already helped.

## Checking what you believe

Before you leave, read your map aloud to the people it describes. Ask: "What have I got wrong?" This is not politeness. You will be wrong in at least two places, and being corrected by them builds more trust than any presentation.

## Work it out

:::reveal A manager offers to gather all planners for a two-hour workshop, "so you save time". What do you lose, and how do you respond?
You lose sight of the real work: in a room in front of their manager people describe the official process, and the loudest voice wins. Reply: "That would be very helpful on day three, to check what I have understood. Before that, could I sit with one planner for a shift? I would like to come to the workshop with better questions."
:::

:::reveal In your notes: "System shows 14 free slots, planner says 9." What do you do?
Do not decide who is right. Go and count, or ask the planner to name the five. Perhaps three slots are damaged and two are reserved by habit for a regular customer. Both facts are absent from the system, and each would have made your optimiser look foolish on its first day.
:::

@quiz
? match: Match each discovery day to its focus
- Day 1 => follow one thing
- Day 2 => follow one person
- Day 3 => follow one failure
> A cross-section, then depth, then the rules that really matter.

? single: Which question will produce the most reliable answer?
- [ ] "Would you use a tool that suggested the best moves to you?" :: Hypothetical: people are polite.
- [ ] "How do you usually plan?" :: General: you will hear the official process.
- [x] "Show me what you did with the last lorry that came early." :: Past and specific.
- [ ] "Is planning difficult?" :: Invites an opinion.

? single: You discover a private spreadsheet that contradicts company policy. What do you report?
- [ ] The person and the file, for the sake of transparency :: You would lose everyone's trust, and the need would go underground.
- [x] The need it reveals, without exposing the person :: "Planners use haulier knowledge that the system lacks."
- [ ] Nothing :: The requirement is too valuable to conceal.
- [ ] That spreadsheets should be banned :: Then the work would stop.

? single: The system shows 14 free slots, the planner says 9. The best next step is:
- [ ] trust the system, since it is the source of record :: Records are often wrong about physical reality.
- [ ] trust the planner, since they have experience :: Probably right, but you need to know why.
- [x] find out what the five are :: The difference is made of unrecorded rules.
- [ ] use the average :: Eleven and a half slots help nobody.

? multi: Which lines of the decision map usually reveal the opportunity?
- [x] Inputs that live outside the system :: Knowledge your software must capture.
- [x] Missing feedback :: Without it no one improves.
- [ ] The name of the software vendor :: Useful for integration only.
- [x] Unwritten rules :: A tool that breaks them loses trust at once.
- [ ] The number of meeting rooms :: No.

? type: After asking a question, what should you do for about three seconds? (one word)
= wait | nothing | silence | pause | listen
> Wait. The most useful half-sentence often follows the pause.

? single: Why read your map aloud to the people it describes?
- [ ] To obtain a formal sign-off :: It is not a contract.
- [x] To be corrected, which improves the map and builds trust :: You will be wrong in some places.
- [ ] To train them in process modelling so that they can maintain it :: Not your purpose.
- [ ] To show how much you have learnt :: The aim is the opposite.

? single: Which finding from day 2 is most valuable?
- [ ] The planner says that the current screen is good, but that it could be faster :: Taste.
- [ ] The planner has worked here for 11 years :: Context.
- [x] At 16:20 every day the planner phones the gate to ask which lorries are late :: A regular input that no system provides.
- [ ] The planner's computer is slow :: Annoying, but rarely the core of the decision.

@cards
Three days of discovery | Follow one thing, one person, one failure
Pattern of a good interview question | Past and specific, not general and hypothetical
What a workaround is | A requirement already tested by its users
How to report a forbidden workaround | Report the need, not the person
Two richest lines on a decision map | Inputs outside the system; missing feedback
Last act of discovery | Read your map aloud and ask what you got wrong
