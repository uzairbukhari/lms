// Class 5 Maths topic 10: percentages (England Year 5).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const meaning = {
  id: "meaning", kind: "learn", title: "Out of a hundred",
  words: { percent: "Parts out of one hundred.", "%": "The percentage sign." },
  stops: [
    ["Per cent", "**Percent** means out of 100.", "37**%** means 37 squares out of 100.",
      [X("Hundred square", "classroom", ["Grid", "A grid has 100 squares.", [["🟦", 50, 50, "100"]]], ["Shade", "Shade 25 of them: 25%.", [["🟧", 50, 50, "25%"]]])],
      mc("What does 40% mean?", "40 out of 100", [["40 out of 10", "Out of 100."], ["4 out of 100", "No."]], o("Hundred.", "40/100."))],
    ["The whole", "100% is the whole amount.", "50% is half of it.",
      [E("Half a pie.", "🥧", "50 percent.")],
      tf("100% means all of it.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Out of 100", "Whole is 100%", "Half is 50%"],
  mini: [
    mc("Which equals one half?", "50%", [["5%", "Five hundredths."], ["25%", "Quarter."]], o("Half of 100.", "50.")),
    mc("A full glass is...", "100%", [["0%", "Empty."], ["10%", "Small."]], o("Whole.", "100.")),
    tf("1% is one hundredth.", true, o("Yes.", "Yes.")),
  ],
};

const link = {
  id: "link", kind: "try", title: "Fractions and decimals",
  words: { fraction: "Part of a whole written with two numbers.", decimal: "A number written with a point." },
  stops: [
    ["Three ways", "25% = 1/4 = 0.25.", "Percent, **fraction** and **decimal** can name one amount.",
      [X("Same size", "home", ["Quarter", "Fold paper in four.", [["📄", 50, 55, "1/4"]]], ["Shade", "One part is 25%.", [["📄", 50, 55, "25%"]]]),
       HANDS("Make a percentage strip together.", "Folded strip", ["Paper strip", "Pencil"], ["Mark 0 and 100%.", "Fold to find 50%.", "Fold again for 25%.", "Label fractions."])],
      mc("1/4 as a percentage is...", "25%", [["4%", "No."], ["14%", "No."]], o("100÷4.", "25."))],
    ["Tenths", "10% is one tenth.", "70% is seven tenths.",
      [E("Ten parts.", "🔟", "Tenths.")],
      tf("30% equals 3/10.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Convert between forms", "10% is a tenth", "25% is a quarter"],
  mini: [
    mc("0.5 as a percentage is...", "50%", [["5%", "0.05."], ["0.5%", "No."]], o("×100.", "50.")),
    mc("20% as a fraction is...", "1/5", [["1/20", "No."], ["2/5", "40%."]], o("20/100.", "1/5.")),
    tf("75% equals 3/4.", true, o("Yes.", "Yes.")),
  ],
};

const find = {
  id: "find", kind: "play", title: "Percent of an amount",
  words: { discount: "Money taken off a price.", amount: "How much there is." },
  stops: [
    ["Start with 10%", "10% of an **amount**: divide by 10.", "10% of 80 is 8. So 30% is 24.",
      [X("Build it up", "town", ["Ten", "10% of 80 is 8.", [["🏷️", 30, 55, "8"]]], ["Thirty", "Three lots make 24.", [["🏷️", 70, 55, "24"]]]),
       GAME("Match the equal values.", "memory_match", "Value pairs", "Find the matching pairs.", ["🥧", "🏷️", "🧺", "💰", "📊", "🛒"])],
      mc("What is 20% of 60?", "12", [["20", "Not of 60."], ["6", "That is 10%."]], o("6×2.", "12."))],
    ["Sales", "A **discount** takes money off.", "A £40 bag with 25% off costs £30.",
      [E("A price tag.", "🏷️", "25 percent off.")],
      tf("25% off £40 takes away £10.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Find 10% first", "Build other percents", "Take off discounts"],
  mini: [
    mc("10% of 250 is...", "25", [["250", "That is 100%."], ["2.5", "No."]], o("÷10.", "25.")),
    mc("5% of 100 is...", "5", [["50", "50%."], ["0.5", "No."]], o("Half of 10%.", "5.")),
    tf("A discount makes the price lower.", true, o("Yes.", "Yes.")),
  ],
};

const data = {
  id: "data", kind: "use", title: "Percent in life",
  words: { survey: "Asking people questions to collect data.", increase: "Get bigger." },
  stops: [
    ["Survey results", "In a **survey**, 60% like mango best.", "Out of 50 children, that is 30.",
      [X("Mango vote", "classroom", ["Ask", "50 children vote.", [["🧒", 30, 55], ["🗳️", 55, 55]]], ["Result", "Thirty chose mango.", [["🥭", 50, 55, "60%"]]])],
      mc("60% of 50 is...", "30", [["60", "More than 50."], ["12", "No."]], o("5×6.", "30."))],
    ["Up and down", "A 10% **increase** adds a tenth.", "£50 plus 10% is £55.",
      [P(1, "Shops often show percentage signs.", "A sale sign in a shop window.")],
      tf("£50 increased by 10% is £55.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Percents describe groups", "Increase adds", "Check the whole"],
  mini: [
    mc("A group of 200. 50% is...", "100", [["50", "Half of 200."], ["150", "No."]], o("Half.", "100.")),
    mc("Asking people and counting answers is a...", "survey", [["sum", "No."], ["sketch", "No."]], o("Ask.", "Survey.")),
    tf("A 10% increase on 100 gives 110.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "maths-class-5-percentages", subject: "maths", cls: 5, topic: 10, title: "Percentages", unit: "Fractions, decimals and percentages",
  summary: "Understand percent, link it with fractions and decimals and find percentages of amounts.",
  objectives: ["Understand percent as out of 100", "Convert forms", "Find percentages of amounts", "Use percentages in problems"],
  can: ["I can explain percent", "I can convert to fractions", "I can find a percentage", "I can solve sale problems"],
  real: "Discounts, surveys and battery levels all use percentages.",
  std: [NC("5F11", "Recognise the percent symbol and understand that per cent relates to number of parts per hundred"), NC("5F12", "Solve problems which require knowing percentage and decimal equivalents")],
  warm: [mc("1/10 as a decimal is...", "0.1", [["1.0", "No."], ["0.01", "Hundredth."]], o("Tenth.", "0.1.")), mc("3 × 1/4 equals...", "3/4", [["3/12", "Top only."], ["1/4", "No."]], o("Last topic.", "3/4.")), tf("0.25 is the same as a quarter.", true, o("Yes.", "Yes."))],
  parts: [meaning, link, find, data],
  oak: { programme: "maths-primary-year-5", units: ["percentages"], lessons: ["what-is-a-percentage", "percentage-of-an-amount"], words: ["percent", "discount", "fraction"],
    mis: [["Children may think percent means out of the total", ["q1", "q6"]], ["Children may think 1/4 is 4%", ["q8", "q19"]], ["Children may subtract the percent as pounds", ["q10", "q29"]]] },
  clip: { title: "Ali's sale day", caption: "Ali checks a shop sale.", backdrop: "town", scenes: [
    ["Shop.", "Ali sees a sale sign.", [["👦", 30, 55, "Ali"], ["🏷️", 65, 50]]],
    ["Bag.", "A bag costs forty pounds.", [["🎒", 55, 55]]],
    ["Sign.", "It is twenty five percent off.", [["📉", 55, 45]]],
    ["Ten.", "He finds ten percent first.", [["🔟", 55, 45]]],
    ["Total.", "Ten pounds come off.", [["💷", 55, 55]]],
    ["Price.", "He pays thirty pounds.", [["💰", 55, 55]]],
    ["Proud.", "Ali checks it again.", [["✅", 45, 40], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("meaning", "recall", "m.fact", mc("Percent tells the number out of...", "100", [["10", "That is tenths."], ["1000", "No."]], o("Cent.", "100.")), mc("Which symbol means percent?", "%", [["÷", "Divide."], ["+", "Add."]], o("Sign.", "%."))),
    Q("link", "recall", "l.fact", mc("Which equals 50%?", "1/2", [["1/5", "20%."], ["1/50", "2%."]], o("Half.", "1/2.")), mc("0.75 is the same as...", "75%", [["7.5%", "No."], ["750%", "No."]], o("×100.", "75."))),
    Q("find", "recall", "f.fact", mc("To find 10% of a number you...", "divide by 10", [["divide by 100", "1%."], ["times by 10", "Bigger."]], o("Tenth.", "÷10.")), mc("Money taken off a price is a...", "discount", [["deposit", "No."], ["donation", "No."]], o("Less.", "Discount."))),
    Q("data", "recall", "d.fact", mc("A rise in an amount is an...", "increase", [["invoice", "Bill."], ["interval", "Gap."]], o("Up.", "Increase.")), mc("Collecting answers from people is a...", "survey", [["spiral", "No."], ["summit", "No."]], o("Ask.", "Survey."))),
    Q("meaning", "recall", "m.fact2", mc("If 90 of 100 squares are shaded, that is...", "90%", [["9%", "Nine squares."], ["10%", "Unshaded."]], o("Count.", "90.")), mc("Unshaded part of 70% shaded is...", "30%", [["70%", "Shaded."], ["100%", "Whole."]], o("100−70.", "30."))),
    Q("meaning", "reason", "r.hun", mc("Why is 'percent' useful for comparing?", "it puts everything out of 100", [["it hides the total", "No."], ["it rounds everything", "No."]], o("Same base.", "100.")), mc("7 out of 20 as a percentage is...", "35%", [["7%", "Not out of 100."], ["70%", "Out of 10."]], o("×5.", "35."))),
    Q("link", "reason", "r.quart", mc("Why is 1/4 equal to 25%?", "100 split into 4 gives 25", [["4 plus 25 is 29", "No."], ["quarters are tiny", "No."]], o("100÷4.", "25.")), mc("Which is biggest?", "3/5", [["55%", "3/5 is 60%."], ["0.5", "50%."]], o("Convert.", "60%."))),
    Q("link", "reason", "r.tenth", mc("Why is 0.3 equal to 30%?", "3 tenths are 30 hundredths", [["3 and 30 look alike", "Explain."], ["tenths are percent", "Not quite."]], o("Hundredths.", "30.")), mc("Which is the same as 0.05?", "5%", [["50%", "0.5."], ["0.5%", "No."]], o("Hundredths.", "5."))),
    Q("find", "reason", "r.build", mc("How could you find 35% of 200?", "10% three times plus 5%", [["subtract 35", "No."], ["divide by 35", "No."]], o("Parts.", "30+5.")), mc("What is 35% of 200?", "70", [["35", "Out of 100."], ["165", "What is left."]], o("20×3+10.", "70."))),
    Q("find", "reason", "r.sale", mc("A £60 toy has 50% off. The new price is...", "£30", [["£10", "No."], ["£59.50", "No."]], o("Half.", "£30.")), mc("Which is the better deal for an £80 coat?", "25% off", [["£15 off", "Only £15."], ["10% off", "£8."]], o("£20.", "25%."))),
    Q("data", "reason", "r.group", mc("40% of 30 pupils walk. How many?", "12", [["40", "Too many."], ["18", "That ride."]], o("3×4.", "12.")), mc("Why can't 120% of a class be present?", "the whole class is only 100%", [["classes are tiny", "No."], ["percent stops at 12", "No."]], o("Whole.", "100."))),
    Q("meaning", "reason", "m.pick", ms("Which show 1/2? Pick two.", ["50%", "0.5"], ["5%", "0.05"], o("Half.", "Two.")), ms("Which are whole amounts? Pick two.", ["100%", "100 out of 100"], ["10%", "1 out of 100"], o("All.", "Two."))),
    Q("link", "reason", "l.pick", ms("Which equal 20%? Pick two.", ["1/5", "0.2"], ["1/20", "0.02"], o("Fifth.", "Two.")), ms("Which equal 75%? Pick two.", ["3/4", "0.75"], ["7/5", "0.075"], o("Three quarters.", "Two."))),
    Q("find", "reason", "f.pick", ms("Which equal 15? Pick two.", ["25% of 60", "50% of 30"], ["10% of 100", "20% of 50"], o("Work each.", "Two.")), ms("Which equal 8? Pick two.", ["10% of 80", "4% of 200"], ["20% of 80", "50% of 8"], o("Work each.", "Two."))),
    Q("meaning", "apply", "a.tf", tf("Percent can describe part of any whole.", true, o("Yes.", "Yes.")), tf("10% means ten out of ten.", false, o("Out of 100.", "No."))),
    Q("link", "apply", "b.tf", tf("60% is 0.6.", true, o("Yes.", "Yes.")), tf("2/5 is 25%.", false, o("40%.", "No."))),
    Q("data", "apply", "c.tf", tf("20% of 50 is 10.", true, o("Yes.", "Yes.")), tf("£20 increased by 50% is £25.", false, o("£30.", "No."))),
    Q("link", "apply", "d.st", st("Type 3/10 as a percentage (just the number).", ["30"], o("×10.", "30.")), st("Type 0.9 as a percentage (number only).", ["90"], o("×100.", "90."))),
    Q("find", "apply", "e.st", st("Type 10% of 340.", ["34"], o("÷10.", "34.")), st("Type 5% of 80.", ["4"], o("Half of 8.", "4."))),
    Q("data", "apply", "f.st", st("Type 25% of 120.", ["30"], o("÷4.", "30.")), st("Type 75% of 40.", ["30"], o("10×3.", "30."))),
    Q("meaning", "apply", "g.fill", fill("Finish the meaning.", "{b1} means out of {b2}.", [["Percent", "Total", "Point"], ["100", "10", "1000"]], o("Cent.", "Percent, 100.")), fill("Finish the grid fact.", "{b1} squares shaded is {b2}%.", [["12", "88", "21"], ["12", "88", "21"]], o("Match.", "Same."))),
    Q("find", "apply", "h.fill", fill("Finish the method.", "To find 10%, divide by {b1}; to find 1%, divide by {b2}.", [["10", "5", "20"], ["100", "50", "2"]], o("Place value.", "10, 100.")), fill("Finish the price.", "20% off £50 takes £{b1}; you pay £{b2}.", [["10", "20", "5"], ["40", "30", "45"]], o("Tenths.", "10, 40."))),
    Q("link", "apply", "i.match", mat("Match fraction to percentage.", [["1/10", "10%"], ["1/4", "25%"], ["3/5", "60%"]], o("Convert.", "Right pairs.")), mat("Match decimal to percentage.", [["0.45", "45%"], ["0.08", "8%"], ["0.9", "90%"]], o("×100.", "Right pairs."))),
    Q("find", "apply", "j.match", mat("Match question to answer.", [["10% of 90", "9"], ["50% of 90", "45"], ["25% of 80", "20"]], o("Work.", "Right pairs.")), mat("Match sale to price.", [["50% off £20", "£10"], ["25% off £20", "£15"], ["10% off £20", "£18"]], o("Take off.", "Right pairs."))),
    Q("link", "apply", "k.order", ord("Order smallest to biggest.", ["1/10", "0.3", "50%"], o("Convert.", "Right order.")), ord("Order these from smallest.", ["5%", "0.5", "3/4"], o("Convert.", "Right order."))),
    Q("data", "apply", "l.order", ord("Order the sale steps.", ["find the discount", "subtract it", "check the price"], o("Discount first.", "Right order.")), ord("Order to find 30%.", ["find 10%", "multiply by 3", "write the answer"], o("Ten first.", "Right order."))),
    Q("meaning", "apply", "m.hot", hot("Tap the one that is half.", [["🟦", "50%", 25, 50], ["🟧", "5%", 75, 50]], ["50%"], { ...o("Half.", "50%."), labels: true }), hot("Tap the whole.", [["🟦", "100%", 25, 50], ["🟧", "10%", 75, 50]], ["100%"], { ...o("All.", "100%."), labels: true })),
    Q("find", "apply", "n.hot", hot("Tap the better deal on £100.", [["🏷️", "20% off", 25, 50], ["🏷️", "£5 off", 75, 50]], ["20% off"], { ...o("£20.", "20%."), labels: true }), hot("Tap the cheaper price.", [["💷", "£30", 25, 50], ["💷", "£36", 75, 50]], ["£30"], { ...o("Smaller.", "30."), labels: true })),
    Q("data", "apply", "o.slider", sld("A phone battery shows half full. Slide percent.", { min: 0, max: 100, step: 5 }, 50, 0, o("Half.", "50.")), sld("A quarter of the cake is eaten. Slide percent.", { min: 0, max: 100, step: 5 }, 25, 0, o("Quarter.", "25."))),
    Q("find", "apply", "p.slider", sld("Slide to 40% of 50.", { min: 0, max: 50, step: 1 }, 20, 0, o("5×4.", "20.")), sld("Slide to 70% of 60.", { min: 0, max: 60, step: 1 }, 42, 0, o("6×7.", "42."))),
  ],
})];
