// Class 5 Maths topic 12: angles (England Year 5).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const types = {
  id: "types", kind: "learn", title: "Kinds of angle",
  words: { angle: "A measure of turn.", degree: "The unit for angles, written °.", "reflex angle": "More than 180° and less than 360°." },
  stops: [
    ["Turns", "An **angle** is a turn.", "A full turn is 360 **degree**s.",
      [X("Turning", "classroom", ["Quarter", "A quarter turn is ninety.", [["↻", 30, 50, "90°"]]], ["Half", "A half turn is one eighty.", [["➖", 70, 50, "180°"]]])],
      mc("How many degrees in a full turn?", "360", [["180", "Half."], ["90", "Quarter."]], o("Full.", "360."))],
    ["Names", "Acute is less than 90. Obtuse is 90 to 180.", "A **reflex angle** is bigger than 180.",
      [P(1, "A clock hand shows turning angles.", "A clock face.")],
      mc("An angle of 40° is...", "acute", [["obtuse", "Over 90."], ["reflex", "Over 180."]], o("Small.", "Acute."))],
  ],
  sum: ["Full turn 360°", "Acute, right, obtuse", "Reflex over 180°"],
  mini: [
    mc("A right angle measures...", "90°", [["45°", "Half."], ["180°", "Straight line."]], o("Corner.", "90.")),
    mc("An angle of 120° is...", "obtuse", [["acute", "Under 90."], ["reflex", "Over 180."]], o("Between.", "Obtuse.")),
    tf("A straight line makes 180°.", true, o("Yes.", "Yes.")),
  ],
};

