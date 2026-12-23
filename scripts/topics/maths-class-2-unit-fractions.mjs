// Class 2 Maths topic 7: unit fractions (England Year 3).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const equal = {
  id: "equal", kind: "learn", title: "Equal parts",
  words: { equal: "The same size.", fraction: "A part of a whole.", whole: "All of something." },
  stops: [
    ["Fair shares", "A **fraction** is a part of a **whole**.", "The parts must be **equal**. Then everyone gets a fair share.",
      [X("Cut a roti", "kitchen", ["Whole", "Here is one whole roti.", [["🫓", 50, 55]]], ["Two", "Cut it into two equal parts.", [["🫓", 35, 55], ["🫓", 65, 55]]], ["Fair", "Each part is one half.", [["🫓", 50, 55, "1/2"]]])],
      mc("Equal parts are...", "the same size", [["any size", "Sizes must match."], ["very different", "No."]], o("Fair.", "Same size."))],
    ["Name the parts", "Four equal parts make quarters.", "Three equal parts make thirds.",
      [E("Three equal slices.", "🍕", "Thirds."), P(1, "A pizza can be cut into equal slices.", "A pizza cut into slices.")],
      tf("Four equal parts are called quarters.", true, o("Four.", "Yes."))],
  ],
  sum: ["Parts of a whole", "Equal means same size", "Halves, thirds, quarters"],
  mini: [
    mc("How many halves make a whole?", "2", [["4", "That is quarters."], ["1", "One is half."]], o("Two.", "2.")),
    mc("A whole cut in three equal parts gives...", "thirds", [["halves", "That is two."], ["quarters", "That is four."]], o("Three.", "thirds.")),
    tf("Unequal pieces are not fair fractions.", true, o("Fair.", "Yes.")),
  ],
};

const unit = {
  id: "unit", kind: "try", title: "One part out of many",
  words: { "unit fraction": "One equal part of a whole.", numerator: "The top number.", denominator: "The bottom number." },
  stops: [
    ["Read the numbers", "In 1/4, the bottom says four equal parts.", "The **numerator** is 1. It counts our parts. The **denominator** counts all.",
      [X("Meet 1/4", "classroom", ["Cut", "Cut into four.", [["🟩", 40, 55], ["🟩", 60, 55]]], ["Take", "Take one part.", [["🟨", 50, 55, "1/4"]]])],
      mc("The bottom number in 1/5 shows...", "five equal parts", [["one part", "That is the top."], ["five wholes", "No."]], o("Bottom.", "5 parts."))],
    ["Fold and see", "A **unit fraction** has 1 on top.", "Fold paper and colour one part.",
      [E("A folded square.", "🟦", "One part coloured."), HANDS("Fold paper with a grown-up.", "Fraction folding", ["Square paper", "Crayons"], ["Fold in half.", "Colour one part.", "Fold another into quarters.", "Compare the parts."])],
      tf("1/6 is a unit fraction.", true, o("Top is 1.", "Yes."))],
  ],
  sum: ["Bottom counts parts", "Top counts taken", "Unit fractions have 1 on top"],
  mini: [
    mc("Which is a unit fraction?", "1/3", [["2/3", "Top is 2."], ["3/3", "That is a whole."]], o("Top is one.", "1/3.")),
    mc("The top number is the...", "numerator", [["denominator", "That is bottom."], ["divisor", "No."]], o("Top.", "numerator.")),
    tf("1/8 means one of eight equal parts.", true, o("Yes.", "Yes.")),
  ],
};

