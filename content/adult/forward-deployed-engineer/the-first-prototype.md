---
title: The first prototype
kind: lesson
summary: Days, not months: what to fake, what never to fake, and how to watch somebody use it.
minutes: 30
---
@objectives
- Choose the question a prototype must answer
- Decide deliberately what is real and what is simulated
- Run a user test that yields evidence
- Avoid the prototype that quietly becomes production

## A prototype is a question

A prototype is not a small product. It is the **cheapest object that can answer a question**. Write the question at the top of the file:

```
Question:  Will planners accept suggested moves if they see the reason?
Not asked: Is it fast? Is it beautiful? Does it scale?
Answer by: Friday, with 3 planners and 40 suggestions
```

If you cannot name the question, you are not building a prototype but the first version of something, without having decided to.

## Four levels of fidelity

| Level | Example at Meridian | Answers |
|---|---|---|
| Paper | a printed list of 20 moves | Would you do this? |
| **Wizard of Oz** | a screen, with you calculating by hand behind it | Would people use it in their routine? |
| Script plus spreadsheet | yesterday's real data, results in a sheet | Does the logic hold for real cases? |
| Thin slice | real data, real screen, one block | Does it work every day? |

Always begin on the lowest level that can answer the question. The list on paper took two hours and taught the team that planners reject any move whose reason they do not understand. In a finished application, that discovery would have cost six weeks.

:::check
? single: You want to know whether planners trust a list of moves at all. What do you build?
- [ ] A clickable design
- [x] A printed list of 20 moves
- [ ] A thin slice with real data, a real screen and one block
> Begin on the lowest level that can answer the question.
:::

## What may be faked, and what may not

**Fake without hesitation:** login, layout, speed, automation, error handling, all blocks except one.

**Never fake:**

- **The data.** Invented examples are too clean. Everything works on `Container A`. Only real data has a lorry with two bookings and a container with a negative weight.
- **The user.** Your colleague who "plays the planner" plays someone who wants you to succeed.
- **The result.** If you corrected the output by hand, say so.

While access is being arranged, synthetic data is a legitimate bridge for building the interface and pipeline. Mark it visibly, `SYNTHETIC` in every screenshot, and do not draw conclusions about quality from it.

## Watching someone use it

You have a planner, thirty minutes and a prototype. The usual mistakes: explaining, helping, asking "do you like it?".

Instead:

1. **Give a task, not a tour.** "It is 16:00. Plan Block C for tomorrow."
2. **Stay silent.** Count to ten before you help. Hesitation is the data.
3. **Ask them to think aloud.** "What are you looking for now?"
4. **Note three things**: where they stopped, what they did instead, and the words they used.
5. **Close with two questions**: "What would have to be different for you to use this tomorrow?" and "What would you miss if I took it away?"

:::key Behaviour over praise
"Very nice!" is politeness. "Can I keep the list?" is demand. Record what people **do** and whether they **come back** without being asked.
:::

:::check
? multi: What may you never fake in a prototype?
- [ ] The speed
- [x] The data
- [x] The user
- [ ] The login
- [x] The result
> Login, layout and speed may be pretended. Data, user and result carry the answer.

? single: The planner hesitates at a button. What do you do?
- [x] Stay silent and note it
- [ ] Explain briefly what the button is meant for
- [ ] Ask whether they like the design
> Hesitation is the finding. Behaviour counts for more than praise.
:::

## Building fast without building badly

- Use what is boring and what you know best.
- One file is fine. One script is fine. A spreadsheet as an interface is fine.
- Put real care into the two or three functions that contain the **logic of the domain**. They survive. The rest is packaging.
- Commit each day, with a one-line note of what you learned.

:::pitfall The prototype that goes into production
The demonstration goes well, and the director says: "Wonderful. Can all six planners use it from Monday?" That is the most dangerous moment of the project. The prototype has no monitoring, no permissions and runs under your account. Prepare your answer before the demonstration: "It is yours to try next week with two planners, with me beside them. For all six it needs three more weeks, and I can tell you exactly what for." Build a visible border into it: a banner, one named user, an expiry date.
:::

## Work it out

:::reveal Your prototype with 40 suggestions: 26 accepted, 14 rejected. Your colleague says "65 %, good enough". What do you want to know first?
The 14 reasons. If 11 share one reason ("the crane cannot reach that row in the wind"), you are one rule away from more than 90 %. If there are 14 different reasons, you do not yet understand the problem. And you should ask what planners would have planned themselves: 65 % acceptance is of no use if the 26 were obvious.
:::

:::reveal Two planners are enthusiastic, and the third, the most experienced, does not even look at the screen. Whom do you spend tomorrow with?
The third. The enthusiasts confirm what you already know. The experienced planner has either a better method, a fear, or knowledge of cases in which your approach fails. All three are more valuable than praise, and the other planners look to them for guidance.
:::

@quiz
? single: What is a prototype?
- [ ] An early version of the product :: That leads to building before questions are settled.
- [x] The cheapest object that can answer a specific question :: No question, no prototype.
- [ ] A presentation for the management with screens that look real :: That may be a side effect.
- [ ] A test of the server :: No.

? order: Order from lowest to highest fidelity
= printed list | Wizard of Oz screen | script with real data | thin slice in daily use
> Begin at the lowest level that can answer your question.

? multi: What should never be faked when you judge the quality of a solution?
- [x] The data :: Invented data is too clean.
- [x] The user :: Colleagues want you to succeed.
- [x] The result :: If you corrected it by hand, say so.
- [ ] The login :: Fake it with a clear conscience.
- [ ] The page layout :: Unimportant at this stage.

? single: During the test a planner hesitates for eight seconds. What do you do?
- [ ] Explain the button :: You destroy the evidence.
- [x] Keep quiet and note the place :: Hesitation is the data you came for.
- [ ] Restart the application :: No.
- [ ] Ask whether they like the design :: Invites politeness.

? single: Which remark is the strongest evidence of demand?
- [ ] "Very nice work!" :: Politeness.
- [ ] "This is excellent, my manager will love it." :: About somebody else.
- [x] "Can I keep the list for tomorrow?" :: Behaviour: they want to use it.
- [ ] "It should be blue." :: Taste.

? single: The director wants all six planners on the prototype from Monday. The best answer is:
- [ ] "Of course." :: You take on an operation that is not secured.
- [ ] "No, it is only a prototype. We would have to build it again properly first, and nobody can say today how long that would take." :: Correct, but dampens the energy and offers nothing.
- [x] "Two planners next week with me beside them, all six in three weeks, and here is what is needed until then." :: Keeps the momentum and names the border.
- [ ] "I'll ask the IT department." :: You leave the answer to others.

? single: 11 of 14 rejections have the same reason. What does this tell you?
- [ ] The approach has failed :: On the contrary.
- [x] One missing rule explains most of the errors :: You are one rule away from a large improvement.
- [ ] The planners have agreed with each other to reject :: Possible, but not the first assumption.
- [ ] The sample is too large :: No.

? type: What must be visibly marked on every screenshot made with invented data? (one word)
= synthetic | synthetic data
> SYNTHETIC. Otherwise the figure will appear in a board presentation as a result.

@cards
What a prototype is | The cheapest object that answers a specific question
Four levels of fidelity | Paper, Wizard of Oz, script on real data, thin slice
Never fake these three | The data, the user, the result
How to run a user test | Give a task, stay silent, let them think aloud, note stops and workarounds
Praise vs demand | "Very nice" is politeness; "can I keep it?" is demand
Answer to "everyone from Monday?" | A smaller yes now, a date for the rest, and what is needed until then
