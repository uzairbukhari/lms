// Class 5 Maths topic 8: comparing and ordering fractions (England Year 5).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const equiv = {
  id: "equiv", kind: "learn", title: "Equivalent fractions",
  words: { equivalent: "Having the same value.", multiple: "The result of multiplying a number.", simplify: "Write with smaller numbers." },
  stops: [
    ["Same value", "**Equivalent** fractions look different but are equal.", "Multiply top and bottom by the same number. Half equals two quarters.",
      [X("Fold paper", "classroom", ["Half", "Fold in half.", [["📄", 40, 55, "1/2"]]], ["Fold", "Fold again.", [["📄", 55, 55, "2/4"]]], ["Same", "The shaded part is equal.", [["✅", 70, 55]]])],
      mc("Which equals 2/3?", "4/6", [["3/4", "Not the same."], ["2/6", "Only one third."]], o("×2.", "4/6."))],
    ["Simplify", "**Simplify** by dividing top and bottom.", "6/8 becomes 3/4 when we divide by two.",
      [E("Fewer, bigger pieces.", "🧩", "Same amount."), P(1, "A chocolate bar splits into equal squares.", "A chocolate bar in squares.")],
      tf("9/12 simplifies to 3/4.", true, o("÷3.", "Yes."))],
  ],
  sum: ["Multiply both", "Divide both", "Value stays"],
  mini: [
    mc("5/10 simplifies to...", "1/2", [["1/5", "Divide both by 5."], ["5/2", "Upside down."]], o("÷5.", "1/2.")),
    mc("3/5 = ?/20", "12", [["15", "×4 gives 12."], ["3", "Scale the top."]], o("×4.", "12.")),
    tf("1/3 and 3/9 are equal.", true, o("×3.", "Yes.")),
  ],
};

const common = {
  id: "common", kind: "try", title: "Compare with a common bottom",
  words: { "common denominator": "A bottom number both fractions can share.", compare: "Decide which is larger." },
  stops: [
    ["Make bottoms match", "Choose a **common denominator**.", "To compare 2/3 and 3/4, use twelfths. 8/12 and 9/12.",
      [X("Twelfths", "classroom", ["One", "2/3 is 8/12.", [["🟦", 35, 55, "8/12"]]], ["Two", "3/4 is 9/12.", [["🟩", 65, 55, "9/12"]]], ["Win", "3/4 is bigger.", [["🏆", 50, 45]]])],
      mc("Common bottom for 1/4 and 1/6?", "12", [["10", "4 does not fit."], ["24", "Works, but 12 is smaller."]], o("LCM.", "12."))],
    ["Your turn", "**Compare** 3/5 and 7/10.", "Change 3/5 into 6/10. Then compare tops.",
      [E("Two number lines.", "📏", "6/10 and 7/10."), HANDS("Draw fraction strips with a grown-up.", "Strip compare", ["Squared paper", "Pencil"], ["Draw two equal strips.", "Cut into 5 and 10 parts.", "Shade 3/5 and 7/10.", "Which is longer?"])],
      tf("7/10 is bigger than 3/5.", true, o("6/10 < 7/10.", "Yes."))],
  ],
  sum: ["Common bottom", "Convert both", "Compare tops"],
  mini: [
    mc("Which is larger, 5/8 or 1/2?", "5/8", [["1/2", "4/8 is less."], ["equal", "No."]], o("4/8.", "5/8.")),
    mc("2/5 in tenths is...", "4/10", [["2/10", "Multiply top too."], ["7/10", "No."]], o("×2.", "4/10.")),
    tf("A common bottom makes comparing easier.", true, o("Same size.", "Yes.")),
  ],
};

