---
title: Feeding the product
kind: lesson
summary: One solution is a project, the third similar one is a product. How to find the pattern without either copying or over-generalising.
minutes: 30
---
@objectives
- Recognise when bespoke work should become shared
- Extract primitives and not complete applications
- Write field feedback a product team can use
- Explain the economics that decide whether the model works

## The services trap

Imagine a company with 20 customers and 20 separate solutions. Every new customer needs new engineers, every update has to be made 20 times. Income grows, and costs grow with it. It is a consultancy with the valuation of a software company, until someone looks closely.

The opposite mistake is just as real: a product team that builds only what is "scalable" and never visits a customer. It makes elegant general tools which fit no one.

Forward deployed work pays off if **each engagement makes the next one cheaper**. That does not happen by itself.

## The rule of three, with judgement

- **First time:** build it for the customer. Simple, specific, good.
- **Second time:** copy it, change it, and note the differences. Resist abstraction.
- **Third time:** now you know what is constant and what varies. Extract it.

Abstracting after the first case is guessing. You would generalise exactly those things that happened to be special at this customer.

:::check
? single: You meet the same need at a second customer. What do you do?
- [ ] Build a general platform for it
- [ ] Ask the product team to stop until the design is finished
- [x] Copy it, change it, note the difference
> After the third case you know what stays constant. Before that you are guessing.
:::

## Primitives, not applications

At Meridian you built yard planning, at Northfield leak detection, at Sehat form reading. As applications they have nothing in common. Look one level deeper:

| Meridian | Northfield | Sehat | Primitive |
|---|---|---|---|
| suggested move | suggested street | proposed test | **suggestion with reason, accept or reject, reason for rejection** |
| age of bookings | silent meters | no forms for 20 min | **freshness check with fallback** |
| hauliers | pipe sections | patients | **identity matching with a review queue** |
| work order in TOPS | order in Maximo | entry in the lab system | **outbox with key and reconciliation** |

None of the three customers would have asked for the right-hand column. Together they are a product.

Public accounts from this field show the same movement. The expense platform Ramp has described how one customer's request for per diem allowances was turned into a building block that others could use. The useful abstraction usually lies **one level below** what the customer called it.

:::key What to extract
Extract what was **difficult, repeated and invisible to users**. Leave with the customer whatever is **specific to the domain and quickly changing**.
:::

## Feedback that is used

"Customers want better integration" helps no product team. Useful field feedback has five parts:

```text
What we saw  At 3 of 3 customers a load succeeded with 0 rows, and users acted on an empty page.
Frequency    7 times in 5 months. Discovered by users 6 times.
Workaround   40 lines of our own, copied three times, link: ...
Suggestion   Freshness and minimum row count as standard settings per dataset.
Not needed   A general rule engine. Two parameters would have covered all cases.
```

The last line is unusual and valuable. You protect the product team from building too much, and next time they will read your note first.

## Economics in plain figures

Watch three figures over time:

- **Engineer-weeks until first real use**: should fall from customer to customer.
- **Share of shared code** in a new engagement: should rise.
- **Engineer-weeks per customer per quarter after go-live**: should tend towards zero.

If after ten customers the third figure is still two engineers full time, you have not sold software but people. That can be a respectable business. It should then be planned and priced as such, and its costs counted honestly with the cost of delivery and not hidden under "research".

:::reveal Customer 1 needed 30 engineer-weeks to first use, customer 2 needed 26, customer 3 needed 31. What do you ask?
Was customer 3 in a different industry, so the sequence tells us little? If not: what was built again? Compare the code of the three and mark what is the same. Perhaps the common part exists but nobody knew about it, and then what is missing is not a library but someone to look after it. Also ask what the 30 weeks consist of: if 12 are waiting for access, software will not help, but a better first week will.
:::

:::check
? single: What should happen to engineer-weeks until first real use?
- [x] They fall from customer to customer
- [ ] They rise with quality
- [ ] They stay level, because every customer is different
> If they do not, you are selling people and not software.

? single: Suggested move, suggested street: what do you extract for the product?
- [ ] Both applications, with a switch for each customer
- [x] The shared primitive beneath them
- [ ] The better of the two screens
> Customers ask for applications. The product grows out of the pieces that they share.
:::

