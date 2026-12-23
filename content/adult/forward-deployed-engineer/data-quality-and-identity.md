---
title: Data quality and identity
kind: lesson
summary: Is "Al-Noor Transport" the same firm as "ALNOOR TRSP (PVT) LTD"? How to decide, and how to live with being wrong.
minutes: 35
---
@objectives
- Classify data problems by their cause
- Match records across systems with rules, scores and human review
- Measure matching with precision and recall
- Fix quality at the right place

## Bad data is usually good data for something else

At Meridian, 18 % of lorries have a mobile number of `0300 0000000`. That is not carelessness. The gate screen demands a number, the queue is long, and drivers do not want to give theirs. For the gate clerk the record serves its purpose: the barrier opens.

:::key Ask what the record was for
Data is produced by people with a goal. If you know their goal, you can predict which fields are reliable. Fields that **trigger something** for the person entering them (an amount, a weight that is checked at the crane) are good. Fields that serve only somebody else are not.
:::

## Five causes, five cures

| Cause | Example | Cure |
|---|---|---|
| Never captured | no reason for a late departure | capture at the moment of work, with one tap |
| Captured under pressure | `0300 0000000` | make optional, or explain why it matters |
| Changed meaning | status 7 until 2011 | rules with a validity period |
| Lost in transfer | leading zeros, time zones | repair the interface |
| Same thing, two names | hauliers | identity matching |

Clean at the **source** if you can, in the **pipeline** if you must, and never silently in the **report**. A correction in a report must be repeated in each subsequent report, and somebody will forget.

:::check
? single: 18 % of drivers have the number `0300 0000000`. What is the likeliest reason?
- [ ] Fraud by the drivers
- [ ] A fault in the database that overwrote the numbers
- [x] The form insists on a number
> Captured under pressure. Ask what the record was for, and cure it at the source.
:::

## Identity: one firm, five spellings

Meridian has three systems with hauliers: gate, invoicing and customs. No shared number. The names:

```
Al-Noor Transport
ALNOOR TRSP (PVT) LTD
Al Noor Transport Co.
Noor Transport
Al-Noor Traders
```

The first three are one firm. *Noor Transport* perhaps. *Al-Noor Traders* is a different company in the same street. No rule based on names alone gets this right.

### Step 1: Normalise

Lower case, remove punctuation and legal forms, expand known abbreviations. Keep the original alongside.

### Step 2: Block

Comparing each with each is quadratic: 20,000 gate records × 15,000 invoices are 300 million pairs. Compare only within **blocks** that share something, such as a postcode or the first letters of the name. Use two different blockings and unite the results, so that one typing error does not hide a pair for ever.

### Step 3: Score by evidence

```python
def score(a, b):
    if a.tax_no and a.tax_no == b.tax_no:
        return 1.0                              # strong identifier, enough by itself
    s  = 0.45 * name_similarity(a.name, b.name)  # 0..1
    s += 0.25 * (a.phone == b.phone and not is_placeholder(a.phone))
    s += 0.20 * (a.postcode == b.postcode)
    s += 0.10 * shares_vehicle(a, b)             # same number plate seen under both
    if a.tax_no and b.tax_no and a.tax_no != b.tax_no:
        s = min(s, 0.3)                          # evidence AGAINST counts too
    return s
```

Look at two lines. `is_placeholder` prevents all lorries with `0300 0000000` from becoming one firm. The last rule uses **counter-evidence**: two different tax numbers outweigh any similarity of names.

### Step 4: Three zones, not two

Above 0.85 merge automatically, below 0.5 keep apart, and send the rest to a person with both records side by side. The queue must be short enough for somebody to actually work through it. Choose the limits so that it is.

## Which error is worse?

Two measures describe a matcher:

```
precision = correct matches / matches made        (how many of my matches are right?)
recall    = correct matches / true matches        (how many did I find?)
```

If you matched 200 pairs and 190 are right, precision is 0.95. If 250 true pairs exist, recall is 190 / 250 = 0.76.

Which matters more depends on the **use**. For a sales overview, a missed pair is a blemish. For credit limits or sanctions checks, a wrong merger can block an innocent firm, and a missed one can let through a prohibited one. Ask the user which error would get them into trouble, and set the limits accordingly.

