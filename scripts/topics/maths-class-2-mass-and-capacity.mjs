// Class 2 Maths topic 11: mass and capacity (England Year 3).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const mass = {
  id: "mass", kind: "learn", title: "How heavy?",
  words: { mass: "How heavy something is.", gram: "A small unit of mass.", kilogram: "1000 grams." },
  stops: [
    ["Grams", "**Mass** tells how heavy.", "A paper clip is about one **gram**.",
      [X("Light things", "kitchen", ["Clip", "About one gram.", [["📎", 35, 55, "1 g"]]], ["Apple", "About one hundred grams.", [["🍎", 65, 55, "100 g"]]])],
      mc("Which unit suits a feather?", "grams", [["kilograms", "Too big."], ["litres", "For liquid."]], o("Small.", "Grams."))],
    ["Kilograms", "1000 grams make 1 **kilogram**.", "A bag of rice may be 1 kg.",
      [P(1, "Scales tell us how heavy food is.", "A weighing scale.")],
      mc("How many grams make 1 kilogram?", "1000", [["100", "Too few."], ["10", "Too few."]], o("kilo = 1000.", "1000."))],
  ],
  sum: ["Grams are small", "Kilograms are bigger", "1000 g is 1 kg"],
  mini: [
    mc("How heavy something is, is its...", "mass", [["length", "How long."], ["time", "No."]], o("Heavy.", "Mass.")),
    mc("Best unit for a sack of flour?", "kilograms", [["grams", "Too small."], ["minutes", "Time."]], o("Big.", "Kg.")),
    tf("A kilogram is heavier than a gram.", true, o("Yes.", "Yes.")),
  ],
};

const capacity = {
  id: "capacity", kind: "try", title: "How much liquid?",
  words: { capacity: "How much a container holds.", millilitre: "A tiny unit of liquid.", litre: "1000 millilitres." },
  stops: [
    ["Millilitres", "**Capacity** tells how much it holds.", "A spoon holds about 5 **millilitre**s.",
      [E("A spoon.", "🥄", "5 ml"),
       HANDS("Test with a grown-up.", "Pour and compare", ["A cup", "A bottle", "Water"], ["Fill the cup.", "Pour into the bottle.", "Count the cups.", "Say which holds more."])],
      mc("Which holds less?", "a spoon", [["a bucket", "Huge."], ["a bathtub", "Huge."]], o("Tiny.", "Spoon."))],
    ["Litres", "1000 millilitres make 1 **litre**.", "A big juice bottle may be 1 litre.",
      [X("Jugs", "kitchen", ["Half", "Five hundred millilitres.", [["🧃", 35, 55, "500 ml"]]], ["Full", "One litre.", [["🫗", 65, 55, "1 l"]]])],
      mc("How many millilitres make 1 litre?", "1000", [["100", "Too few."], ["50", "Too few."]], o("Like kg.", "1000."))],
  ],
  sum: ["ml are small", "Litres are bigger", "1000 ml is 1 l"],
  mini: [
    mc("How much a jug holds is its...", "capacity", [["mass", "Weight."], ["colour", "No."]], o("Holds.", "Capacity.")),
    mc("500 ml + 500 ml = ?", "1 litre", [["5 litres", "Too big."], ["100 ml", "Too small."]], o("1000 ml.", "1 l.")),
    tf("A bath holds more than a cup.", true, o("Yes.", "Yes.")),
  ],
};

