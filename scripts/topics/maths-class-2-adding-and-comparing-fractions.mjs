// Class 2 Maths topic 8: adding and comparing fractions (England Year 3).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const add = {
  id: "add", kind: "learn", title: "Add the same pieces",
  words: { numerator: "The top number.", denominator: "The bottom number.", add: "Put together." },
  stops: [
    ["Same bottom", "When the **denominator** is the same, we **add** the tops.", "One eighth and two eighths make three eighths. The bottom stays eight.",
      [X("Share a pizza", "kitchen", ["One", "Zainab eats one slice.", [["🍕", 35, 55, "1/8"]]], ["Two", "Bilal eats two slices.", [["🍕", 60, 55, "2/8"]]], ["Total", "Together that is three eighths.", [["🍕", 50, 55, "3/8"]]])],
      mc("2/5 + 1/5 is...", "3/5", [["3/10", "Do not add bottoms."], ["1/5", "That takes away."]], o("Add tops.", "3/5."))],
    ["Count the pieces", "The **numerator** counts the pieces.", "The bottom tells the size of each piece.",
      [E("Pieces of a bar.", "🍫", "Count them."), P(1, "A pizza is cut into equal slices.", "A sliced pizza.")],
      tf("1/4 + 2/4 is 3/4.", true, o("1 + 2.", "Yes."))],
  ],
  sum: ["Same bottom first", "Add the tops", "Bottom stays"],
  mini: [
    mc("3/7 + 2/7 is...", "5/7", [["5/14", "Bottom stays."], ["1/7", "That takes away."]], o("Add tops.", "5/7.")),
    mc("In adding, which number stays?", "the bottom number", [["the top number", "Tops add."], ["both change", "No."]], o("Size.", "Bottom.")),
    tf("2/6 + 2/6 is 4/6.", true, o("2 + 2.", "Yes.")),
  ],
};

const take = {
  id: "take", kind: "try", title: "Take pieces away",
  words: { subtract: "Take away.", left: "What remains." },
  stops: [
    ["Take from the top", "To **subtract**, take away the top numbers.", "Five sixths take away two sixths leaves three sixths.",
      [X("Eat dates", "home", ["Start", "Six dates on a plate.", [["🌴", 50, 55, "6"]]], ["Eat", "Two get eaten.", [["😋", 50, 45]]], ["Left", "Four are left.", [["🌴", 50, 55, "4"]]])],
      mc("4/5 − 1/5 is...", "3/5", [["5/5", "That adds."], ["3/0", "Bottom stays."]], o("4 − 1.", "3/5."))],
    ["Try with paper", "Cut a strip into eight equal parts.", "Colour five. Then cross out two. What is **left**?",
      [E("A paper strip.", "📏", "Eight parts."), HANDS("Use a paper strip with a grown-up.", "Fraction strip", ["Paper strip", "Crayons"], ["Fold into eighths.", "Colour five parts.", "Cross out two.", "Write what is left."])],
      tf("7/9 − 3/9 is 4/9.", true, o("7 − 3.", "Yes."))],
  ],
  sum: ["Subtract the tops", "Keep the bottom", "Check with paper"],
  mini: [
    mc("6/8 − 4/8 is...", "2/8", [["10/8", "That adds."], ["2/0", "Bottom stays."]], o("6 − 4.", "2/8.")),
    mc("The word subtract means...", "take away", [["put together", "That is add."], ["share", "That divides."]], o("Away.", "take away.")),
    tf("What is left after taking away is smaller.", true, o("Less.", "Yes.")),
  ],
};

