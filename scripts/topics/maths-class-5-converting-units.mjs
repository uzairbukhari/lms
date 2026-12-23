// Class 5 Maths topic 11: converting units (England Year 5).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const length = {
  id: "length", kind: "learn", title: "Length units",
  words: { convert: "Change into another unit without changing the amount.", metric: "Units based on tens, like metres and grams." },
  stops: [
    ["Small and big", "**Metric** units use tens, hundreds and thousands.", "100 cm make 1 m and 1000 m make 1 km.",
      [X("Stepping up", "map", ["mm", "Ten millimetres make a centimetre.", [["📏", 25, 55]]], ["cm", "A hundred centimetres make a metre.", [["📐", 50, 55]]], ["km", "A thousand metres make a kilometre.", [["🛣️", 75, 55]]])],
      mc("How many metres are in 1 km?", "1000", [["100", "That is cm in a metre."], ["10", "Too few."]], o("kilo.", "1000."))],
    ["Multiply or divide", "To smaller units, multiply.", "To bigger units, divide, so you can **convert**.",
      [P(1, "A ruler shows millimetres and centimetres.", "A ruler.")],
      mc("Convert 3 m to cm.", "300", [["30", "×100."], ["3000", "×100."]], o("×100.", "300."))],
  ],
  sum: ["mm, cm, m, km", "Smaller unit: multiply", "Bigger unit: divide"],
  mini: [
    mc("How many mm are in 1 cm?", "10", [["100", "No."], ["1000", "No."]], o("Ten.", "10.")),
    mc("450 cm in metres is...", "4.5", [["45", "÷100."], ["0.45", "÷100."]], o("÷100.", "4.5.")),
    tf("To go from km to m, multiply by 1000.", true, o("Yes.", "Yes.")),
  ],
};

const weigh = {
  id: "weigh", kind: "try", title: "Mass and capacity",
  words: { tonne: "1000 kilograms.", litre: "1000 millilitres." },
  stops: [
    ["Mass", "1000 g make 1 kg.", "1000 kg make 1 **tonne**.",
      [E("A lorry.", "🚚", "Tonnes."),
       HANDS("Explore with a grown-up.", "Kitchen convert", ["Packets", "Paper"], ["Find five packets.", "Write each mass.", "Change grams to kilograms.", "Order them."])],
      mc("2.5 kg in grams is...", "2500", [["25", "×1000."], ["250", "×1000."]], o("×1000.", "2500."))],
    ["Capacity", "1000 ml make 1 **litre**.", "Divide ml by 1000 for litres.",
      [X("Pouring", "kitchen", ["ml", "Fifteen hundred millilitres.", [["🥤", 35, 55]]], ["l", "One and a half litres.", [["🫗", 65, 55]]])],
      mc("1500 ml in litres is...", "1.5", [["15", "÷1000."], ["150", "÷1000."]], o("÷1000.", "1.5."))],
  ],
  sum: ["kg to g ×1000", "l to ml ×1000", "1 tonne is 1000 kg"],
  mini: [
    mc("How many kg are in a tonne?", "1000", [["100", "No."], ["10", "No."]], o("Thousand.", "1000.")),
    mc("0.5 litres in ml is...", "500", [["50", "×1000."], ["5", "×1000."]], o("×1000.", "500.")),
    tf("3000 g is 3 kg.", true, o("Yes.", "Yes.")),
  ],
};

const time = {
  id: "time", kind: "play", title: "Time units",
  words: { minute: "60 seconds.", leap: "A leap year has 366 days." },
  stops: [
    ["Not tens", "Time is not metric: 60 seconds make 1 **minute**.", "60 minutes make 1 hour.",
      [X("Clock time", "home", ["Sec", "Sixty seconds.", [["⏱️", 30, 55]]], ["Min", "Sixty minutes make an hour.", [["🕐", 55, 55]]], ["Day", "Twenty four hours make a day.", [["🌙", 80, 40]]]),
       GAME("Match the units.", "memory_match", "Unit pairs", "Find the matching pairs.", ["📏", "⚖️", "🫗", "⏱️", "📅", "🚗"])],
      mc("How many minutes are in 3 hours?", "180", [["300", "Time is in 60s."], ["30", "×60."]], o("3×60.", "180."))],
    ["Longer times", "A year has 365 days, a **leap** year 366.", "A week has 7 days.",
      [E("A calendar.", "📅", "Count days.")],
      tf("2 weeks is 14 days.", true, o("Yes.", "Yes."))],
  ],
  sum: ["60 s is 1 min", "60 min is 1 h", "24 h is 1 day"],
  mini: [
    mc("How many seconds in 5 minutes?", "300", [["500", "×60."], ["50", "×60."]], o("5×60.", "300.")),
    mc("150 minutes is...", "2 hours 30 minutes", [["1 hour 50 minutes", "Hours are 60."], ["15 hours", "No."]], o("120+30.", "2 h 30.")),
    tf("1 day is 24 hours.", true, o("Yes.", "Yes.")),
  ],
};