## When not to take on an engagement

Good questions before you begin:

- Is the problem **critical** enough for the customer to change something?
- Will it be **one of several** similar ones, or a single case?
- Can we reach data and decision-makers?
- Would we do it even if nothing came of it for the product? If the answer is no and nothing will come of it, decline.

:::pitfall The largest customer writes the product plan
One customer with 40 % of the revenue wants a function that nobody else needs. Build it if you must, but **beside** the product, clearly separated, with a price and an end date. If it sits in the core, all others pay for it for ever, in complexity.
:::

## Your own career

The role offers rapid learning and carries the risk of remaining a generalist who has started everything and finished nothing. Three habits help: spend part of each year with the product team; keep a written collection of cases (*situation, decision, result, what I would do differently*); and build a depth, whether data integration, evaluation of AI systems or an industry. The collection is also the best preparation for interviews, because the questions there always aim at the same thing: tell me about a time when it was unclear what should be done.

## Work it out

:::reveal After the second port customer a colleague wants to build a "general optimisation platform for logistics". What do you advise?
Two cases from the same industry support "yard planning for ports" at most, not "logistics". Let the third port come, extract what is constant (suggestion with reason, freshness, write-back) and leave the optimisation rules with each customer. If in doubt, the better question is: which of the two existing customers would use this platform tomorrow, and what would they stop using?
:::

@quiz
? single: When should a solution be generalised?
- [ ] At once, to save time later :: You would generalise accidental features.
- [ ] Never, every customer is unique :: Then every engagement costs the same.
- [x] After about the third similar case, once it is clear what is constant and what varies :: Rule of three, with judgement.
- [ ] When the largest customer demands it :: A single voice shows no pattern.

? single: What do yard planning, leak detection and form reading have in common?
- [ ] Nothing :: As applications, but not one level deeper.
- [x] A suggestion with a reason that a person accepts or rejects, giving a reason :: A primitive.
- [ ] The same database and the same names for tables, since both customers have containers or beds :: By chance at most.
- [ ] The same users :: No.

? order: Put the five parts of useful field feedback in order
= what we saw | how often | our workaround | our suggestion | what is not needed
> The last part protects the product team from building too much.

? multi: Which figures show that the model is working?
- [x] Weeks until first real use fall from customer to customer :: Every engagement makes the next cheaper.
- [x] The share of shared code rises :: Repeated work becomes product.
- [x] Effort per customer after go-live approaches zero :: Software and not people.
- [ ] The number of engineers per customer rises :: The sign of the services trap.

? single: One customer brings 40 % of revenue and wants a special function. The best approach is:
- [ ] Put it into the core so that it is well maintained by the product team :: Everybody then pays in complexity.
- [ ] Refuse on principle :: Risks a good relationship without need.
- [x] Build it beside the product, separated, with a price and an end date :: The costs stay visible.
- [ ] Build it in secret :: No.

? type: What is it called when a software company grows only by adding engineers per customer? "The … trap" (one word)
= services | service | consulting
> The services trap: income and cost grow in step.

? single: What belongs in the shared product rather than with the customer?
- [ ] Rules such as "reefers stay near power" :: Domain knowledge that differs and changes.
- [x] A freshness check with a fallback :: Difficult, repeated and invisible to users.
- [ ] The names of the terminal blocks :: Configuration.
- [ ] The wording of the weekly report :: Specific.

? single: "Customers want better integration" is weak feedback because:
- [ ] it is negative :: Tone is not the problem.
- [x] it names no observation, no frequency and no workaround :: The product team can neither check nor prioritise it.
- [ ] it is too short :: A short note with facts would be fine.
- [ ] product teams do not like integration and prefer to build new features :: Irrelevant.

@cards
Services trap | Income grows only with the number of engineers per customer
Rule of three | Build, copy and compare, then extract
What to extract into the product | What was difficult, repeated and invisible to users
Five parts of field feedback | Observation, frequency, workaround, suggestion, what is not needed
Three figures of healthy FDE economics | Weeks to first use fall; shared code rises; effort after go-live tends to zero
Special wish of a dominant customer | Build it beside the core, with a price and an end date