const same = {
  id: "same", kind: "play", title: "Which is more?",
  words: { compare: "Look to see which is bigger.", whole: "All of something." },
  stops: [
    ["Same bottom", "With the same bottom, the bigger top is more.", "Three fifths are more than one fifth. **Compare** the tops.",
      [X("Two bars", "classroom", ["One", "One part of five.", [["🟦", 35, 55, "1/5"]]], ["Three", "Three parts of five.", [["🟦", 65, 55, "3/5"]]]),
       GAME("Match the fraction pictures.", "memory_match", "Fraction pairs", "Find the matching pairs.", ["🍕", "🍫", "🍰", "🥧", "🍉", "🫓"])],
      mc("Which is bigger, 5/7 or 2/7?", "5/7", [["2/7", "Fewer pieces."], ["same", "Tops differ."]], o("More pieces.", "5/7."))],
    ["A whole", "When top and bottom match, it is one **whole**.", "Six sixths make one whole.",
      [E("A full circle.", "⭕", "Six of six.")],
      tf("8/8 is the same as one whole.", true, o("All.", "Yes."))],
  ],
  sum: ["Bigger top, more", "Same size pieces", "Full top is a whole"],
  mini: [
    mc("Which equals one whole?", "4/4", [["1/4", "One part."], ["3/4", "Not all."]], o("All four.", "4/4.")),
    mc("Which is smallest?", "1/9", [["5/9", "More pieces."], ["8/9", "Most."]], o("Fewest.", "1/9.")),
    tf("2/3 is more than 1/3.", true, o("2 > 1.", "Yes.")),
  ],
};

