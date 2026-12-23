// Class 5 Maths topic 9: multiplying fractions by whole numbers (England Year 5).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const groups = {
  id: "groups", kind: "learn", title: "Repeated addition",
  words: { numerator: "The top number of a fraction.", denominator: "The bottom number of a fraction." },
  stops: [
    ["Groups of fractions", "Three lots of 1/4 is 3/4.", "You add the same fraction again and again.",
      [X("Adding quarters", "kitchen", ["One", "One quarter.", [["🍕", 50, 55, "1/4"]]], ["Two", "Two quarters.", [["🍕", 40, 55], ["🍕", 60, 55, "2/4"]]], ["Three", "Three quarters altogether.", [["🍕", 30, 55], ["🍕", 50, 55], ["🍕", 70, 55, "3/4"]]])],
      mc("What is 3 × 1/4?", "3/4", [["3/12", "Do not multiply the bottom."], ["4/3", "Swapped."]], o("Three lots.", "3/4."))],
    ["Top times number", "Multiply the **numerator**. Keep the **denominator**.", "2 × 2/5 means two lots of two fifths, so 4/5.",
      [E("Only the top grows.", "🔼", "Numerator times.")],
      tf("The denominator stays the same.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Repeated adding", "Multiply the top", "Keep the bottom"],
  mini: [
    mc("2 × 1/5 equals...", "2/5", [["2/10", "Bottom stays."], ["1/10", "No."]], o("Top.", "2/5.")),
    mc("Which number do we multiply?", "the numerator", [["the denominator", "No."], ["both", "That keeps the value."]], o("Top.", "Numerator.")),
    tf("4 × 1/4 makes one whole.", true, o("Yes.", "Yes.")),
  ],
};

const mixed = {
  id: "mixed", kind: "try", title: "More than a whole",
  words: { "improper fraction": "A fraction with a top larger than the bottom.", "mixed number": "A whole number with a fraction." },
  stops: [
    ["Past one whole", "5 × 1/3 = 5/3, an **improper fraction**.", "That is one whole and two thirds, a **mixed number**.",
      [X("Cups of thirds", "kitchen", ["Three thirds", "Three thirds make one whole.", [["🥛", 40, 55, "3/3"]]], ["Two more", "Two thirds are left over.", [["🥛", 40, 55, "1"], ["🥛", 65, 55, "2/3"]]]),
       HANDS("Try it with a grown-up and a jug.", "Pour thirds", ["Measuring cup", "Water"], ["Pour one third five times.", "Count the whole cups.", "See the part left over."])],
      mc("5 × 1/3 as a mixed number is...", "1 2/3", [["1 1/3", "Count again."], ["2 1/3", "Too big."]], o("3/3 + 2/3.", "1 2/3."))],
    ["Convert", "7/4 is 1 3/4.", "Ask how many whole groups of four fit into seven.",
      [E("Seven quarters.", "🧀", "One whole and three quarters.")],
      tf("7/4 equals 1 3/4.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Top can be bigger", "Find the wholes", "Write the remainder"],
  mini: [
    mc("9/4 as a mixed number is...", "2 1/4", [["1 5/4", "Not finished."], ["4 1/2", "No."]], o("4+4+1.", "2 1/4.")),
    mc("A top bigger than the bottom is...", "improper", [["proper", "Smaller top."], ["unit", "Top is 1."]], o("Big top.", "Improper.")),
    tf("3/3 equals one whole.", true, o("Yes.", "Yes.")),
  ],
};

const scale = {
  id: "scale", kind: "play", title: "Fraction of an amount",
  words: { of: "Means multiply when used with fractions.", simplify: "Write a fraction with smaller equal numbers." },
  stops: [
    ["Of means share", "1/4 **of** 20 is 5.", "Share 20 into 4 equal parts and take one.",
      [X("Twenty dates", "kitchen", ["All", "Twenty dates.", [["🌴", 50, 45, "20"]]], ["Share", "Four equal groups.", [["🥣", 25, 65, "5"], ["🥣", 75, 65, "5"]]]),
       P(1, "Dates can be shared into equal groups.", "Dates ready to share."),
       GAME("Match the fraction questions.", "memory_match", "Fraction pairs", "Find the matching pairs.", ["🍕", "🍰", "🥛", "🧀", "🌴", "🍫"])],
      mc("What is 3/4 of 20?", "15", [["5", "That is one quarter."], ["12", "No."]], o("5×3.", "15."))],
    ["Tidy up", "**Simplify** 4/6 to 2/3.", "Divide top and bottom by the same number.",
      [E("Same amount, smaller numbers.", "✂️", "Simplest form.")],
      tf("4/6 and 2/3 are equal.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Of means times", "Divide then multiply", "Simplify last"],
  mini: [
    mc("1/5 of 30 is...", "6", [["5", "Divide 30 by 5."], ["25", "No."]], o("30÷5.", "6.")),
    mc("2/3 of 12 is...", "8", [["4", "One third only."], ["9", "No."]], o("4×2.", "8.")),
    tf("To find 1/2 of a number, divide by 2.", true, o("Yes.", "Yes.")),
  ],
};

const use = {
  id: "use", kind: "use", title: "Recipes and journeys",
  words: { recipe: "A list of steps and amounts for food.", total: "The whole amount altogether." },
  stops: [
    ["Bigger recipe", "A **recipe** needs 2/3 cup of milk. Make it 3 times.", "The **total** is 6/3, which is 2 cups.",
      [X("Triple the kheer", "kitchen", ["Once", "Two thirds of a cup.", [["🥣", 40, 55, "2/3"]]], ["Three times", "Two whole cups.", [["🥣", 30, 55], ["🥣", 50, 55], ["🥣", 70, 55, "2"]]])],
      mc("3 × 2/3 equals...", "2", [["1", "Too small."], ["3", "Too big."]], o("6/3.", "2."))],
    ["Trip", "Ali walks 3/4 km each day for 4 days.", "4 × 3/4 = 12/4, which is 3 km.",
      [E("Daily walk.", "🚶", "Three kilometres.")],
      tf("4 × 3/4 equals 3.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Scale recipes", "Add up journeys", "Check it makes sense"],
  mini: [
    mc("2 × 3/8 equals...", "6/8", [["6/16", "Bottom stays."], ["5/8", "No."]], o("2×3.", "6/8.")),
    mc("6/8 simplified is...", "3/4", [["2/3", "No."], ["1/2", "No."]], o("÷2.", "3/4.")),
    tf("3 × 1/2 is 1 1/2.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "maths-class-5-multiplying-fractions", subject: "maths", cls: 5, topic: 9, title: "Multiplying Fractions", unit: "Fractions",
  summary: "Multiply fractions by whole numbers, convert to mixed numbers and find fractions of amounts.",
  objectives: ["Multiply a fraction by a whole number", "Convert improper fractions", "Find fractions of amounts", "Simplify answers"],
  can: ["I can multiply the numerator", "I can write mixed numbers", "I can find a fraction of an amount", "I can simplify"],
  real: "Cooks scale recipes and walkers add up distances.",
  std: [NC("5F5", "Multiply proper fractions and mixed numbers by whole numbers, supported by materials and diagrams")],
  warm: [mc("1/2 + 1/2 is...", "1", [["2/4", "Same size parts."], ["1/4", "No."]], o("Whole.", "1.")), mc("Which equals 1/2?", "3/6", [["2/6", "One third."], ["3/4", "No."]], o("Half.", "3/6.")), tf("5/5 is one whole.", true, o("Yes.", "Yes."))],
  parts: [groups, mixed, scale, use],
  oak: { programme: "maths-primary-year-5", units: ["multiplying-fractions"], lessons: ["multiply-a-fraction-by-a-whole-number", "find-a-fraction-of-an-amount"], words: ["numerator", "denominator", "mixed number"],
    mis: [["Children may multiply both top and bottom", ["q1", "q6"]], ["Children may forget to convert improper fractions", ["q9", "q14"]], ["Children may divide by the numerator", ["q11", "q20"]]] },
  clip: { title: "Zara's kheer", caption: "Zara triples a family recipe.", backdrop: "kitchen", scenes: [
    ["Plan.", "Zara reads the recipe.", [["👧", 35, 55, "Zara"], ["📖", 60, 60]]],
    ["One batch.", "It needs two thirds of a cup.", [["🥛", 55, 55, "2/3"]]],
    ["Guests.", "Three families are coming.", [["👨‍👩‍👧", 55, 55]]],
    ["Triple.", "She multiplies by three.", [["✖️", 55, 45, "3"]]],
    ["Count.", "Six thirds of a cup.", [["🥛", 45, 55], ["🥛", 65, 55, "6/3"]]],
    ["Whole.", "That is two full cups.", [["✅", 55, 45]]],
    ["Enjoy.", "Everyone enjoys the kheer.", [["🥣", 45, 55], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("groups", "recall", "g.fact", mc("Which is 2 lots of 1/7?", "2/7", [["2/14", "Bottom stays."], ["1/14", "No."]], o("Top.", "2/7.")), mc("Which is 4 lots of 1/9?", "4/9", [["4/36", "Bottom stays."], ["1/36", "No."]], o("Top.", "4/9."))),
    Q("groups", "recall", "g.fact2", mc("The top number of a fraction is the...", "numerator", [["denominator", "Bottom."], ["total", "No."]], o("Top.", "Numerator.")), mc("The bottom number tells...", "how many equal parts make a whole", [["how many parts we have", "That is the top."], ["the answer", "No."]], o("Parts.", "Whole."))),
    Q("mixed", "recall", "m.fact", mc("Which is an improper fraction?", "8/5", [["3/5", "Proper."], ["1/5", "Proper."]], o("Big top.", "8/5.")), mc("Which is a mixed number?", "2 1/3", [["7/3", "Improper."], ["1/3", "Proper."]], o("Whole and part.", "2 1/3."))),
    Q("scale", "recall", "s.fact", mc("In '1/3 of 9', the word 'of' means...", "multiply", [["subtract", "No."], ["add", "No."]], o("Times.", "Multiply.")), mc("To simplify a fraction you divide...", "top and bottom by the same number", [["only the top", "Changes value."], ["only the bottom", "Changes value."]], o("Both.", "Both."))),
    Q("use", "recall", "u.fact", mc("A list of amounts and steps for food is a...", "recipe", [["route", "No."], ["record", "No."]], o("Cook.", "Recipe.")), mc("The whole amount altogether is the...", "total", [["half", "Part."], ["remainder", "Left over."]], o("All.", "Total."))),
    Q("groups", "reason", "r.bottom", mc("Why does the denominator stay the same?", "the size of each part does not change", [["the number gets smaller", "No."], ["it is always 10", "No."]], o("Size.", "Same size parts.")), mc("Sam says 3 × 1/5 = 3/15. What went wrong?", "they multiplied the bottom too", [["they added wrongly", "Look at bottom."], ["the answer is right", "No."]], o("Bottom.", "Do not multiply it."))),
    Q("groups", "reason", "r.whole", mc("Why does 6 × 1/6 equal 1?", "six sixths fill one whole", [["six is large", "No."], ["sixths are wholes", "No."]], o("All parts.", "Fill the whole.")), mc("Which gives exactly one whole?", "8 × 1/8", [["8 × 1/4", "That is 2."], ["4 × 1/8", "Half."]], o("All parts.", "8/8."))),
    Q("mixed", "reason", "r.conv", mc("Why is 11/4 more than 2?", "8 quarters are two wholes and 3 remain", [["11 is bigger than 4 only", "Explain."], ["quarters are wholes", "No."]], o("8/4.", "2 3/4.")), mc("Which is larger, 7/3 or 2?", "7/3", [["2", "6/3 is 2."], ["equal", "No."]], o("6/3.", "7/3."))),
    Q("scale", "reason", "r.of", mc("How do you find 2/5 of 25?", "divide by 5 then times 2", [["divide by 2 then times 5", "Swapped."], ["add 2 and 5", "No."]], o("Bottom first.", "5 then 2.")), mc("Which is bigger, 3/4 of 16 or 2/3 of 15?", "3/4 of 16", [["2/3 of 15", "10 only."], ["equal", "No."]], o("12 vs 10.", "12."))),
    Q("scale", "reason", "r.simp", mc("Why is 9/12 the same as 3/4?", "both parts divided by 3", [["both are odd", "No."], ["12 is even", "No."]], o("÷3.", "3/4.")), mc("Which cannot be simplified?", "5/7", [["5/10", "÷5."], ["6/9", "÷3."]], o("No shared factor.", "5/7."))),
    Q("use", "reason", "r.check", mc("Why check that 4 × 3/4 = 3 makes sense?", "3 is less than 4, as each day is under 1 km", [["3 is odd", "No."], ["4 is even", "No."]], o("Size.", "Under 4.")), mc("A recipe uses 1/2 cup. 10 batches use...", "5 cups", [["10 cups", "Each is half."], ["2 cups", "No."]], o("Half of 10.", "5."))),
    Q("groups", "reason", "g.pick", ms("Which equal 3/5? Pick two.", ["3 × 1/5", "1/5 + 1/5 + 1/5"], ["3 × 3/5", "1/15 × 3"], o("Three lots.", "Two.")), ms("Which equal one whole? Pick two.", ["5 × 1/5", "2 × 1/2"], ["5 × 1/10", "3 × 1/6"], o("All parts.", "Two."))),
    Q("mixed", "reason", "m.pick", ms("Which equal 2? Pick two.", ["8/4", "4 × 1/2"], ["5/2", "3/2"], o("Two wholes.", "Two.")), ms("Which are more than 1? Pick two.", ["5/4", "1 1/6"], ["3/4", "6/6"], o("Over.", "Two."))),
    Q("scale", "reason", "s.pick", ms("Which equal 6? Pick two.", ["1/2 of 12", "2/3 of 9"], ["1/4 of 16", "3/4 of 12"], o("Work each.", "Two.")), ms("Which equal 1/2? Pick two.", ["4/8", "5/10"], ["2/6", "3/8"], o("Halves.", "Two."))),
    Q("groups", "apply", "a.tf", tf("2 × 3/7 equals 6/7.", true, o("Yes.", "Yes.")), tf("2 × 3/7 equals 6/14.", false, o("Bottom stays.", "No."))),
    Q("mixed", "apply", "b.tf", tf("13/5 equals 2 3/5.", true, o("Yes.", "Yes.")), tf("10/3 equals 3 2/3.", false, o("3 1/3.", "No."))),
    Q("use", "apply", "c.tf", tf("5 × 2/5 equals 2.", true, o("Yes.", "Yes.")), tf("6 × 1/3 equals 3.", false, o("2.", "No."))),
    Q("scale", "apply", "d.st", st("Type 1/6 of 24.", ["4"], o("24÷6.", "4.")), st("Type 3/5 of 20.", ["12"], o("4×3.", "12."))),
    Q("mixed", "apply", "e.st", st("Type the mixed number for 9/2 (like 1 1/2).", ["4 1/2"], o("4 wholes.", "4 1/2.")), st("Type the mixed number for 11/5.", ["2 1/5"], o("10/5.", "2 1/5."))),
    Q("scale", "apply", "f.st", st("Type 6/10 in simplest form.", ["3/5"], o("÷2.", "3/5.")), st("Type 8/12 in simplest form.", ["2/3"], o("÷4.", "2/3."))),
    Q("groups", "apply", "g.fill", fill("Finish the calculation.", "3 × 2/7 = {b1}/{b2}.", [["6", "5", "2"], ["7", "21", "14"]], o("Top only.", "6/7.")), fill("Finish this one too.", "4 × 2/9 = {b1}/{b2}.", [["8", "6", "2"], ["9", "36", "4"]], o("Top only.", "8/9."))),
    Q("mixed", "apply", "h.fill", fill("Change to a mixed number.", "7/2 = {b1} and {b2}.", [["3", "2", "7"], ["1/2", "2/7", "1/7"]], o("6/2.", "3 1/2.")), fill("Convert this fraction.", "14/3 = {b1} and {b2}.", [["4", "5", "3"], ["2/3", "1/3", "2/14"]], o("12/3.", "4 2/3."))),
    Q("groups", "apply", "i.match", mat("Match the sum to the answer.", [["2 × 1/9", "2/9"], ["5 × 1/8", "5/8"], ["3 × 1/10", "3/10"]], o("Top.", "Right pairs.")), mat("Match the product.", [["4 × 1/6", "4/6"], ["2 × 2/7", "4/7"], ["3 × 2/5", "6/5"]], o("Top.", "Right pairs."))),
    Q("scale", "apply", "j.match", mat("Match the question to the answer.", [["1/2 of 14", "7"], ["1/3 of 18", "6"], ["1/4 of 32", "8"]], o("Divide.", "Right pairs.")), mat("Match the fraction of 40.", [["1/4 of 40", "10"], ["1/5 of 40", "8"], ["3/8 of 40", "15"]], o("Divide then times.", "Right pairs."))),
    Q("mixed", "apply", "k.order", ord("Order from smallest to biggest.", ["3/4", "1 1/4", "2 1/4"], o("Compare wholes.", "Right order.")), ord("Order these from smallest.", ["5/6", "7/6", "13/6"], o("Same bottom.", "Right order."))),
    Q("use", "apply", "l.order", ord("Order the steps for 2/3 of 12.", ["divide 12 by 3", "take 2 groups", "get 8"], o("Share first.", "Right order.")), ord("Order the steps for 3 × 3/8.", ["multiply top by 3", "keep the bottom", "write 9/8"], o("Top first.", "Right order."))),
    Q("scale", "apply", "m.hot", hot("Tap the answer to 1/2 of 10.", [["🍎", "5", 25, 50], ["🍎", "20", 75, 50]], ["5"], { ...o("Half.", "5."), labels: true }), hot("Tap the answer to 1/3 of 15.", [["🍎", "5", 25, 50], ["🍎", "45", 75, 50]], ["5"], { ...o("15÷3.", "5."), labels: true })),
    Q("mixed", "apply", "n.hot", hot("Tap the improper fraction.", [["🧀", "9/4", 25, 50], ["🧀", "1/4", 75, 50]], ["9/4"], { ...o("Big top.", "9/4."), labels: true }), hot("Tap the mixed number.", [["🧀", "1 3/4", 25, 50], ["🧀", "3/4", 75, 50]], ["1 3/4"], { ...o("Whole.", "1 3/4."), labels: true })),
    Q("use", "apply", "o.slider", sld("8 × 1/2 cups. Slide the whole cups.", { min: 0, max: 10, step: 1 }, 4, 0, o("Half of 8.", "4.")), sld("6 × 2/3 km. Slide the kilometres.", { min: 0, max: 10, step: 1 }, 4, 0, o("12/3.", "4."))),
    Q("scale", "apply", "p.slider", sld("Slide to 3/4 of 24.", { min: 0, max: 30, step: 1 }, 18, 0, o("6×3.", "18.")), sld("Slide to 2/5 of 35.", { min: 0, max: 30, step: 1 }, 14, 0, o("7×2.", "14."))),
  ],
})];