const compare = {
  id: "compare", kind: "play", title: "Which piece is bigger?",
  words: { compare: "Look at two things to see which is bigger.", smaller: "Less big." },
  stops: [
    ["More parts, smaller pieces", "With more cuts, each piece gets **smaller**.", "**Compare** a half and a quarter. The half is bigger.",
      [X("Share a cake", "home", ["Half", "Two share the cake.", [["🎂", 40, 55, "1/2"]]], ["Quarter", "Four share the cake.", [["🍰", 60, 55, "1/4"]]]),
       GAME("Match the fraction to its picture.", "memory_match", "Fraction pairs", "Find the matching pairs.", ["🍕", "🍰", "🫓", "🍎", "🥧", "🍫"])],
      mc("Which is bigger, 1/2 or 1/8?", "1/2", [["1/8", "Eight pieces are tiny."], ["same", "No."]], o("Fewer cuts.", "1/2."))],
    ["Order them", "Think how many pieces the whole has.", "One half is bigger than one third.",
      [E("Pieces in a row.", "🍫", "Big to small.")],
      tf("1/3 is bigger than 1/10.", true, o("Fewer parts.", "Yes."))],
  ],
  sum: ["More parts, smaller pieces", "Half beats quarter", "Compare the whole too"],
  mini: [
    mc("Which is smallest?", "1/10", [["1/2", "Biggest."], ["1/5", "Bigger than 1/10."]], o("Most parts.", "1/10.")),
    mc("Why is 1/8 small?", "the whole is cut into eight parts", [["eight is tiny", "It is the count of parts."], ["it is half", "No."]], o("Cuts.", "Eight.")),
    tf("1/4 is smaller than 1/2.", true, o("Yes.", "Yes.")),
  ],
};