const use = {
  id: "use", kind: "use", title: "Fraction stories",
  words: { total: "All together.", story: "A problem told in words." },
  stops: [
    ["Read the story", "Read the **story**. Ask what it wants.", "Words like all together mean add. The **total** is the sum.",
      [X("Garden bed", "farm", ["Plant", "Two tenths have carrots.", [["🥕", 35, 55, "2/10"]]], ["More", "Five tenths have beans.", [["🫘", 65, 55, "5/10"]]], ["Total", "Seven tenths are planted.", [["🌱", 50, 55, "7/10"]]])],
      mc("2/10 carrots and 5/10 beans. Planted in all?", "7/10", [["3/10", "Add, not take."], ["7/20", "Bottom stays."]], o("2 + 5.", "7/10."))],
    ["What is left?", "Words like left or remain mean take away.", "A jug is full. Drink three quarters.",
      [E("A jug of lassi.", "🥛", "How much left?")],
      tf("A full jug minus 3/4 leaves 1/4.", true, o("4/4 − 3/4.", "Yes."))],
  ],
  sum: ["Find the keyword", "Add or take away", "Check the whole"],
  mini: [
    mc("\"How much is left?\" means...", "take away", [["add", "That is total."], ["times", "Not here."]], o("Left.", "take away.")),
    mc("1/6 done today and 3/6 tomorrow. Total?", "4/6", [["2/6", "Add them."], ["4/12", "Bottom stays."]], o("1 + 3.", "4/6.")),
    tf("A whole can be written 5/5.", true, o("All.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "maths-class-2-adding-and-comparing-fractions", subject: "maths", cls: 2, topic: 8, title: "Adding and Comparing Fractions", unit: "Fractions",
  summary: "Add, subtract and compare fractions with the same denominator.",
  objectives: ["Add fractions with the same denominator", "Subtract fractions", "Compare fractions", "Solve fraction stories"],
  can: ["I can add eighths", "I can take away", "I can compare", "I can solve stories"],
  real: "Sharing food uses adding and taking away parts.",
  std: [NC("3F4", "Add and subtract fractions with the same denominator within one whole"), NC("3F6", "Compare and order unit fractions, and fractions with the same denominators")],
  warm: [mc("Which is bigger, 1/2 or 1/4?", "1/2", [["1/4", "More parts, smaller."], ["same", "No."]], o("Last topic.", "1/2.")), mc("What is 1/3 of 12?", "4", [["3", "Share into 3."], ["6", "That is half."]], o("Share.", "4.")), tf("The bottom number counts the parts.", true, o("Yes.", "Yes."))],
  parts: [add, take, same, use],
  oak: { programme: "maths-primary-year-3", units: ["compare-and-order-unit-fractions"], lessons: ["add-fractions-with-the-same-denominator", "subtract-fractions"], words: ["numerator", "denominator", "whole"],
    mis: [["Children may add the denominators", ["q1", "q11"]], ["Children may think a bigger bottom means bigger", ["q9", "q10"]], ["Children may not know 4/4 is a whole", ["q12", "q22"]]] },
  clip: { title: "Ali's mango juice", caption: "Ali and Sara share a jug of juice.", backdrop: "home", scenes: [
    ["Jug.", "Ammi fills a jug of juice.", [["👩", 30, 55, "Ammi"], ["🥭", 65, 55]]],
    ["Marks.", "The jug has eight marks.", [["🥛", 50, 55, "8"]]],
    ["Ali.", "Ali drinks two eighths.", [["👦", 40, 55, "Ali"], ["🥤", 65, 55]]],
    ["Sara.", "Sara drinks three eighths.", [["👧", 40, 55, "Sara"], ["🥤", 65, 55]]],
    ["Add.", "They drank five eighths together.", [["➕", 50, 55]]],
    ["Left.", "Three eighths are left.", [["🥛", 50, 55, "3/8"]]],
    ["Abbu.", "They save the rest for Abbu.", [["👨", 50, 55, "Abbu"]]],
  ] },
  quiz: [
    Q("add", "recall", "a.fact", mc("When bottoms match, we add the...", "tops", [["bottoms", "They stay."], ["both", "No."]], o("Tops.", "tops.")), mc("The top number is the...", "numerator", [["denominator", "Bottom."], ["total", "Sum."]], o("Top.", "numerator."))),
    Q("take", "recall", "t.fact", mc("Subtract means...", "take away", [["add", "Put together."], ["copy", "No."]], o("Away.", "take away.")), mc("What remains is what is...", "left", [["added", "No."], ["doubled", "No."]], o("Remain.", "left."))),
    Q("same", "recall", "s.fact", mc("Six sixths equals...", "one whole", [["six wholes", "Too many."], ["one half", "No."]], o("All.", "whole.")), mc("To compare same bottoms, look at the...", "top", [["bottom", "Same."], ["colour", "No."]], o("Top.", "top."))),
    Q("use", "recall", "u.fact", mc("\"All together\" means...", "add", [["take away", "Opposite."], ["share", "Divide."]], o("Sum.", "add.")), mc("The sum is also called the...", "total", [["left", "Remainder."], ["half", "No."]], o("All.", "total."))),
    Q("add", "recall", "a.fact2", mc("The bottom number is the...", "denominator", [["numerator", "Top."], ["total", "Sum."]], o("Bottom.", "denominator.")), mc("1/9 + 1/9 is...", "2/9", [["2/18", "Bottom stays."], ["1/9", "Add both."]], o("1 + 1.", "2/9."))),
    Q("add", "reason", "r.bottom", mc("Why does the bottom stay the same when adding?", "the pieces are the same size", [["it is always 8", "No."], ["it cannot be read", "No."]], o("Size.", "Same pieces.")), mc("Sana says 1/4 + 1/4 = 2/8. What is wrong?", "the bottom should stay 4", [["the top should be 1", "1 + 1 is 2."], ["nothing", "It is wrong."]], o("Bottom.", "2/4."))),
    Q("take", "reason", "r.left", mc("A cake has 8 slices. 3 are eaten. What fraction is left?", "5/8", [["3/8", "Eaten part."], ["5/3", "Upside down."]], o("8 − 3.", "5/8.")), mc("Why is 7/7 − 2/7 equal to 5/7?", "seven pieces take away two", [["bottom takes away", "Bottom stays."], ["it doubles", "No."]], o("7 − 2.", "5/7."))),
    Q("same", "reason", "r.more", mc("Why is 4/5 bigger than 2/5?", "it has more of the same pieces", [["5 is big", "Both have 5."], ["4 is even", "No."]], o("More.", "Pieces.")), mc("Which is closer to a whole?", "7/8", [["1/8", "Tiny."], ["3/8", "Less."]], o("Near all.", "7/8."))),
    Q("same", "reason", "r.whole", mc("Why is 3/3 one whole?", "all the parts are there", [["3 is small", "No."], ["it is half", "No."]], o("All.", "Whole.")), mc("Can 9/9 pieces be bigger than 1 whole?", "no, they make exactly one", [["yes", "No."], ["only sometimes", "No."]], o("Exact.", "One."))),
    Q("use", "reason", "r.story", mc("Bilal ran 2/10 km, then 6/10 km. How far in all?", "8/10 km", [["4/10 km", "Add."], ["8/20 km", "Bottom stays."]], o("2 + 6.", "8/10.")), mc("A rope is 9/10 long. Cut 4/10. What is left?", "5/10", [["13/10", "Take away."], ["4/10", "That is cut."]], o("9 − 4.", "5/10."))),
    Q("add", "reason", "r.check", mc("Which gives exactly one whole?", "2/6 + 4/6", [["1/6 + 4/6", "Only 5/6."], ["3/6 + 1/6", "Only 4/6."]], o("Sum 6.", "whole.")), mc("What must be added to 3/8 to make a whole?", "5/8", [["3/8", "Gives 6/8."], ["8/8", "Too much."]], o("8 − 3.", "5/8."))),
    Q("add", "reason", "a.pick", ms("Which make 3/5? Pick two.", ["1/5 + 2/5", "4/5 − 1/5"], ["1/5 + 1/5", "5/5 − 1/5"], o("Work out.", "3/5.")), ms("Which make 1 whole? Pick two.", ["4/9 + 5/9", "7/7"], ["1/9 + 1/9", "2/7"], o("All.", "whole."))),
    Q("same", "reason", "s.pick", ms("Which are bigger than 2/6? Pick two.", ["3/6", "5/6"], ["1/6", "0/6"], o("Bigger tops.", "3, 5.")), ms("Which are smaller than 4/10? Pick two.", ["1/10", "3/10"], ["7/10", "9/10"], o("Smaller tops.", "1, 3."))),
    Q("use", "reason", "u.pick", ms("Which words mean add? Pick two.", ["all together", "total"], ["left", "remain"], o("Sum.", "two.")), ms("Which words mean take away? Pick two.", ["left", "remain"], ["total", "altogether"], o("Away.", "two."))),
    Q("add", "apply", "b.tf", tf("3/10 + 4/10 is 7/10.", true, o("3 + 4.", "Yes.")), tf("2/7 + 3/7 is 5/14.", false, o("Bottom stays.", "No."))),
    Q("take", "apply", "c.tf", tf("5/8 − 3/8 is 2/8.", true, o("5 − 3.", "Yes.")), tf("4/5 − 2/5 is 6/5.", false, o("Take away.", "No."))),
    Q("same", "apply", "d.tf", tf("6/8 is more than 3/8.", true, o("6 > 3.", "Yes.")), tf("1/5 is more than 4/5.", false, o("1 < 4.", "No."))),
    Q("add", "apply", "e.st", st("Type 2/9 + 5/9.", ["7/9"], o("2 + 5.", "7/9.")), st("Type 1/10 + 6/10.", ["7/10"], o("1 + 6.", "7/10."))),
    Q("take", "apply", "f.st", st("Type 7/8 − 4/8.", ["3/8"], o("7 − 4.", "3/8.")), st("Type 9/10 − 2/10.", ["7/10"], o("9 − 2.", "7/10."))),
    Q("same", "apply", "g.st", st("Type the fraction that is one part more than 3/8.", ["4/8"], o("3 + 1.", "4/8.")), st("Type the word for all the parts together.", ["whole", "one whole"], o("w...", "whole."))),
    Q("add", "apply", "h.fill", fill("Finish the adding.", "3/11 + 5/11 = {b1}/{b2}.", [["8", "2", "15"], ["11", "22", "8"]], o("3 + 5.", "8/11.")), fill("Finish the adding again.", "4/12 + 3/12 = {b1}/12.", [["7", "1", "12"]], o("4 + 3.", "7."))),
    Q("same", "apply", "i.fill", fill("Make a whole.", "{b1}/6 + 2/6 = 6/6.", [["4", "3", "8"]], o("6 − 2.", "4.")), fill("Make another whole.", "1/5 + {b1}/5 = 5/5.", [["4", "3", "5"]], o("5 − 1.", "4."))),
    Q("add", "apply", "j.match", mat("Match the sum.", [["1/7 + 2/7", "3/7"], ["2/7 + 3/7", "5/7"], ["3/7 + 3/7", "6/7"]], o("Add tops.", "Right pairs.")), mat("Match the difference.", [["5/6 − 1/6", "4/6"], ["5/6 − 3/6", "2/6"], ["6/6 − 1/6", "5/6"]], o("Take tops.", "Right pairs."))),
    Q("use", "apply", "k.match", mat("Match the story to the sign.", [["all together", "add"], ["left over", "take away"], ["which is more", "compare"]], o("Words.", "Right pairs.")), mat("Match the fraction to a name.", [["8/8", "whole"], ["4/8", "half"], ["2/8", "quarter"]], o("Eighths.", "Right pairs."))),
    Q("same", "apply", "l.order", ord("Order from smallest.", ["1/8", "4/8", "7/8"], o("Smallest top.", "Right order.")), ord("Order from biggest.", ["6/7", "4/7", "1/7"], o("Biggest top.", "Right order."))),
    Q("take", "apply", "m.order", ord("Order the story steps.", ["Read the story", "Choose add or take", "Work it out"], o("Read first.", "Right order.")), ord("Order by answer, smallest first.", ["3/9 − 2/9", "5/9 − 1/9", "9/9 − 2/9"], o("1, 4, 7.", "Right order."))),
    Q("same", "apply", "n.hot", hot("Tap the biggest.", [["🟦", "2/5", 25, 50], ["🟦", "4/5", 50, 50], ["🟦", "1/5", 75, 50]], ["4/5"], { ...o("4 parts.", "4/5."), labels: true }), hot("Tap the whole.", [["🟦", "3/4", 25, 50], ["🟦", "4/4", 75, 50]], ["4/4"], { ...o("All.", "4/4."), labels: true })),
    Q("add", "apply", "o.hot", hot("Tap the sum equal to 5/8.", [["➕", "2/8 + 3/8", 25, 50], ["➕", "2/8 + 2/8", 75, 50]], ["2/8 + 3/8"], { ...o("5.", "2+3."), labels: true }), hot("Tap the answer 2/6.", [["➖", "5/6 − 3/6", 25, 50], ["➖", "5/6 − 1/6", 75, 50]], ["5/6 − 3/6"], { ...o("5−3.", "2."), labels: true })),
    Q("add", "apply", "p.slider", sld("2/10 + 6/10. Slide to the top number.", { min: 0, max: 10, step: 1 }, 8, 0, o("2+6.", "8.")), sld("3/12 + 4/12. Slide to the top number.", { min: 0, max: 12, step: 1 }, 7, 0, o("3+4.", "7."))),
    Q("take", "apply", "q.slider", sld("9/9 − 5/9. Slide to the top number.", { min: 0, max: 9, step: 1 }, 4, 0, o("9−5.", "4.")), sld("8 slices, eat 5. Slide to slices left.", { min: 0, max: 8, step: 1 }, 3, 0, o("8−5.", "3."))),
  ],
})];