const line = {
  id: "line", kind: "play", title: "Fractions on a line",
  words: { "number line": "A line that shows numbers in order.", "improper fraction": "A top bigger than the bottom.", "mixed number": "A whole number and a fraction." },
  stops: [
    ["Beyond one", "An **improper fraction** is more than one.", "7/4 is one whole and three quarters. That is a **mixed number**.",
      [X("Quarter pizzas", "kitchen", ["Seven", "Seven quarters.", [["🍕", 30, 55], ["🍕", 45, 55], ["🍕", 60, 55]]], ["Group", "Four make a whole.", [["⭕", 40, 55, "1"]]], ["Rest", "Three quarters remain.", [["🍕", 65, 55, "3/4"]]]),
       GAME("Match the pictures of food.", "memory_match", "Food pairs", "Find the matching pairs.", ["🍕", "🍫", "🥧", "🍰", "🍉", "🥞"])],
      mc("9/5 as a mixed number is...", "1 4/5", [["9 1/5", "No."], ["2 4/5", "Too big."]], o("5 in 9 once.", "1 4/5."))],
    ["Order on the line", "Use a **number line** to order.", "Further right means bigger.",
      [E("A line from 0 to 2.", "📏", "Right is bigger.")],
      tf("5/4 sits to the right of 1.", true, o("More than 1.", "Yes."))],
  ],
  sum: ["Improper means over one", "Mixed numbers", "Right is bigger"],
  mini: [
    mc("2 1/3 as an improper fraction is...", "7/3", [["5/3", "2×3+1 = 7."], ["3/3", "Too small."]], o("2×3+1.", "7/3.")),
    mc("Which is more than 1?", "8/7", [["6/7", "Less."], ["1/7", "Small."]], o("Top > bottom.", "8/7.")),
    tf("4/4 equals one.", true, o("All.", "Yes.")),
  ],
};