const imperial = {
  id: "imperial", kind: "use", title: "Imperial and problems",
  words: { imperial: "Older units such as inches, pounds and pints.", approximate: "About, not exact." },
  stops: [
    ["Old units", "**Imperial** units are still used.", "1 inch is about 2.5 cm.",
      [X("Old and new", "town", ["Inch", "About two and a half centimetres.", [["📏", 30, 55]]], ["Pound", "About four hundred and fifty grams.", [["⚖️", 55, 55]]], ["Pint", "About five hundred and seventy millilitres.", [["🥛", 80, 55]]])],
      mc("1 inch is about...", "2.5 cm", [["25 cm", "Too big."], ["0.25 cm", "Too small."]], o("About.", "2.5 cm."))],
    ["Choose units", "Convert to the same unit first.", "Then add or compare, using **approximate** values when needed.",
      [E("A shopping bag.", "🛍️", "Same units.")],
      tf("Compare amounts only after using the same unit.", true, o("Yes.", "Yes."))],
  ],
  sum: ["1 inch ≈ 2.5 cm", "1 lb ≈ 450 g", "Same units first"],
  mini: [
    mc("Which is an imperial unit?", "pound", [["kilogram", "Metric."], ["litre", "Metric."]], o("Old.", "Pound.")),
    mc("'About' or 'roughly' means...", "approximate", [["exact", "No."], ["empty", "No."]], o("About.", "Approximate.")),
    tf("1 m + 40 cm equals 140 cm.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "maths-class-5-converting-units", subject: "maths", cls: 5, topic: 11, title: "Converting Units", unit: "Measurement",
  summary: "Convert metric length, mass, capacity and time, and estimate common imperial units.",
  objectives: ["Convert metric units", "Use time facts", "Estimate imperial units", "Solve mixed problems"],
  can: ["I can convert length", "I can convert mass and capacity", "I can work with time", "I can use approximations"],
  real: "Recipes, travel and sport use many units.",
  std: [NC("5M1", "Convert between different units of metric measure"), NC("5M2", "Understand and use approximate equivalences between metric and imperial units")],
  warm: [mc("0.4 × 100 = ?", "40", [["4", "×100."], ["400", "×100."]], o("Shift 2.", "40.")), mc("3000 ÷ 1000 = ?", "3", [["30", "÷1000."], ["300", "÷1000."]], o("Shift 3.", "3.")), tf("1 m is longer than 1 cm.", true, o("Yes.", "Yes."))],
  parts: [length, weigh, time, imperial],
  oak: { programme: "maths-primary-year-5", units: ["converting-units"], lessons: ["convert-units-of-length"], words: ["convert", "metric", "imperial"],
    mis: [["Children may treat time as base 10", ["q7", "q14"]], ["Children may multiply when they should divide", ["q6", "q12"]], ["Children may add unlike units", ["q13", "q19"]]] },
  clip: { title: "Ali's fun run", caption: "Ali plans a charity run.", backdrop: "farm", scenes: [
    ["Plan.", "Ali plans a 3 kilometre run.", [["👦", 30, 60, "Ali"], ["🏃", 65, 55]]],
    ["Metres.", "That is 3000 metres.", [["📏", 55, 45, "3000 m"]]],
    ["Water.", "He packs 1.5 litres of water.", [["🫗", 55, 55, "1500 ml"]]],
    ["Bags.", "His snack weighs 250 grams.", [["🎒", 55, 55, "250 g"]]],
    ["Time.", "The run takes 25 minutes.", [["⏱️", 55, 45]]],
    ["Finish.", "He reaches the line.", [["🏁", 55, 55]]],
    ["Proud.", "He raised money for school.", [["🏅", 50, 45], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("length", "recall", "l.fact", mc("How many cm are in 1 m?", "100", [["10", "mm in a cm."], ["1000", "m in a km."]], o("cent.", "100.")), mc("Units based on tens are...", "metric", [["magic", "No."], ["medieval", "No."]], o("Tens.", "Metric."))),
    Q("weigh", "recall", "w.fact", mc("1000 kg is called a...", "tonne", [["ton of grams", "No."], ["metre", "Length."]], o("Heavy.", "Tonne.")), mc("How many ml are in 1 litre?", "1000", [["100", "No."], ["10", "No."]], o("milli.", "1000."))),
    Q("time", "recall", "t.fact", mc("How many seconds are in 1 minute?", "60", [["100", "Not metric."], ["24", "Hours in a day."]], o("Sixty.", "60.")), mc("How many days are in a leap year?", "366", [["365", "Normal year."], ["360", "No."]], o("Extra day.", "366."))),
    Q("imperial", "recall", "i.fact", mc("Which unit is imperial?", "inch", [["centimetre", "Metric."], ["gram", "Metric."]], o("Old.", "Inch.")), mc("Which means 'about'?", "approximately", [["exactly", "No."], ["never", "No."]], o("About.", "Approximately."))),
    Q("length", "recall", "l.fact2", mc("To change metres to cm you...", "multiply by 100", [["divide by 100", "Backwards."], ["add 100", "No."]], o("Smaller unit.", "×100.")), mc("To change g to kg you...", "divide by 1000", [["multiply by 1000", "Backwards."], ["subtract 1000", "No."]], o("Bigger unit.", "÷1000."))),
    Q("length", "reason", "r.way", mc("Why multiply for km to m?", "each km holds many metres", [["metres are bigger", "No."], ["km are smaller", "No."]], o("More of small unit.", "Many.")), mc("Which is longest?", "0.5 km", [["450 m", "0.5 km is 500."], ["4800 cm", "48 m."]], o("Compare in m.", "0.5 km."))),
    Q("time", "reason", "r.time", mc("Why can't you use ×100 for hours to minutes?", "an hour has 60 minutes", [["time is metric", "No."], ["minutes are bigger", "No."]], o("60.", "60.")), mc("1.5 hours is how many minutes?", "90", [["150", "Half of 60 is 30."], ["105", "No."]], o("60+30.", "90."))),
    Q("weigh", "reason", "r.mass", mc("A 0.75 kg cake in grams?", "750 g", [["75 g", "×1000."], ["7.5 g", "×1000."]], o("×1000.", "750.")), mc("Three 400 g tins in kg?", "1.2 kg", [["12 kg", "Divide."], ["0.12 kg", "No."]], o("1200÷1000.", "1.2."))),
    Q("weigh", "reason", "r.cap", mc("2 l of juice fills how many 250 ml glasses?", "8", [["4", "That is 1 l."], ["25", "No."]], o("2000÷250.", "8.")), mc("Which is more: 1.2 l or 1150 ml?", "1.2 l", [["1150 ml", "1200 is more."], ["same", "No."]], o("1200.", "1.2."))),
    Q("imperial", "reason", "r.imp", mc("A 12 inch ruler is about...", "30 cm", [["3 cm", "Too small."], ["300 cm", "Too big."]], o("12×2.5.", "30.")), mc("2 pounds is about...", "900 g", [["90 g", "Too small."], ["9000 g", "Too big."]], o("2×450.", "900."))),
    Q("imperial", "reason", "r.same", mc("Add 1.2 m and 35 cm in cm.", "155 cm", [["47 cm", "Units differ."], ["121 cm", "Check."]], o("120+35.", "155.")), mc("Why convert before adding?", "units must match", [["it is faster to guess", "No."], ["units disappear", "No."]], o("Same.", "Match."))),
    Q("length", "reason", "l.pick", ms("Which equal 1 m? Pick two.", ["100 cm", "1000 mm"], ["10 cm", "100 mm"], o("Metre.", "Two.")), ms("Which equal 3 km? Pick two.", ["3000 m", "1500 m + 1500 m"], ["300 m", "30 000 m"], o("3000.", "Two."))),
    Q("weigh", "reason", "w.pick", ms("Which equal 2 kg? Pick two.", ["2000 g", "4 × 500 g"], ["200 g", "3 × 500 g"], o("2000.", "Two.")), ms("Which equal 0.5 l? Pick two.", ["500 ml", "2 × 250 ml"], ["50 ml", "5 ml"], o("500.", "Two."))),
    Q("time", "reason", "t.pick", ms("Which equal 2 hours? Pick two.", ["120 minutes", "7200 seconds"], ["200 minutes", "720 seconds"], o("2h.", "Two.")), ms("Which equal 1 week? Pick two.", ["7 days", "168 hours"], ["10 days", "70 hours"], o("Week.", "Two."))),
    Q("length", "apply", "a.tf", tf("1 km is longer than 900 m.", true, o("Yes.", "Yes.")), tf("10 cm is longer than 1 m.", false, o("1 m is 100.", "No."))),
    Q("time", "apply", "b.tf", tf("90 minutes is an hour and a half.", true, o("Yes.", "Yes.")), tf("100 seconds is 1 minute.", false, o("60.", "No."))),
    Q("imperial", "apply", "c.tf", tf("A pint is a bit more than half a litre.", true, o("Yes.", "Yes.")), tf("1 inch is about 25 cm.", false, o("2.5.", "No."))),
    Q("length", "apply", "d.st", st("Type 7 m in cm.", ["700", "700 cm"], o("×100.", "700.")), st("Type 4500 m in km.", ["4.5", "4.5 km"], o("÷1000.", "4.5."))),
    Q("weigh", "apply", "e.st", st("Type 3.2 kg in grams.", ["3200", "3200 g"], o("×1000.", "3200.")), st("Type 6000 ml in litres.", ["6", "6 l"], o("÷1000.", "6."))),
    Q("time", "apply", "f.st", st("Type 4 hours in minutes.", ["240", "240 minutes"], o("×60.", "240.")), st("Type 180 seconds in minutes.", ["3", "3 minutes"], o("÷60.", "3."))),
    Q("weigh", "apply", "g.fill", fill("Finish the facts.", "1 kg = {b1} g and 1 tonne = {b2} kg.", [["1000", "100", "10"], ["1000", "100", "60"]], o("Thousand.", "1000 1000.")), fill("Finish these.", "2.5 l = {b1} ml and 750 ml = {b2} l.", [["2500", "250", "25"], ["0.75", "7.5", "75"]], o("×÷1000.", "2500 0.75."))),
    Q("time", "apply", "h.fill", fill("Finish the time facts.", "1 hour = {b1} minutes; 1 day = {b2} hours.", [["60", "100", "30"], ["24", "12", "10"]], o("Time.", "60 24.")), fill("Finish this.", "150 minutes = {b1} hours and {b2} minutes.", [["2", "1", "3"], ["30", "50", "20"]], o("120+30.", "2 30."))),
    Q("length", "apply", "i.match", mat("Match the same amount.", [["5 m", "500 cm"], ["5 km", "5000 m"], ["5 cm", "50 mm"]], o("Units.", "Right pairs.")), mat("Match object to unit.", [["pencil", "cm"], ["journey", "km"], ["ant", "mm"]], o("Size.", "Right pairs."))),
    Q("imperial", "apply", "j.match", mat("Match approximate equals.", [["1 inch", "2.5 cm"], ["1 lb", "450 g"], ["1 pint", "570 ml"]], o("About.", "Right pairs.")), mat("Match type to unit.", [["length", "mile"], ["mass", "stone"], ["capacity", "gallon"]], o("Imperial.", "Right pairs."))),
    Q("length", "apply", "k.order", ord("Order shortest to longest.", ["40 mm", "30 cm", "2 m"], o("Small first.", "Right order.")), ord("Order shortest to longest distance.", ["900 m", "1.2 km", "1500 m"], o("In metres.", "Right order."))),
    Q("weigh", "apply", "l.order", ord("Order lightest to heaviest.", ["800 g", "1.1 kg", "1500 g"], o("In grams.", "Right order.")), ord("Order smallest to largest.", ["90 ml", "0.5 l", "1 l"], o("In ml.", "Right order."))),
    Q("imperial", "apply", "m.hot", hot("Tap the metric unit.", [["📏", "centimetre", 25, 50], ["🪙", "inch", 75, 50]], ["centimetre"], { ...o("Metric.", "cm."), labels: true }), hot("Tap the longest unit.", [["🛣️", "kilometre", 25, 50], ["🐜", "millimetre", 75, 50]], ["kilometre"], { ...o("Big.", "km."), labels: true })),
    Q("weigh", "apply", "n.hot", hot("Tap the heaviest.", [["🚚", "1 tonne", 25, 50], ["🍎", "100 g", 75, 50]], ["1 tonne"], { ...o("1000 kg.", "tonne."), labels: true }), hot("Tap the longest time.", [["📅", "week", 25, 50], ["⏱️", "minute", 75, 50]], ["week"], { ...o("7 days.", "week."), labels: true })),
    Q("length", "apply", "o.slider", sld("Convert 0.6 m to cm. Slide.", { min: 0, max: 100, step: 10 }, 60, 0, o("×100.", "60.")), sld("2.5 cm in mm. Slide.", { min: 0, max: 50, step: 5 }, 25, 0, o("×10.", "25."))),
    Q("time", "apply", "p.slider", sld("Hours in 3 days. Slide.", { min: 0, max: 100, step: 1 }, 72, 0, o("3×24.", "72.")), sld("Minutes in 1.5 hours. Slide.", { min: 0, max: 120, step: 10 }, 90, 0, o("60+30.", "90."))),
  ],
})];