const measure = {
  id: "measure", kind: "try", title: "Use a protractor",
  words: { protractor: "A tool for measuring angles.", vertex: "The point where two lines meet." },
  stops: [
    ["Line it up", "Put the **protractor** centre on the **vertex**.", "Line zero with one side.",
      [X("Set up", "classroom", ["Centre", "Centre on the corner.", [["📍", 35, 60]]], ["Zero", "Zero on one line.", [["0️⃣", 70, 60]]])],
      mc("Where does the protractor centre go?", "on the vertex", [["on the far end", "No."], ["anywhere", "No."]], o("Corner.", "Vertex."))],
    ["Read the scale", "Start at zero and follow that scale.", "Estimate first to choose the right numbers.",
      [HANDS("Measure with a grown-up.", "Angle hunt", ["Protractor", "Paper", "Ruler"], ["Draw three angles.", "Guess each size.", "Measure them.", "Compare guesses."]), E("A triangle ruler.", "📐", "Measure.")],
      tf("An acute angle should read under 90°.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Centre on vertex", "Zero on a line", "Estimate first"],
  mini: [
    mc("The point where lines meet is the...", "vertex", [["edge", "Side."], ["middle of line", "No."]], o("Corner.", "Vertex.")),
    mc("The tool for angles is a...", "protractor", [["compass needle", "Direction."], ["scale", "Mass."]], o("Measure.", "Protractor.")),
    tf("Estimate before you measure.", true, o("Yes.", "Yes.")),
  ],
};

const lines = {
  id: "lines", kind: "play", title: "Angles on lines",
  words: { supplementary: "Two angles adding to 180°.", "around a point": "All the angles make 360°." },
  stops: [
    ["On a line", "Angles on a straight line add to 180°.", "So 180 take away one gives the other.",
      [X("Straight", "classroom", ["Known", "One angle is one hundred and ten.", [["📐", 35, 55, "110°"]]], ["Find", "The other is seventy.", [["❓", 65, 55, "70°"]]]),
       GAME("Match angle ideas.", "memory_match", "Angle pairs", "Find the matching pairs.", ["📐", "➖", "↻", "📍", "🕒", "⭕"])],
      mc("Angles on a line: one is 130°. The other?", "50°", [["230°", "Too big."], ["60°", "Check."]], o("180−130.", "50."))],
    ["Around a point", "Angles **around a point** add to 360°.", "Three equal angles are 120° each.",
      [E("A full circle.", "⭕", "360.")],
      tf("Four right angles fill a point.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Line: 180°", "Point: 360°", "Subtract to find"],
  mini: [
    mc("Angles around a point total...", "360°", [["180°", "Line."], ["90°", "Corner."]], o("Full.", "360.")),
    mc("A line has 90° and...", "90°", [["180°", "Total."], ["45°", "No."]], o("180−90.", "90.")),
    tf("80° + 100° makes a straight line.", true, o("Yes.", "Yes.")),
  ],
};

const draw = {
  id: "draw", kind: "use", title: "Draw and solve",
  words: { accurate: "Very close to correct.", bisect: "Cut into two equal parts." },
  stops: [
    ["Draw one", "Draw a line, mark the vertex.", "Mark the degrees, then join.",
      [X("Draw", "classroom", ["Line", "Draw a base line.", [["➖", 30, 55]]], ["Mark", "Mark seventy degrees.", [["✏️", 55, 45]]], ["Join", "Join to the vertex.", [["📐", 80, 55]]])],
      mc("To draw 70° you should first...", "draw a base line", [["guess and stop", "No."], ["cut the paper", "No."]], o("Base.", "Line."))],
    ["Halves", "To **bisect** is to halve.", "Half of 90° is 45°.",
      [E("A pizza slice.", "🍕", "Equal slices.")],
      tf("Bisecting 120° gives two 60° angles.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Draw a base line", "Mark, then join", "Bisect means halve"],
  mini: [
    mc("To cut into two equal parts is to...", "bisect", [["bend", "No."], ["build", "No."]], o("Halve.", "Bisect.")),
    mc("Half of 180° is...", "90°", [["60°", "A third."], ["120°", "No."]], o("180÷2.", "90.")),
    tf("Careful measuring helps make drawings accurate.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "maths-class-5-measuring-angles", subject: "maths", cls: 5, topic: 12, title: "Measuring Angles", unit: "Geometry",
  summary: "Name angles, measure and draw them with a protractor and find missing angles on lines and points.",
  objectives: ["Classify angles", "Use a protractor", "Use 180° and 360°", "Draw accurate angles"],
  can: ["I can name angles", "I can measure in degrees", "I can find missing angles", "I can draw angles"],
  real: "Builders, designers and footballers all use angles.",
  std: [NC("5G4", "Know angles are measured in degrees and compare acute, obtuse and reflex angles"), NC("5G4b", "Draw given angles and measure them in degrees")],
  warm: [mc("180 − 70 = ?", "110", [["100", "No."], ["250", "No."]], o("Take.", "110.")), mc("A square corner is a...", "right angle", [["curve", "No."], ["reflex", "Over 180."]], o("Square.", "Right.")), tf("Two lines can meet at a point.", true, o("Yes.", "Yes."))],
  parts: [types, measure, lines, draw],
  oak: { programme: "maths-primary-year-5", units: ["angles-compare-name-estimate-and-measure-angles"], lessons: ["measure-angles-with-a-protractor"], words: ["acute", "obtuse", "protractor"],
    mis: [["Children may read the wrong protractor scale", ["q8", "q13"]], ["Children may judge angle size by line length", ["q6", "q11"]], ["Children may confuse 180 and 360 facts", ["q12", "q19"]]] },
  clip: { title: "Zara's angle hunt", caption: "Zara finds angles around school.", backdrop: "classroom", scenes: [
    ["Start.", "Zara looks for angles.", [["👧", 30, 55, "Zara"], ["📐", 65, 55]]],
    ["Door.", "The door opens ninety degrees.", [["🚪", 55, 55, "90°"]]],
    ["Clock.", "Three o'clock makes a right angle.", [["🕒", 55, 45]]],
    ["Scissors.", "Scissors make an acute angle.", [["✂️", 55, 55]]],
    ["Fan.", "A fan opens wide, obtuse.", [["🪭", 55, 50]]],
    ["Line.", "A straight ruler shows one eighty.", [["📏", 55, 55]]],
    ["Done.", "Zara lists all her angles.", [["📝", 45, 55], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("types", "recall", "t.fact", mc("Which is the unit for angles?", "degree", [["metre", "Length."], ["gram", "Mass."]], o("Turn.", "Degree.")), mc("An angle greater than 180° is...", "reflex", [["acute", "Small."], ["right", "90."]], o("Big.", "Reflex."))),
    Q("measure", "recall", "m.fact", mc("Which tool measures angles?", "protractor", [["thermometer", "Heat."], ["balance", "Mass."]], o("Half circle.", "Protractor.")), mc("The corner of an angle is the...", "vertex", [["base", "Side."], ["arc", "Curve."]], o("Corner.", "Vertex."))),
    Q("lines", "recall", "l.fact", mc("Angles on a straight line add to...", "180°", [["360°", "Point."], ["90°", "Corner."]], o("Half turn.", "180.")), mc("How many degrees meet around a point?", "360°", [["180°", "Line."], ["270°", "No."]], o("Full turn.", "360."))),
    Q("draw", "recall", "d.fact", mc("To halve an angle is to...", "bisect it", [["measure twice", "No."], ["rotate it", "No."]], o("Two halves.", "Bisect.")), mc("Very close to correct means...", "accurate", [["acute", "Angle."], ["absent", "No."]], o("Correct.", "Accurate."))),
    Q("types", "recall", "t.fact2", mc("A quarter turn is...", "90°", [["45°", "Eighth."], ["120°", "No."]], o("360÷4.", "90.")), mc("Three quarters of a turn is...", "270°", [["300°", "No."], ["200°", "No."]], o("3×90.", "270."))),
    Q("types", "reason", "r.name", mc("Why is 91° obtuse, not right?", "it is a bit more than 90°", [["it is a small number", "No."], ["it is reflex", "No."]], o("More than 90.", "Obtuse.")), mc("Lines are longer. Is the angle bigger?", "no, the turn decides", [["yes, always", "No."], ["only if straight", "No."]], o("Turn.", "Turn decides."))),
    Q("measure", "reason", "r.read", mc("The angle looks acute but you read 130°. What happened?", "you used the wrong scale", [["the protractor shrank", "No."], ["acute means over 90", "No."]], o("Other scale.", "Wrong scale.")), mc("Why estimate before measuring?", "to spot silly answers", [["to skip measuring", "No."], ["to make it longer", "No."]], o("Check.", "Check."))),
    Q("measure", "reason", "r.place", mc("Protractor centre is off the corner. Result?", "the reading will be wrong", [["it still works perfectly", "No."], ["the angle grows", "No."]], o("Centre.", "Wrong.")), mc("Why line zero along one side?", "to count from the start", [["to look neat only", "No."], ["to add 90", "No."]], o("Start.", "Zero."))),
    Q("lines", "reason", "r.miss", mc("Line: 45° and x. x is...", "135°", [["45°", "Not equal."], ["315°", "Point."]], o("180−45.", "135.")), mc("Point: 100°, 200° and x. x is...", "60°", [["80°", "No."], ["300°", "No."]], o("360−300.", "60."))),
    Q("lines", "reason", "r.equal", mc("Five equal angles round a point are...", "72° each", [["60° each", "Six."], ["90° each", "Four."]], o("360÷5.", "72.")), mc("Two equal angles on a line are...", "90° each", [["180° each", "Too big."], ["45° each", "Too small."]], o("180÷2.", "90."))),
    Q("draw", "reason", "r.draw", mc("Why mark a small dot at 70°?", "to show where the second line goes", [["for decoration", "No."], ["to make it 90", "No."]], o("Guide.", "Guide.")), mc("Which step comes after drawing the base line?", "place the protractor on the end", [["colour the page", "No."], ["erase the line", "No."]], o("Set.", "Place."))),
    Q("types", "reason", "t.pick", ms("Which are acute? Pick two.", ["20°", "80°"], ["100°", "200°"], o("Under 90.", "Two.")), ms("Which are reflex? Pick two.", ["200°", "350°"], ["90°", "150°"], o("Over 180.", "Two."))),
    Q("lines", "reason", "l.pick", ms("Which pairs make a straight line? Pick two.", ["100° and 80°", "90° and 90°"], ["100° and 100°", "30° and 30°"], o("180.", "Two.")), ms("Which make a full turn? Pick two.", ["200° and 160°", "four 90°"], ["180° and 90°", "three 90°"], o("360.", "Two."))),
    Q("measure", "reason", "m.pick", ms("Which help measure well? Pick two.", ["centre on vertex", "zero on a side"], ["guess the scale", "move the paper randomly"], o("Set up.", "Two.")), ms("Which are about protractors? Pick two.", ["they show degrees", "they have two scales"], ["they measure weight", "they tell time"], o("Tool.", "Two."))),
    Q("types", "apply", "a.tf", tf("An obtuse angle is between 90° and 180°.", true, o("Yes.", "Yes.")), tf("A reflex angle is under 90°.", false, o("Over 180.", "No."))),
    Q("measure", "apply", "b.tf", tf("A protractor's centre goes on the corner.", true, o("Yes.", "Yes.")), tf("You always read the outer numbers.", false, o("It depends.", "No."))),
    Q("draw", "apply", "c.tf", tf("A bisected right angle gives 45°.", true, o("Yes.", "Yes.")), tf("Half of 100° is 60°.", false, o("50.", "No."))),
    Q("types", "apply", "d.st", st("Type the degrees in a right angle.", ["90", "90°"], o("Corner.", "90.")), st("Type the degrees in a half turn.", ["180", "180°"], o("Line.", "180."))),
    Q("lines", "apply", "e.st", st("Line: one angle 65°. Type the other.", ["115", "115°"], o("180−65.", "115.")), st("Point: one angle 250°. Type the other.", ["110", "110°"], o("360−250.", "110."))),
    Q("draw", "apply", "f.st", st("Type half of 70°.", ["35", "35°"], o("÷2.", "35.")), st("Type double 45°.", ["90", "90°"], o("×2.", "90."))),
    Q("lines", "apply", "g.fill", fill("Finish the fact.", "Angles on a line add to {b1}; around a point to {b2}.", [["180°", "90°", "270°"], ["360°", "200°", "400°"]], o("Facts.", "180, 360.")), fill("Finish the sum.", "If one is 120°, the other on a line is {b1}, because 180 − 120 = {b2}.", [["60°", "70°", "80°"], ["60", "70", "300"]], o("Take.", "60 60."))),
    Q("types", "apply", "h.fill", fill("Finish the names.", "Under 90° is {b1}; over 180° is {b2}.", [["acute", "obtuse", "right"], ["reflex", "acute", "right"]], o("Names.", "acute reflex.")), fill("Finish this.", "A {b1} angle is 90°; between 90 and 180 is {b2}.", [["right", "reflex", "acute"], ["obtuse", "acute", "full"]], o("Names.", "right obtuse."))),
    Q("types", "apply", "i.match", mat("Match size to name.", [["30°", "acute"], ["150°", "obtuse"], ["300°", "reflex"]], o("Names.", "Right pairs.")), mat("Match turn to degrees.", [["quarter", "90°"], ["half", "180°"], ["full", "360°"]], o("Turns.", "Right pairs."))),
    Q("lines", "apply", "j.match", mat("Match pair on a line.", [["20°", "160°"], ["75°", "105°"], ["90°", "90°"]], o("180.", "Right pairs.")), mat("Match to the missing angle.", [["360 − 90", "270"], ["180 − 40", "140"], ["360 − 300", "60"]], o("Take.", "Right pairs."))),
    Q("measure", "apply", "k.order", ord("Order how to measure.", ["centre on vertex", "zero on a side", "read the scale"], o("Centre first.", "Right order.")), ord("Order angles smallest first.", ["35°", "95°", "210°"], o("Small first.", "Right order."))),
    Q("draw", "apply", "l.order", ord("Order drawing an angle.", ["draw base line", "mark degrees", "join to vertex"], o("Line first.", "Right order.")), ord("Order turns from smallest.", ["quarter turn", "half turn", "full turn"], o("Quarter first.", "Right order."))),
    Q("measure", "apply", "m.hot", hot("Tap the angle tool.", [["📐", "protractor set", 25, 50], ["⚖️", "scales", 75, 50]], ["protractor set"], { ...o("Angles.", "tool."), labels: true }), hot("Tap the right angle shape.", [["◻️", "square corner", 25, 50], ["⭕", "circle", 75, 50]], ["square corner"], { ...o("Square.", "corner."), labels: true })),
    Q("types", "apply", "n.hot", hot("Tap the acute angle clock time.", [["🕐", "one o'clock", 25, 50], ["🕕", "six o'clock", 75, 50]], ["one o'clock"], { ...o("30°.", "one."), labels: true }), hot("Tap the straight-angle time.", [["🕕", "six o'clock", 25, 50], ["🕐", "one o'clock", 75, 50]], ["six o'clock"], { ...o("180°.", "six."), labels: true })),
    Q("lines", "apply", "o.slider", sld("Line: one is 140°. Slide the other.", { min: 0, max: 180, step: 10 }, 40, 0, o("180−140.", "40.")), sld("Point: 3 equal angles. Slide one.", { min: 0, max: 180, step: 10 }, 120, 0, o("360÷3.", "120."))),
    Q("draw", "apply", "p.slider", sld("Bisect 80°. Slide one half.", { min: 0, max: 90, step: 5 }, 40, 0, o("80÷2.", "40.")), sld("Bisect 150°. Slide.", { min: 0, max: 90, step: 5 }, 75, 0, o("150÷2.", "75."))),
  ],
})];