:::pitfall Merging is easy, separating is hard
If you overwrite both records with a new one, a wrong merger can never be undone. Never merge destructively. Keep the original records and store the **link**, with score, rule and date. To separate, you delete a link.
:::

:::check
? single: 200 pairs matched, 190 of them right. What is 0.95?
- [x] Precision
- [ ] Recall
- [ ] The share of all true pairs in the data that were found
> Precision looks at what you matched. Recall looks at what you should have matched.

? single: Two hauliers were merged by mistake. Why is that worse than two left apart?
- [x] Separating them later is hard
- [ ] The computer needs far longer to compare the records
- [ ] It takes more storage
> Their histories are mixed. That is why the uncertain middle goes to a person.
:::

## Test sets from day one

Take 200 pairs from the uncertain area and let two people who know the hauliers judge them. If the two disagree about 15 %, you have learned something important: not even experts can reach more than about 85 % here, and no algorithm should be held to 99 %.

## Work it out

:::reveal After the go-live, one "haulier" has 4,300 vehicles, though the largest real firm has 210. What happened?
A chain. A resembles B, B resembles C, and so on, and the links joined hundreds of firms into a single cluster. Usually one weak shared feature is to blame: a placeholder phone number or the address of an office building with many companies. Cure: exclude values that occur too often, demand strong evidence for large clusters, and set an alarm on cluster size.
:::

:::reveal The finance team corrects haulier names by hand in your report each month. What do you change?
Give them a place to correct once: a small table of decisions ("these two are the same", "these are not"), which the matcher treats as the strongest evidence. The knowledge then works for all reports, and you collect test cases for free.
:::

@quiz
? single: Which field is probably the most reliable?
- [ ] The driver's phone number, a mandatory field :: Mandatory fields without benefit attract placeholders.
- [x] The container's weight, which is checked by the crane :: It has consequences for the person entering it.
- [ ] A free-text comment :: Rarely filled in, hard to use.
- [ ] The "reason for delay", which clerks choose from a list of 40 :: People take the first entry.

? type: 200 matches made, 190 of them correct. What is the precision? Give a decimal.
= 0.95 | 95% | .95 | 95 %
> 190 / 200 = 0.95.

? type: 250 true pairs exist, 190 were found. What is the recall? Give a decimal.
= 0.76 | 76% | .76 | 76 %
> 190 / 250 = 0.76.

? single: Why "block" before comparing?
- [ ] To protect personal data, since not everyone may see each record :: A different matter.
- [x] Because comparing every record with every other grows quadratically :: Blocks reduce 300 million pairs to a manageable number.
- [ ] To improve precision :: It saves time and may cost some recall.
- [ ] To sort the results :: No.

? single: What is the safest way to store a match?
- [ ] Overwrite both records with a combined one that holds the best values :: Cannot be undone.
- [ ] Delete the older record :: Loses history.
- [x] Keep both and store a link with score, rule and date :: Separation is then the deletion of a link.
- [ ] Note it in the report :: Then only that report knows.

? single: One cluster contains 4,300 vehicles. The most likely cause is:
- [ ] a very large company :: The largest has 210.
- [x] a weak shared value, such as a placeholder phone number, that chains firms together :: Frequent values are not evidence.
- [ ] a missing index :: Affects speed only.
- [ ] too high a threshold :: Too high would give clusters that are too small.

? multi: Which are good places to correct data?
- [x] At the source, by changing how it is captured :: The best cure.
- [x] In the pipeline, with a visible, versioned rule :: The second best.
- [ ] In each report by hand :: Repeated for ever and sometimes forgotten.
- [x] In a decision table that the matcher uses :: One correction, effective everywhere.

? single: Two experts disagree on 15 % of the uncertain pairs. What follows?
- [ ] One of the two is incompetent :: More probably the cases are truly ambiguous.
- [ ] The test set is worthless :: It is very informative.
- [x] There is a natural limit to accuracy, and expectations should be set accordingly :: No system can be better than the definition of "correct".
- [ ] The algorithm should decide instead, since it at least always gives the same answer :: On what basis?

@cards
Which fields are reliable? | Those with consequences for the person who enters them
Precision | Correct matches divided by matches made
Recall | Correct matches found divided by all true matches
Four steps of identity matching | Normalise, block, score, three zones with human review
Counter-evidence | Facts such as different tax numbers that outweigh similar names
How to store a match | As a link with score, rule and date; never destructively