const read = {
  id: "read", kind: "play", title: "Read the scale",
  words: { scale: "Marked lines used to measure.", interval: "The gap between two marks." },
  stops: [
    ["Count the gaps", "A **scale** has marks.", "Find what each **interval** is worth.",
      [X("Jug lines", "kitchen", ["Zero", "Start at zero.", [["0️⃣", 30, 75]]], ["Hundred", "Each mark is one hundred.", [["💯", 55, 50]]], ["Read", "Read the water line.", [["👀", 75, 30]]]),
       GAME("Match the measures.", "memory_match", "Measure pairs", "Find the matching pairs.", ["⚖️", "🥛", "🍎", "📎", "🧃", "🪣"])],
      mc("A jug has marks every 100 ml. Water is on the third mark. How much?", "300 ml", [["3 ml", "Each mark is 100."], ["30 ml", "Each mark is 100."]], o("3 × 100.", "300."))],
    ["Grams on a dial", "A dial scale works too.", "Count from zero to the needle.",
      [E("A dial.", "⏲️", "Read it.")],
      tf("Always check what each mark is worth.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Start at zero", "Find the interval", "Read carefully"],
  mini: [
    mc("The gap between marks is an...", "interval", [["inch", "A unit."], ["answer", "No."]], o("Gap.", "Interval.")),
    mc("Marks every 50 g. Needle on the second mark?", "100 g", [["2 g", "Each is 50."], ["50 g", "That is one mark."]], o("2 × 50.", "100.")),
    tf("Read a jug at eye level.", true, o("Yes.", "Yes.")),
  ],
};

const solve = {
  id: "solve", kind: "use", title: "Solve problems",
  words: { total: "All added together.", difference: "How much more one is than another." },
  stops: [
    ["Add masses", "Add to find a **total**.", "200 g plus 300 g is 500 g.",
      [X("Baking", "kitchen", ["Flour", "Two hundred grams.", [["🌾", 30, 55, "200 g"]]], ["Sugar", "Three hundred grams.", [["🍬", 55, 55, "300 g"]]], ["Total", "Five hundred grams.", [["🎂", 80, 55, "500 g"]]])],
      mc("400 g + 250 g = ?", "650 g", [["400 g", "Add both."], ["150 g", "That is the gap."]], o("400+250.", "650."))],
    ["Find the difference", "Take away to find the **difference**.", "1 litre take 400 ml is 600 ml.",
      [E("A jug.", "🫗", "Take away.")],
      tf("The difference of 900 g and 500 g is 400 g.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Add for totals", "Subtract for difference", "Keep units"],
  mini: [
    mc("All added together is the...", "total", [["half", "No."], ["edge", "No."]], o("Sum.", "Total.")),
    mc("800 ml − 300 ml = ?", "500 ml", [["1100 ml", "That adds."], ["300 ml", "No."]], o("800−300.", "500.")),
    tf("Units should match before adding.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "maths-class-2-mass-and-capacity", subject: "maths", cls: 2, topic: 11, title: "Mass and Capacity", unit: "Measurement",
  summary: "Weigh in grams and kilograms, measure liquid in millilitres and litres, read scales and solve problems.",
  objectives: ["Use g and kg", "Use ml and l", "Read scales", "Add and subtract measures"],
  can: ["I can choose a unit", "I can read a scale", "I can convert kg and g", "I can solve measure problems"],
  real: "Cooking and shopping need weights and amounts.",
  std: [NC("3M1", "Measure, compare, add and subtract: lengths, mass, volume and capacity")],
  warm: [mc("5 × 100 = ?", "500", [["105", "No."], ["50", "No."]], o("Hundreds.", "500.")), mc("Which is heavier?", "a bag of rice", [["a leaf", "Light."], ["a button", "Light."]], o("Weight.", "Rice.")), tf("A bottle can hold water.", true, o("Yes.", "Yes."))],
  parts: [mass, capacity, read, solve],
  oak: { programme: "maths-primary-year-3", units: ["measures-mass-and-capacity"], lessons: ["measuring-mass-in-grams"], words: ["mass", "capacity", "scale"],
    mis: [["Children may count marks as 1 each", ["q9", "q12"]], ["Children may mix up g and ml", ["q1", "q6"]], ["Children may think bigger objects are always heavier", ["q7", "q14"]]] },
  clip: { title: "Zara bakes a cake", caption: "Zara measures her ingredients.", backdrop: "kitchen", scenes: [
    ["Bowl.", "Zara wants to bake a cake.", [["👧", 30, 55, "Zara"], ["🥣", 65, 60]]],
    ["Flour.", "She weighs 200 grams of flour.", [["⚖️", 55, 55, "200 g"]]],
    ["Sugar.", "Then 100 grams of sugar.", [["🍬", 55, 55, "100 g"]]],
    ["Milk.", "She pours 250 millilitres of milk.", [["🥛", 55, 55, "250 ml"]]],
    ["Mix.", "She stirs it all together.", [["🥄", 55, 50]]],
    ["Bake.", "Into the oven it goes.", [["🔥", 55, 55]]],
    ["Yum.", "The cake smells lovely.", [["🎂", 50, 55], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("mass", "recall", "m.fact", mc("A small unit of mass is the...", "gram", [["litre", "Liquid."], ["metre", "Length."]], o("Weight.", "Gram.")), mc("1000 grams is called a...", "kilogram", [["millilitre", "Liquid."], ["kilometre", "Length."]], o("kilo.", "Kilogram."))),
    Q("capacity", "recall", "c.fact", mc("Which unit is for liquid?", "millilitre", [["gram", "Mass."], ["centimetre", "Length."]], o("Liquid.", "ml.")), mc("1000 ml is called a...", "litre", [["kilogram", "Mass."], ["metre", "Length."]], o("Liquid.", "Litre."))),
    Q("read", "recall", "s.fact", mc("Lines on a jug used to measure form a...", "scale", [["song", "No."], ["shelf", "No."]], o("Lines.", "Scale.")), mc("Zero on a scale means...", "nothing added", [["very heavy", "No."], ["one kilogram", "No."]], o("Start.", "None."))),
    Q("solve", "recall", "v.fact", mc("Which word means add up?", "total", [["difference", "Take away."], ["share", "Divide."]], o("Sum.", "Total.")), mc("How much more one is than another is the...", "difference", [["total", "Sum."], ["double", "Twice."]], o("Gap.", "Difference."))),
    Q("mass", "recall", "m.fact2", mc("Half of 1 kg is...", "500 g", [["100 g", "Too little."], ["50 g", "Too little."]], o("1000÷2.", "500.")), mc("2 kg is the same as...", "2000 g", [["200 g", "No."], ["20 g", "No."]], o("2×1000.", "2000."))),
    Q("mass", "reason", "r.units", mc("Why weigh a letter in grams?", "it is very light", [["it is very long", "No."], ["it is liquid", "No."]], o("Light.", "Grams.")), mc("Why weigh a child in kilograms?", "grams would give a huge number", [["kilograms are smaller", "No."], ["children are liquid", "No."]], o("Big.", "Kg."))),
    Q("mass", "reason", "r.big", mc("Which is heavier: 1 kg of feathers or 900 g of stones?", "the feathers", [["the stones", "900 is less."], ["the same", "No."]], o("1000 g.", "Feathers.")), mc("A big balloon and a small stone. Which is likely heavier?", "the stone", [["the balloon", "Full of air."], ["they must be equal", "No."]], o("Size tricks.", "Stone."))),
    Q("capacity", "reason", "r.shape", mc("A tall thin glass and a short wide one. How to compare?", "pour one into the other", [["look at height only", "No."], ["weigh the glasses", "No."]], o("Pour.", "Pour.")), mc("Three 200 ml cups fill a jug. Jug holds...", "600 ml", [["200 ml", "One cup."], ["300 ml", "No."]], o("3×200.", "600."))),
    Q("read", "reason", "r.read", mc("Marks every 100 g. Needle halfway between 200 and 300?", "250 g", [["205 g", "No."], ["230 g", "No."]], o("Half.", "250.")), mc("Scale counts 0, 250, 500. What is each interval?", "250", [["100", "No."], ["500", "No."]], o("Step.", "250."))),
    Q("solve", "reason", "r.solve", mc("A 1 litre bottle pours out 3 glasses of 200 ml. Left?", "400 ml", [["600 ml", "That was poured."], ["200 ml", "No."]], o("1000−600.", "400.")), mc("Two boxes of 350 g. Total?", "700 g", [["350 g", "One box."], ["600 g", "Check."]], o("350+350.", "700."))),
    Q("capacity", "reason", "r.half", mc("Which is more: half a litre or 400 ml?", "half a litre", [["400 ml", "Half is 500."], ["they are equal", "No."]], o("500.", "Half.")), mc("A cup holds 250 ml. How many cups in 1 litre?", "4", [["2", "That is 500."], ["10", "Too many."]], o("1000÷250.", "4."))),
    Q("mass", "reason", "m.pick", ms("Which would you weigh in kg? Pick two.", ["a suitcase", "a watermelon"], ["a paper clip", "a stamp"], o("Heavy.", "Two.")), ms("Which equal 1 kg? Pick two.", ["1000 g", "500 g + 500 g"], ["100 g", "10 g + 10 g"], o("1000.", "Two."))),
    Q("capacity", "reason", "c.pick", ms("Which equal 1 litre? Pick two.", ["1000 ml", "four lots of 250 ml"], ["100 ml", "two lots of 250 ml"], o("1000.", "Two.")), ms("Which are units of capacity? Pick two.", ["ml", "l"], ["g", "cm"], o("Liquid.", "Two."))),
    Q("solve", "reason", "v.pick", ms("Which make 800 g? Pick two.", ["500 g + 300 g", "1000 g − 200 g"], ["400 g + 200 g", "1000 g − 800 g"], o("800.", "Two.")), ms("Which make 600 ml? Pick two.", ["200 ml × 3", "1 l − 400 ml"], ["200 ml × 2", "1 l − 600 ml"], o("600.", "Two."))),
    Q("mass", "apply", "a.tf", tf("500 g is half a kilogram.", true, o("Yes.", "Yes.")), tf("10 g make 1 kg.", false, o("1000.", "No."))),
    Q("capacity", "apply", "b.tf", tf("A bucket holds more than a mug.", true, o("Yes.", "Yes.")), tf("A litre is smaller than a millilitre.", false, o("Bigger.", "No."))),
    Q("read", "apply", "c.tf", tf("Each mark on a scale can be more than 1.", true, o("Yes.", "Yes.")), tf("You should start reading at the top mark.", false, o("Zero.", "No."))),
    Q("mass", "apply", "d.st", st("Type how many grams are in 1 kg.", ["1000", "1000 g"], o("kilo.", "1000.")), st("Type how many kg make 3000 g.", ["3", "3 kg"], o("÷1000.", "3."))),
    Q("capacity", "apply", "e.st", st("Type how many ml are in 2 litres.", ["2000", "2000 ml"], o("×1000.", "2000.")), st("Type half a litre in ml.", ["500", "500 ml"], o("Half.", "500."))),
    Q("solve", "apply", "f.st", st("Type 300 g + 450 g in grams.", ["750", "750 g"], o("Add.", "750.")), st("Type 900 ml − 650 ml in ml.", ["250", "250 ml"], o("Take.", "250."))),
    Q("mass", "apply", "g.fill", fill("Finish the fact.", "1 {b1} is 1000 {b2}.", [["kilogram", "gram", "litre"], ["grams", "metres", "minutes"]], o("Mass.", "kilogram grams.")), fill("Finish this.", "{b1} g is half of {b2} kg.", [["500", "50", "5"], ["1", "10", "100"]], o("Half.", "500, 1."))),
    Q("capacity", "apply", "h.fill", fill("Finish the liquid fact.", "1 {b1} is 1000 {b2}.", [["litre", "gram", "metre"], ["millilitres", "kilograms", "seconds"]], o("Liquid.", "litre millilitres.")), fill("Finish this too.", "{b1} cups of 250 ml make {b2} litre.", [["4", "2", "10"], ["1", "4", "2"]], o("1000.", "4, 1."))),
    Q("mass", "apply", "i.match", mat("Match item to mass.", [["paper clip", "1 g"], ["apple", "100 g"], ["rice bag", "1 kg"]], o("Estimate.", "Right pairs.")), mat("Match same amounts.", [["1 kg", "1000 g"], ["2 kg", "2000 g"], ["½ kg", "500 g"]], o("×1000.", "Right pairs."))),
    Q("capacity", "apply", "j.match", mat("Match container to amount.", [["spoon", "5 ml"], ["mug", "250 ml"], ["bucket", "10 l"]], o("Estimate.", "Right pairs.")), mat("Match the same.", [["1 l", "1000 ml"], ["3 l", "3000 ml"], ["½ l", "500 ml"]], o("×1000.", "Right pairs."))),
    Q("solve", "apply", "k.order", ord("Order lightest to heaviest.", ["90 g", "500 g", "1 kg"], o("Small first.", "Right order.")), ord("Order smallest to biggest.", ["300 ml", "700 ml", "1 l"], o("Small first.", "Right order."))),
    Q("read", "apply", "l.order", ord("Order how to weigh.", ["set to zero", "add the food", "read the mass"], o("Zero first.", "Right order.")), ord("Order how to measure water.", ["stand the jug flat", "pour water", "read at eye level"], o("Flat first.", "Right order."))),
    Q("mass", "apply", "m.hot", hot("Tap what measures mass.", [["⚖️", "scales", 25, 50], ["📏", "ruler", 75, 50]], ["scales"], { ...o("Weigh.", "scales."), labels: true }), hot("Tap the heaviest.", [["🍉", "melon", 25, 50], ["🍇", "grape", 75, 50]], ["melon"], { ...o("Big.", "melon."), labels: true })),
    Q("capacity", "apply", "n.hot", hot("Tap what holds the most.", [["🥄", "spoon", 20, 50], ["🪣", "bucket", 75, 50]], ["bucket"], { ...o("Big.", "bucket."), labels: true }), hot("Tap what measures liquid.", [["🫗", "jug", 25, 50], ["🕒", "clock", 75, 50]], ["jug"], { ...o("Liquid.", "jug."), labels: true })),
    Q("read", "apply", "o.slider", sld("Marks every 100 ml. Fourth mark. Slide ml.", { min: 0, max: 1000, step: 100 }, 400, 0, o("4×100.", "400.")), sld("Marks every 50 g. Sixth mark. Slide g.", { min: 0, max: 500, step: 50 }, 300, 0, o("6×50.", "300."))),
    Q("solve", "apply", "p.slider", sld("200 g + 200 g + 300 g. Slide total.", { min: 0, max: 1000, step: 100 }, 700, 0, o("Add.", "700.")), sld("1 l minus 300 ml. Slide ml left.", { min: 0, max: 1000, step: 100 }, 700, 0, o("1000−300.", "700."))),
  ],
})];
