// Class 2 Maths topic 12: multiplying two-digit by one-digit (England Year 3).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const tens = {
  id: "tens", kind: "learn", title: "Times tens",
  words: { multiply: "Add equal groups quickly.", product: "The answer to a multiplication." },
  stops: [
    ["Tens facts", "3 × 2 = 6, so 3 × 20 = 60.", "Threes of two tens make six tens.",
      [X("Ten sticks", "classroom", ["Ones", "Three groups of two.", [["🟦", 30, 55, "3 × 2"]]], ["Tens", "Three groups of twenty.", [["🟩", 70, 55, "3 × 20"]]])],
      mc("3 × 20 = ?", "60", [["6", "It is tens."], ["23", "Do not add."]], o("6 tens.", "60."))],
    ["The answer", "The answer is the **product**.", "4 × 30 = 120.",
      [P(1, "Counting bricks helps us multiply.", "Colourful building blocks.")],
      tf("4 × 30 is 120.", true, o("12 tens.", "Yes."))],
  ],
  sum: ["Use tables", "Tens make ten times bigger", "Answer is the product"],
  mini: [
    mc("The answer to a multiplication is the...", "product", [["total wall", "No."], ["quotient", "Division."]], o("Times.", "Product.")),
    mc("2 × 40 = ?", "80", [["8", "Tens."], ["42", "No."]], o("8 tens.", "80.")),
    tf("5 × 30 = 150.", true, o("15 tens.", "Yes.")),
  ],
};

const split = {
  id: "split", kind: "try", title: "Split it up",
  words: { partition: "Split a number into parts.", array: "Rows and columns of objects." },
  stops: [
    ["Break the number", "**Partition** 23 into 20 and 3.", "Multiply each part.",
      [X("Parts", "classroom", ["Split", "Twenty three is twenty and three.", [["2️⃣", 30, 50, "20"], ["3️⃣", 60, 50, "3"]]], ["Add", "Then add the two answers.", [["➕", 80, 50]]])],
      mc("Which split helps with 3 × 24?", "20 and 4", [["2 and 4", "2 is two tens."], ["12 and 2", "Not tens."]], o("Tens, ones.", "20+4."))],
    ["Add them", "3 × 20 = 60 and 3 × 4 = 12.", "60 + 12 = 72.",
      [HANDS("Build with a grown-up.", "Brick groups", ["Bricks or beans", "Paper"], ["Make 3 groups of 14.", "Split into tens and ones.", "Count each part.", "Add them."]), E("Rows of blocks.", "🧱", "Array.")],
      mc("4 × 13 = ?", "52", [["43", "Times each part."], ["17", "Do not add."]], o("40+12.", "52."))],
  ],
  sum: ["Split tens and ones", "Multiply each", "Add the parts"],
  mini: [
    mc("Splitting a number is to...", "partition", [["paint", "No."], ["plant", "No."]], o("Parts.", "Partition.")),
    mc("2 × 34 = ?", "68", [["36", "No."], ["64", "Check."]], o("60+8.", "68.")),
    tf("5 × 12 = 50 + 10.", true, o("Yes.", "Yes.")),
  ],
};