const share = {
  id: "share", kind: "use", title: "Fraction of a set",
  words: { set: "A group of things.", share: "Split into equal groups." },
  stops: [
    ["Share a group", "To find 1/4 of 12, **share** into four.", "The **set** has 12. Each group gets 3.",
      [X("Share dates", "home", ["Twelve", "Twelve dates in a bowl.", [["🌴", 50, 55, "12"]]], ["Four", "Share among four plates.", [["🍽️", 25, 55], ["🍽️", 45, 55], ["🍽️", 65, 55], ["🍽️", 85, 55]]], ["Three", "Each plate gets three.", [["🌴", 50, 55, "3"]]])],
      mc("What is 1/2 of 10?", "5", [["2", "Share into two."], ["20", "That doubles."]], o("Two groups.", "5."))],
    ["Check it", "Add your groups to check.", "Four groups of 3 make 12 again.",
      [E("Four little piles.", "🟤", "3, 3, 3, 3.")],
      tf("1/3 of 9 is 3.", true, o("Three groups.", "Yes."))],
  ],
  sum: ["Share into groups", "Count one group", "Add to check"],
  mini: [
    mc("What is 1/5 of 15?", "3", [["5", "Count one group."], ["10", "Too many."]], o("Five groups.", "3.")),
    mc("1/4 of 8 sweets is...", "2", [["4", "That is half."], ["8", "That is all."]], o("Four groups.", "2.")),
    tf("A set is a group of things.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "maths-class-2-unit-fractions", subject: "maths", cls: 2, topic: 7, title: "Unit Fractions", unit: "Fractions",
  summary: "Share into equal parts, read unit fractions, compare them and find a fraction of a group.",
  objectives: ["Make equal parts", "Read unit fractions", "Compare unit fractions", "Find a fraction of a set"],
  can: ["I can make equal parts", "I can read 1/4", "I can compare pieces", "I can share a set"],
  real: "We share food, time and money in fractions.",
  std: [NC("3F1", "Recognise and use fractions as numbers with small denominators"), NC("3F2", "Recognise, find and write fractions of a discrete set of objects")],
  warm: [mc("A square has sides of 2 cm. Perimeter?", "8 cm", [["4 cm", "Four sides."], ["6 cm", "Four sides."]], o("Last topic.", "8 cm.")), mc("Share 6 into 2 groups. Each gets...", "3", [["2", "Count again."], ["4", "Too many."]], o("Halve.", "3.")), tf("Equal means same size.", true, o("Yes.", "Yes."))],
  parts: [equal, unit, compare, share],
  oak: { programme: "maths-primary-year-3", units: ["unit-fractions-as-part-of-a-whole"], lessons: ["identify-equal-parts-of-a-whole", "compare-unit-fractions"], words: ["equal", "fraction", "whole"],
    mis: [["Children may call unequal parts fractions", ["q1", "q15"]], ["Children may think 1/8 is bigger than 1/2", ["q8", "q9"]], ["Children may mix the top and bottom numbers", ["q2", "q11"]]] },
  clip: { title: "Zainab shares a cake", caption: "Zainab cuts a cake fairly.", backdrop: "kitchen", scenes: [
    ["Cake.", "Ammi baked a round cake.", [["👩", 30, 55, "Ammi"], ["🎂", 65, 55]]],
    ["Four.", "Four people want to share.", [["👧", 30, 55], ["👧", 50, 55], ["👦", 70, 55]]],
    ["Cut.", "Zainab cuts it in half.", [["🔪", 50, 40], ["🎂", 50, 65]]],
    ["Again.", "Then she cuts each half.", [["🍰", 40, 55], ["🍰", 60, 55]]],
    ["Quarter.", "Each piece is one quarter.", [["🍰", 50, 55, "1/4"]]],
    ["Fair.", "Everyone gets the same size.", [["😊", 50, 55]]],
    ["Yum.", "They all enjoy the cake.", [["🎉", 50, 40]]],
  ] },
  quiz: [
    Q("equal", "recall", "e.fact", mc("A part of a whole is called a...", "fraction", [["total", "No."], ["sum", "Adding."]], o("Part.", "fraction.")), mc("Parts in a fraction must be...", "equal", [["colourful", "No."], ["bigger", "No."]], o("Fair.", "equal."))),
    Q("unit", "recall", "u.fact", mc("The bottom number is the...", "denominator", [["numerator", "Top."], ["sum", "No."]], o("Bottom.", "denominator.")), mc("A unit fraction has which top number?", "1", [["2", "Not a unit fraction."], ["0", "No."]], o("One.", "1."))),
    Q("compare", "recall", "c.fact", mc("Which is bigger?", "1/2", [["1/5", "More parts, smaller."], ["1/6", "Smaller."]], o("Half.", "1/2.")), mc("More equal parts make each piece...", "smaller", [["bigger", "The opposite."], ["the same", "No."]], o("Cuts.", "smaller."))),
    Q("share", "recall", "s.fact", mc("A group of things is a...", "set", [["slice", "A piece."], ["sum", "No."]], o("Group.", "set.")), mc("To find 1/3 of a set, share into...", "3 groups", [["2 groups", "That is halves."], ["4 groups", "Quarters."]], o("Bottom.", "3."))),
    Q("equal", "recall", "e.fact2", mc("A half is one of how many equal parts?", "two", [["three", "That is a third."], ["four", "Quarter."]], o("Half.", "two.")), mc("A quarter is one of how many equal parts?", "four", [["two", "Half."], ["three", "Third."]], o("Quarter.", "four."))),
    Q("unit", "reason", "r.top", mc("Why does 1/6 have a 6 below?", "the whole is cut into 6 equal parts", [["6 parts are taken", "Only one taken."], ["it is six wholes", "No."]], o("Bottom.", "6 parts.")), mc("Ali takes 1 of 3 equal pieces. Which fraction?", "1/3", [["3/1", "Upside down."], ["1/4", "Three pieces."]], o("1 of 3.", "1/3."))),
    Q("compare", "reason", "r.big", mc("Sara says 1/9 is bigger than 1/3. Why wrong?", "nine pieces are smaller than three", [["nine is bigger so right", "Pieces get smaller."], ["they are equal", "No."]], o("Size.", "Smaller.")), mc("Which cake piece would you choose if hungry?", "1/2 of the cake", [["1/6 of the cake", "Smaller."], ["1/12 of the cake", "Tiny."]], o("Biggest.", "1/2."))),
    Q("equal", "reason", "r.fair", mc("A roti cut into unequal parts. Is each a quarter?", "no, the parts are not equal", [["yes, four pieces", "Size matters."], ["only if round", "No."]], o("Equal.", "No.")), mc("Why cut fairly?", "so everyone gets the same amount", [["so it is pretty", "Not the reason."], ["to make less food", "No."]], o("Same.", "Fair."))),
    Q("share", "reason", "r.set", mc("1/4 of 12 is 3. Which check works?", "3 + 3 + 3 + 3 = 12", [["3 + 4 = 12", "No."], ["12 - 4 = 3", "No."]], o("Four groups.", "Add them.")), mc("Is 1/2 of 8 the same as 1/4 of 16?", "yes, both are 4", [["no, 1/2 is bigger", "Depends on the whole."], ["yes, both are 8", "Both 4."]], o("Work both.", "4 and 4."))),
    Q("compare", "reason", "r.whole", mc("Half of a small cake or half of a big cake?", "the big one gives more", [["always the same", "Wholes differ."], ["small gives more", "No."]], o("Whole.", "Bigger whole.")), mc("Why compare wholes first?", "fractions depend on the size of the whole", [["to count colours", "No."], ["to make it harder", "No."]], o("Whole.", "Size."))),
    Q("unit", "reason", "r.write", mc("Which matches one part of eight?", "1/8", [["8/1", "Upside down."], ["8/8", "A whole."]], o("1 of 8.", "1/8.")), mc("What does 1/1 mean?", "the whole thing", [["nothing", "No."], ["half", "No."]], o("All.", "Whole."))),
    Q("equal", "reason", "e.pick", ms("Which give equal halves? Pick two.", ["cut a square down the middle", "split 6 apples as 3 and 3"], ["split 6 apples as 4 and 2", "cut a square near the edge"], o("Same.", "Two equal.")), ms("Which are quarters? Pick two.", ["one of 4 equal slices", "3 of 12 shared into 4"], ["one of 3 slices", "half a cake"], o("Four.", "Quarters."))),
    Q("compare", "reason", "c.pick", ms("Which are bigger than 1/4? Pick two.", ["1/2", "1/3"], ["1/5", "1/8"], o("Fewer parts.", "1/2, 1/3.")), ms("Which are smaller than 1/3? Pick two.", ["1/6", "1/10"], ["1/2", "1/1"], o("More parts.", "1/6, 1/10."))),
    Q("share", "reason", "s.pick", ms("Which equal 2? Pick two.", ["1/4 of 8", "1/5 of 10"], ["1/2 of 8", "1/3 of 9"], o("Work out.", "2.")), ms("Which equal 5? Pick two.", ["1/2 of 10", "1/3 of 15"], ["1/4 of 16", "1/5 of 20"], o("Work out.", "5."))),
    Q("equal", "apply", "a.tf", tf("A whole can be cut into ten equal parts.", true, o("Tenths.", "Yes.")), tf("Two different sized pieces are both halves.", false, o("Halves match.", "No."))),
    Q("unit", "apply", "b.tf", tf("1/5 has five equal parts in the whole.", true, o("Yes.", "Yes.")), tf("The top of 1/7 is 7.", false, o("Top is 1.", "No."))),
    Q("compare", "apply", "c.tf", tf("1/2 is bigger than 1/4.", true, o("Yes.", "Yes.")), tf("1/10 is bigger than 1/2.", false, o("Smaller.", "No."))),
    Q("unit", "apply", "d.st", st("Type the fraction: one part of four equal parts.", ["1/4"], o("1 over 4.", "1/4.")), st("Type the fraction: one part of six equal parts.", ["1/6"], o("1 over 6.", "1/6."))),
    Q("equal", "apply", "e.st", st("Type the word for two equal parts.", ["halves", "half"], o("h...", "halves.")), st("Type the word for three equal parts.", ["thirds", "third"], o("th...", "thirds."))),
    Q("share", "apply", "f.st", st("What is 1/3 of 12?", ["4"], o("Three groups.", "4.")), st("What is 1/5 of 20?", ["4"], o("Five groups.", "4."))),
    Q("unit", "apply", "g.fill", fill("Finish the fraction facts.", "In 1/8, the top is {b1} and the bottom is {b2}.", [["1", "8", "0"], ["8", "1", "2"]], o("Top, bottom.", "1 and 8.")), fill("Finish more fraction facts.", "In 1/3, there are {b1} equal parts and we take {b2}.", [["3", "1", "2"], ["1", "3", "0"]], o("Parts.", "3 and 1."))),
    Q("share", "apply", "h.fill", fill("Share the set.", "1/2 of 14 is {b1}.", [["7", "2", "12"]], o("Two groups.", "7.")), fill("Share another set.", "1/4 of 20 is {b1}.", [["5", "4", "16"]], o("Four groups.", "5."))),
    Q("compare", "apply", "i.match", mat("Match each fraction to its parts.", [["1/2", "two parts"], ["1/3", "three parts"], ["1/4", "four parts"]], o("Bottom.", "Right pairs.")), mat("Match the fraction of 12.", [["1/2", "6"], ["1/3", "4"], ["1/4", "3"]], o("Share.", "Right pairs."))),
    Q("share", "apply", "j.match", mat("Match the question to the answer.", [["1/2 of 16", "8"], ["1/4 of 16", "4"], ["1/8 of 16", "2"]], o("Share.", "Right pairs.")), mat("Match the number word to its meaning.", [["numerator", "top number"], ["denominator", "bottom number"], ["whole", "all of it"]], o("Words.", "Right pairs."))),
    Q("compare", "apply", "k.order", ord("Order from biggest.", ["1/2", "1/3", "1/6"], o("Fewer parts first.", "Right order.")), ord("Order from smallest.", ["1/10", "1/5", "1/2"], o("Most parts first.", "Right order."))),
    Q("share", "apply", "l.order", ord("Order the sharing steps.", ["Count the set", "Share into groups", "Count one group"], o("Count first.", "Right order.")), ord("Order by answer, smallest first.", ["1/8 of 16", "1/4 of 16", "1/2 of 16"], o("2, 4, 8.", "Right order."))),
    Q("unit", "apply", "m.hot", hot("Tap one quarter.", [["🟨", "1/4", 25, 50], ["🟨", "1/3", 50, 50], ["🟨", "1/2", 75, 50]], ["1/4"], { ...o("Four parts.", "1/4."), labels: true }), hot("Tap one third.", [["🟨", "1/4", 25, 50], ["🟨", "1/3", 50, 50], ["🟨", "1/2", 75, 50]], ["1/3"], { ...o("Three parts.", "1/3."), labels: true })),
    Q("equal", "apply", "n.hot", hot("Tap the equal cut.", [["🫓", "two same halves", 25, 50], ["🫓", "big and tiny", 75, 50]], ["two same halves"], { ...o("Same.", "Equal."), labels: true }), hot("Tap the unfair share.", [["🍎", "3 and 3", 25, 50], ["🍎", "5 and 1", 75, 50]], ["5 and 1"], { ...o("Unequal.", "5 and 1."), labels: true })),
    Q("share", "apply", "o.slider", sld("Slide to 1/2 of 18.", { min: 0, max: 20, step: 1 }, 9, 0, o("Two groups.", "9.")), sld("Slide to 1/3 of 18.", { min: 0, max: 20, step: 1 }, 6, 0, o("Three groups.", "6."))),
    Q("unit", "apply", "p.slider", sld("A square cut into quarters. Slide to the parts.", { min: 0, max: 10, step: 1 }, 4, 0, o("Four.", "4.")), sld("A stick cut into thirds. Slide to the parts.", { min: 0, max: 10, step: 1 }, 3, 0, o("Three.", "3."))),
  ],
})];