const solve = {
  id: "solve", kind: "use", title: "Real comparisons",
  words: { share: "A part given to someone.", fair: "Equal for everyone." },
  stops: [
    ["Who got more?", "Ali ate 3/8 of a pie. Sara ate 1/4.", "Change 1/4 to 2/8. Ali ate more.",
      [X("Pie time", "kitchen", ["Ali", "Three eighths.", [["🥧", 30, 55, "3/8"]]], ["Sara", "Two eighths.", [["🥧", 70, 55, "2/8"]]], ["More", "Ali had more.", [["👦", 50, 55]]])],
      mc("3/8 or 1/4 of the same pie: which is more?", "3/8", [["1/4", "That is 2/8."], ["equal", "No."]], o("2/8.", "3/8."))],
    ["Check fairness", "A **fair** **share** means equal fractions.", "2/6 and 1/3 are fair to each other.",
      [E("Two equal plates.", "🍽️", "Same amount.")],
      tf("2/6 and 1/3 are a fair split.", true, o("Equal.", "Yes."))],
  ],
  sum: ["Convert first", "Compare", "Explain"],
  mini: [
    mc("Which share is the largest?", "3/4", [["2/3", "8/12 < 9/12."], ["1/2", "Smaller."]], o("9/12.", "3/4.")),
    mc("Fatima read 2/5 and Zainab 3/10. Who read more?", "Fatima", [["Zainab", "4/10 > 3/10."], ["equal", "No."]], o("4/10.", "Fatima.")),
    tf("Fractions of different sized wholes can't be compared fairly.", true, o("Same whole.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "maths-class-5-comparing-fractions", subject: "maths", cls: 5, topic: 8, title: "Comparing Fractions", unit: "Fractions",
  summary: "Find equivalent fractions, compare with common denominators and use mixed numbers.",
  objectives: ["Find equivalent fractions", "Compare with a common denominator", "Convert mixed and improper fractions", "Solve comparison problems"],
  can: ["I can make equivalents", "I can compare thirds and quarters", "I can write mixed numbers", "I can explain who has more"],
  real: "Recipes and sharing need fraction comparisons.",
  std: [NC("5F1", "Compare and order fractions whose denominators are all multiples of the same number"), NC("5F2", "Identify, name and write equivalent fractions"), NC("5F3", "Recognise mixed numbers and improper fractions")],
  warm: [mc("What is 3 × 4?", "12", [["7", "That adds."], ["14", "No."]], o("Tables.", "12.")), mc("Area of 4 by 5?", "20", [["18", "That is perimeter."], ["9", "That adds."]], o("Last topic.", "20.")), tf("12 is a multiple of 3 and 4.", true, o("Yes.", "Yes."))],
  parts: [equiv, common, line, solve],
  oak: { programme: "maths-primary-year-5", units: ["comparing-fractions-using-equivalence-and-decimals"], lessons: ["equivalent-fractions", "compare-fractions-with-common-denominators"], words: ["equivalent", "denominator", "mixed number"],
    mis: [["Pupils may compare only the numerators", ["q6", "q9"]], ["Pupils may scale only the top", ["q2", "q17"]], ["Pupils may think improper fractions are wrong", ["q10", "q13"]]] },
  clip: { title: "Hana's two cakes", caption: "Hana compares cake shares.", backdrop: "kitchen", scenes: [
    ["Cakes.", "Hana bakes two equal cakes.", [["👧", 30, 55, "Hana"], ["🎂", 65, 55]]],
    ["One.", "She cuts one into thirds.", [["🔪", 40, 45], ["🎂", 60, 55, "3"]]],
    ["Two.", "The other into quarters.", [["🎂", 50, 55, "4"]]],
    ["Ask.", "Which is bigger, two thirds or three quarters?", [["❓", 50, 40]]],
    ["Twelve.", "She changes both into twelfths.", [["🔢", 50, 55, "12"]]],
    ["Compare.", "Eight and nine twelfths.", [["⚖️", 50, 55]]],
    ["Win.", "Three quarters is bigger.", [["🏆", 50, 45]]],
  ] },
  quiz: [
    Q("equiv", "recall", "e.fact", mc("Fractions with the same value are...", "equivalent", [["improper", "Top bigger."], ["mixed", "Whole and part."]], o("Same.", "equivalent.")), mc("Dividing top and bottom to make smaller numbers is to...", "simplify", [["multiply", "Grows."], ["estimate", "No."]], o("Smaller.", "simplify."))),
    Q("common", "recall", "c.fact", mc("A shared bottom number is the...", "common denominator", [["common numerator", "Top."], ["total", "No."]], o("Bottom.", "common denominator.")), mc("Deciding which is larger is to...", "compare", [["convert", "Change form."], ["cancel", "No."]], o("Which.", "compare."))),
    Q("line", "recall", "l.fact", mc("A top bigger than the bottom is...", "improper", [["proper", "Less than one."], ["mixed", "Has a whole."]], o("Over one.", "improper.")), mc("A whole and a fraction together is a...", "mixed number", [["decimal only", "No."], ["prime", "No."]], o("Both.", "mixed."))),
    Q("solve", "recall", "s.fact", mc("Equal for everyone means...", "fair", [["mixed", "No."], ["improper", "No."]], o("Equal.", "fair.")), mc("To compare fractions of food, the wholes must be...", "the same size", [["different", "Unfair."], ["round", "Not needed."]], o("Same.", "same."))),
    Q("equiv", "recall", "e.fact2", mc("Multiply top and bottom by...", "the same number", [["different numbers", "Value changes."], ["zero", "No."]], o("Same.", "same.")), mc("1/2 = ?/10", "5", [["2", "×5 gives 5."], ["10", "That is one."]], o("×5.", "5."))),
    Q("equiv", "reason", "r.scale", mc("Why does multiplying both numbers keep the value?", "pieces are cut smaller but same amount", [["the amount doubles", "No."], ["it is magic", "No."]], o("Smaller pieces.", "Same.")), mc("Is 4/10 the same as 2/5?", "yes, divide both by 2", [["no, 4 is bigger", "Both are equal."], ["only sometimes", "No."]], o("÷2.", "yes."))),
    Q("common", "reason", "r.only", mc("Why can't we compare 3/4 and 4/6 by tops alone?", "the pieces are different sizes", [["4 is bigger so 4/6 wins", "Sizes differ."], ["tops are all that matter", "No."]], o("Sizes.", "Different.")), mc("Which is bigger, 5/6 or 3/4?", "5/6", [["3/4", "9/12 < 10/12."], ["equal", "No."]], o("Twelfths.", "5/6."))),
    Q("common", "reason", "r.half", mc("Quick way: is 4/9 more than a half?", "no, half of 9 is 4.5", [["yes, 4 is big", "No."], ["it is exactly half", "No."]], o("Halve 9.", "4.5.")), mc("Is 7/12 more than a half?", "yes, half of 12 is 6", [["no", "7 > 6."], ["equal", "No."]], o("6.", "yes."))),
    Q("line", "reason", "r.mixed", mc("Why is 11/4 equal to 2 3/4?", "4 fits twice, 3 remain", [["4 fits three times", "That is 12."], ["11 is 2 + 3", "No."]], o("Divide.", "2 r3.")), mc("Which is larger, 1 1/2 or 7/4?", "7/4", [["1 1/2", "6/4 < 7/4."], ["equal", "No."]], o("6/4.", "7/4."))),
    Q("line", "reason", "r.point", mc("Where is 3/2 on a line?", "halfway between 1 and 2", [["below 1", "No."], ["at 3", "No."]], o("1 1/2.", "Between.")), mc("Which is closest to 1?", "9/10", [["1/2", "Far."], ["3/2", "Half away."]], o("1/10 away.", "9/10."))),
    Q("solve", "reason", "r.story", mc("Omar walked 2/3 km, Ali 3/5 km. Who walked further?", "Omar", [["Ali", "9/15 < 10/15."], ["equal", "No."]], o("Fifteenths.", "Omar.")), mc("A jug is 5/8 full. Another 2/3 full. Which has more?", "the 2/3 jug", [["the 5/8 jug", "15/24 < 16/24."], ["equal", "No."]], o("24ths.", "2/3."))),
    Q("equiv", "reason", "e.pick", ms("Which equal 1/2? Pick two.", ["3/6", "5/10"], ["2/5", "4/7"], o("Top half of bottom.", "Two.")), ms("Which equal 3/4? Pick two.", ["6/8", "9/12"], ["4/5", "3/8"], o("Scale.", "Two."))),
    Q("line", "reason", "l.pick", ms("Which are bigger than 1? Pick two.", ["7/5", "1 1/8"], ["5/7", "8/9"], o("Over one.", "Two.")), ms("Which equal 2? Pick two.", ["6/3", "8/4"], ["2/4", "5/2"], o("Whole.", "Two."))),
    Q("solve", "reason", "s.pick", ms("Which are more than 1/2? Pick two.", ["5/8", "4/7"], ["3/8", "2/5"], o("Half test.", "Two.")), ms("Which are less than 1/2? Pick two.", ["2/9", "3/10"], ["6/10", "5/9"], o("Half test.", "Two."))),
    Q("equiv", "apply", "a.tf", tf("2/7 = 4/14.", true, o("×2.", "Yes.")), tf("2/3 = 3/4.", false, o("8/12 vs 9/12.", "No."))),
    Q("common", "apply", "b.tf", tf("3/10 is less than 2/5.", true, o("4/10.", "Yes.")), tf("5/9 is less than 1/3.", false, o("3/9.", "No."))),
    Q("line", "apply", "d.tf", tf("13/6 is more than 2.", true, o("12/6 is 2.", "Yes.")), tf("7/8 is more than 1.", false, o("Under.", "No."))),
    Q("equiv", "apply", "f.st", st("Type 8/12 in simplest form.", ["2/3"], o("÷4.", "2/3.")), st("Type 10/15 in simplest form.", ["2/3"], o("÷5.", "2/3."))),
    Q("line", "apply", "g.st", st("Type 2 1/5 as an improper fraction.", ["11/5"], o("2×5+1.", "11/5.")), st("Type 3 2/3 as an improper fraction.", ["11/3"], o("3×3+2.", "11/3."))),
    Q("common", "apply", "h.st", st("Type the lowest common bottom for 1/3 and 1/5.", ["15"], o("3×5.", "15.")), st("Type the lowest common bottom for 1/6 and 1/8.", ["24"], o("LCM.", "24."))),
    Q("equiv", "apply", "i.fill", fill("Complete the equivalent fraction.", "3/5 = {b1}/10 = {b2}/15.", [["6", "3", "8"], ["9", "6", "12"]], o("×2, ×3.", "6, 9.")), fill("Complete the other one.", "2/9 = {b1}/18 = {b2}/27.", [["4", "2", "9"], ["6", "4", "8"]], o("×2, ×3.", "4, 6."))),
    Q("common", "apply", "j.fill", fill("Compare using tenths.", "1/2 = {b1}/10 so it is {b2} than 3/10.", [["5", "2", "10"], ["bigger", "smaller", "equal"]], o("5 > 3.", "bigger.")), fill("Compare using sixths.", "1/3 = {b1}/6 so it is {b2} than 5/6.", [["2", "1", "3"], ["smaller", "bigger", "equal"]], o("2 < 5.", "smaller."))),
    Q("equiv", "apply", "k.match", mat("Match equivalent pairs.", [["1/4", "3/12"], ["1/3", "4/12"], ["1/2", "6/12"]], o("Twelfths.", "Right pairs.")), mat("Match simplest forms.", [["4/6", "2/3"], ["3/15", "1/5"], ["6/14", "3/7"]], o("Divide.", "Right pairs."))),
    Q("line", "apply", "l.match", mat("Match mixed to improper.", [["1 1/2", "3/2"], ["1 3/4", "7/4"], ["2 1/4", "9/4"]], o("Multiply, add.", "Right pairs.")), mat("Match the word.", [["improper", "top bigger"], ["mixed", "whole plus part"], ["equivalent", "same value"]], o("Words.", "Right pairs."))),
    Q("common", "apply", "m.order", ord("Order from smallest.", ["1/3", "1/2", "3/4"], o("4, 6, 9 twelfths.", "Right order.")), ord("Order from biggest.", ["7/8", "3/4", "1/2"], o("Eighths.", "Right order."))),
    Q("line", "apply", "n.order", ord("Order these values.", ["3/4", "5/4", "1 1/2"], o("0.75, 1.25, 1.5.", "Right order.")), ord("Order mixed and improper.", ["9/8", "1 1/4", "3/2"], o("9, 10, 12 eighths.", "Right order."))),
    Q("solve", "apply", "o.hot", hot("Tap the largest share.", [["🥧", "2/5", 25, 50], ["🥧", "1/2", 50, 50], ["🥧", "3/10", 75, 50]], ["1/2"], { ...o("5/10.", "1/2."), labels: true }), hot("Tap the smallest share.", [["🥧", "3/4", 25, 50], ["🥧", "5/8", 50, 50], ["🥧", "1/2", 75, 50]], ["1/2"], { ...o("4/8.", "1/2."), labels: true })),
    Q("equiv", "apply", "p.hot", hot("Tap the fraction equal to 2/3.", [["🔢", "8/12", 25, 50], ["🔢", "9/12", 75, 50]], ["8/12"], { ...o("×4.", "8/12."), labels: true }), hot("Tap the one equal to 1/5.", [["🔢", "4/20", 25, 50], ["🔢", "5/20", 75, 50]], ["4/20"], { ...o("×4.", "4/20."), labels: true })),
    Q("common", "apply", "q.slider", sld("3/4 in eighths. Slide to the top.", { min: 0, max: 8, step: 1 }, 6, 0, o("×2.", "6.")), sld("2/3 in ninths. Slide to the top.", { min: 0, max: 9, step: 1 }, 6, 0, o("×3.", "6."))),
    Q("line", "apply", "r.slider", sld("1 3/5 in fifths. Slide to the top.", { min: 0, max: 15, step: 1 }, 8, 0, o("5+3.", "8.")), sld("2 1/6 in sixths. Slide to the top.", { min: 0, max: 20, step: 1 }, 13, 0, o("12+1.", "13."))),
  ],
})];