const grid = {
  id: "grid", kind: "play", title: "Grid method",
  words: { grid: "Boxes that organise parts.", column: "A line going down." },
  stops: [
    ["Boxes", "A **grid** holds each part.", "Write tens and ones on top.",
      [X("Grid", "classroom", ["Twenty", "Three times twenty.", [["🟨", 35, 50, "60"]]], ["Five", "Three times five.", [["🟪", 65, 50, "15"]]]),
       GAME("Match times facts.", "memory_match", "Times pairs", "Find the matching pairs.", ["2️⃣", "3️⃣", "4️⃣", "5️⃣", "8️⃣", "➕"])],
      mc("Grid for 3 × 25 has 60 and 15. Product?", "75", [["60", "Add both."], ["45", "No."]], o("60+15.", "75."))],
    ["Column method", "Ones first, then tens.", "Carry a ten when you need to.",
      [E("A ladder.", "🪜", "Down the columns.")],
      tf("In columns, start with the ones.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Grid keeps order", "Ones first", "Carry tens"],
  mini: [
    mc("Boxes that organise parts form a...", "grid", [["gate", "No."], ["gift", "No."]], o("Boxes.", "Grid.")),
    mc("In columns, start with the...", "ones", [["hundreds", "Later."], ["answer", "No."]], o("Right side.", "Ones.")),
    tf("6 × 14 = 60 + 24.", true, o("Yes.", "Yes.")),
  ],
};

const solve = {
  id: "solve", kind: "use", title: "Word problems",
  words: { each: "For every one.", estimate: "A sensible guess before working." },
  stops: [
    ["Groups of", "4 boxes with 12 pens **each**.", "That is 4 × 12 = 48.",
      [X("Pens", "town", ["Box", "Twelve pens in a box.", [["🖊️", 30, 55, "12"]]], ["Four", "Four boxes.", [["📦", 70, 55, "4"]]])],
      mc("5 bags, 13 apples each. Total?", "65", [["18", "Multiply."], ["53", "No."]], o("50+15.", "65."))],
    ["Estimate first", "**Estimate**: 4 × 19 is about 4 × 20.", "Then check your answer.",
      [E("A thinking face.", "🤔", "About 80.")],
      tf("4 × 19 should be near 80.", true, o("76.", "Yes."))],
  ],
  sum: ["Find the groups", "Multiply", "Estimate to check"],
  mini: [
    mc("A sensible guess is an...", "estimate", [["envelope", "No."], ["escape", "No."]], o("Guess.", "Estimate.")),
    mc("2 weeks of 7 days, how many days?", "14", [["9", "Add is wrong."], ["72", "No."]], o("2×7.", "14.")),
    tf("3 × 15 = 45.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "maths-class-2-multiplying-bigger-numbers", subject: "maths", cls: 2, topic: 12, title: "Multiplying Bigger Numbers", unit: "Multiplication",
  summary: "Multiply two-digit numbers by one digit by partitioning, grids and columns.",
  objectives: ["Multiply tens", "Partition numbers", "Use a grid", "Solve problems"],
  can: ["I can multiply tens", "I can split numbers", "I can use a grid", "I can solve word problems"],
  real: "Packs, boxes and rows need multiplication.",
  std: [NC("3C6", "Recall and use multiplication and division facts"), NC("3C7", "Write and calculate statements for multiplication of two-digit numbers by one-digit numbers")],
  warm: [mc("4 × 5 = ?", "20", [["9", "Add is not times."], ["25", "No."]], o("4 fives.", "20.")), mc("Ten lots of 3 is...", "30", [["13", "No."], ["3", "No."]], o("3 tens.", "30.")), tf("2 × 8 = 16.", true, o("Yes.", "Yes."))],
  parts: [tens, split, grid, solve],
  oak: { programme: "maths-primary-year-3", units: ["multiplication-two-digit-by-one-digit"], lessons: ["partitioning-to-multiply"], words: ["partition", "product", "array"],
    mis: [["Children may add instead of multiply", ["q1", "q6"]], ["Children may treat 20 as 2", ["q7", "q12"]], ["Children may forget to add both parts", ["q8", "q19"]]] },
  clip: { title: "Ali's cupcake trays", caption: "Ali counts cupcakes by tens and ones.", backdrop: "kitchen", scenes: [
    ["Bake.", "Ali bakes cupcakes.", [["👦", 30, 55, "Ali"], ["🧁", 65, 55]]],
    ["Trays.", "He has three trays.", [["🧁", 40, 55], ["🧁", 55, 55], ["🧁", 70, 55]]],
    ["Each.", "Each tray holds fourteen.", [["1️⃣", 45, 40], ["4️⃣", 60, 40]]],
    ["Tens.", "Three tens make thirty.", [["🔟", 55, 45]]],
    ["Ones.", "Three fours make twelve.", [["4️⃣", 55, 45]]],
    ["Add.", "Thirty plus twelve is forty two.", [["➕", 55, 45]]],
    ["Yum.", "Forty two cupcakes!", [["🎉", 50, 45], ["😋", 70, 55]]],
  ] },
  quiz: [
    Q("tens", "recall", "t.fact", mc("2 × 30 = ?", "60", [["32", "No."], ["6", "Tens."]], o("6 tens.", "60.")), mc("5 × 20 = ?", "100", [["25", "No."], ["10", "Tens."]], o("10 tens.", "100."))),
    Q("split", "recall", "s.fact", mc("Partition 45.", "40 and 5", [["4 and 5", "4 is forty."], ["54 and 0", "No."]], o("Tens, ones.", "40+5.")), mc("Partition 68.", "60 and 8", [["6 and 8", "No."], ["68 and 10", "No."]], o("Tens, ones.", "60+8."))),
    Q("grid", "recall", "g.fact", mc("3 × 12 = ?", "36", [["15", "Add is wrong."], ["32", "No."]], o("30+6.", "36.")), mc("4 × 21 = ?", "84", [["25", "No."], ["81", "Check."]], o("80+4.", "84."))),
    Q("solve", "recall", "v.fact", mc("6 boxes of 10 eggs hold...", "60", [["16", "No."], ["600", "No."]], o("6×10.", "60.")), mc("3 rows of 14 chairs are...", "42", [["17", "Times."], ["34", "No."]], o("30+12.", "42."))),
    Q("tens", "recall", "t.fact2", mc("6 × 40 = ?", "240", [["24", "Tens."], ["46", "No."]], o("24 tens.", "240.")), mc("8 × 30 = ?", "240", [["38", "No."], ["2400", "Too big."]], o("24 tens.", "240."))),
    Q("tens", "reason", "r.tens", mc("Why is 3 × 20 ten times 3 × 2?", "20 is ten times 2", [["3 is ten times 2", "No."], ["it is addition", "No."]], o("Tens.", "Ten times.")), mc("If 4 × 6 = 24, then 4 × 60 is...", "240", [["24", "Too small."], ["2400", "Too big."]], o("Ten times.", "240."))),
    Q("split", "reason", "r.split", mc("Why split 26 into 20 and 6?", "easier facts", [["to make it smaller", "Value stays."], ["to lose the 6", "No."]], o("Easy.", "Easier.")), mc("For 4 × 26 you work out 80 and...", "24", [["6", "4×6."], ["46", "No."]], o("4×6.", "24."))),
    Q("split", "reason", "r.add", mc("Ben says 3 × 17 = 30 + 7 = 37. Problem?", "he did not multiply the 7", [["he added wrong", "Not the main issue."], ["17 is odd", "No."]], o("3×7.", "21.")), mc("Correct 3 × 17 is...", "51", [["37", "No."], ["20", "No."]], o("30+21.", "51."))),
    Q("grid", "reason", "r.grid", mc("A grid shows 90 and 18. Which sum was it?", "3 × 36", [["3 × 33", "Makes 99."], ["9 × 18", "No."]], o("3×30, 3×6.", "36.")), mc("Why use a grid?", "to keep every part", [["to draw squares only", "No."], ["to skip adding", "No."]], o("Parts.", "All parts."))),
    Q("solve", "reason", "r.est", mc("Which is the best estimate of 5 × 29?", "150", [["100", "29 is near 30."], ["500", "Too big."]], o("5×30.", "150.")), mc("A child gets 3 × 48 = 504. Sensible?", "no, about 150", [["yes", "Too big."], ["no, about 15", "Too small."]], o("3×50.", "150."))),
    Q("solve", "reason", "r.which", mc("7 bags of 11 sweets: which sum?", "7 × 11", [["7 + 11", "That adds once."], ["11 − 7", "No."]], o("Groups.", "Times.")), mc("2 boxes of 25, then 1 loose sweet. Total?", "51", [["50", "Add the loose one."], ["27", "No."]], o("50+1.", "51."))),
    Q("tens", "reason", "t.pick", ms("Which equal 120? Pick two.", ["4 × 30", "6 × 20"], ["4 × 20", "3 × 30"], o("12 tens.", "Two.")), ms("Which equal 80? Pick two.", ["2 × 40", "4 × 20"], ["3 × 20", "5 × 10"], o("8 tens.", "Two."))),
    Q("split", "reason", "s.pick", ms("Which equal 3 × 15? Pick two.", ["30 + 15", "45"], ["18", "35"], o("45.", "Two.")), ms("Which show 4 × 12? Pick two.", ["40 + 8", "48"], ["16", "412"], o("48.", "Two."))),
    Q("solve", "reason", "v.pick", ms("Which problems need times? Pick two.", ["3 packs of 6", "5 rows of 4"], ["6 take away 2", "share 8 by 2"], o("Groups.", "Two.")), ms("Which are good estimates of 6 × 19? Pick two.", ["about 120", "6 × 20"], ["about 25", "about 600"], o("Near 20.", "Two."))),
    Q("tens", "apply", "a.tf", tf("3 × 50 = 150.", true, o("Yes.", "Yes.")), tf("4 × 20 = 24.", false, o("80.", "No."))),
    Q("split", "apply", "b.tf", tf("23 = 20 + 3.", true, o("Yes.", "Yes.")), tf("To split 45 use 4 and 5.", false, o("40, 5.", "No."))),
    Q("grid", "apply", "c.tf", tf("2 × 43 = 86.", true, o("Yes.", "Yes.")), tf("3 × 32 = 36.", false, o("96.", "No."))),
    Q("tens", "apply", "d.st", st("Type 7 × 30.", ["210"], o("21 tens.", "210.")), st("Type 9 × 20.", ["180"], o("18 tens.", "180."))),
    Q("split", "apply", "e.st", st("Type 4 × 16.", ["64"], o("40+24.", "64.")), st("Type 3 × 23.", ["69"], o("60+9.", "69."))),
    Q("solve", "apply", "f.st", st("5 boxes of 15 crayons. Type the total.", ["75"], o("50+25.", "75.")), st("8 teams of 12 players. Type the total.", ["96"], o("80+16.", "96."))),
    Q("split", "apply", "g.fill", fill("Finish the split.", "2 × 27 = 2 × {b1} + 2 × {b2}.", [["20", "2", "27"], ["7", "70", "17"]], o("Tens, ones.", "20, 7.")), fill("Finish the adding.", "3 × 14 = {b1} + 12 = {b2}.", [["30", "3", "13"], ["42", "32", "52"]], o("Add.", "30, 42."))),
    Q("grid", "apply", "h.fill", fill("Finish the grid sum.", "4 × 23 = 80 + {b1} = {b2}.", [["12", "7", "23"], ["92", "87", "103"]], o("Parts.", "12, 92.")), fill("Finish this grid.", "5 × 18 = {b1} + 40 = {b2}.", [["50", "5", "18"], ["90", "58", "100"]], o("Parts.", "50, 90."))),
    Q("tens", "apply", "i.match", mat("Match the sum.", [["2 × 30", "60"], ["4 × 30", "120"], ["5 × 30", "150"]], o("Tens.", "Right pairs.")), mat("Match to answer.", [["3 × 40", "120 too"], ["6 × 10", "60 too"], ["7 × 10", "70"]], o("Tens.", "Right pairs."))),
    Q("split", "apply", "j.match", mat("Match number to split.", [["52", "50 and 2"], ["25", "20 and 5"], ["37", "30 and 7"]], o("Split.", "Right pairs.")), mat("Match the product.", [["3 × 11", "33"], ["2 × 45", "90"], ["4 × 14", "56"]], o("Work.", "Right pairs."))),
    Q("grid", "apply", "k.order", ord("Order smallest to biggest product.", ["2 × 14", "3 × 14", "4 × 14"], o("More groups, bigger.", "Right order.")), ord("Order the steps.", ["split the number", "multiply parts", "add answers"], o("Split first.", "Right order."))),
    Q("solve", "apply", "l.order", ord("Order solving a problem.", ["read it", "choose times", "check answer"], o("Read first.", "Right order.")), ord("Order by value.", ["5 × 10", "5 × 12", "5 × 20"], o("Small first.", "Right order."))),
    Q("grid", "apply", "m.hot", hot("Tap the box equal to 3 × 20.", [["🟨", "sixty", 25, 50], ["🟪", "six", 75, 50]], ["sixty"], { ...o("Tens.", "sixty."), labels: true }), hot("Tap the box equal to 4 × 5.", [["🟦", "twenty", 25, 50], ["🟩", "nine", 75, 50]], ["twenty"], { ...o("Times.", "twenty."), labels: true })),
    Q("solve", "apply", "n.hot", hot("Tap the picture showing equal groups.", [["🥚", "3 cartons of 6", 25, 50], ["🎈", "one balloon", 75, 50]], ["3 cartons of 6"], { ...o("Groups.", "cartons."), labels: true }), hot("Tap the rows and columns.", [["🧱", "array", 25, 50], ["☁️", "cloud", 75, 50]], ["array"], { ...o("Rows.", "array."), labels: true })),
    Q("tens", "apply", "o.slider", sld("Slide 2 × 45.", { min: 0, max: 100, step: 10 }, 90, 0, o("80+10.", "90.")), sld("Slide 3 × 30.", { min: 0, max: 100, step: 10 }, 90, 0, o("9 tens.", "90."))),
    Q("solve", "apply", "p.slider", sld("4 packs of 11 pencils. Slide total.", { min: 0, max: 60, step: 1 }, 44, 0, o("40+4.", "44.")), sld("3 bags of 16 marbles. Slide.", { min: 0, max: 60, step: 1 }, 48, 0, o("30+18.", "48."))),
  ],
})];
