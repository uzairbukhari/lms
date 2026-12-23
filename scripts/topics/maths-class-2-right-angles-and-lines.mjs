// Class 2 Maths topic 9: right angles, turns and lines (England Year 3).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const turns = {
  id: "turns", kind: "learn", title: "Turns and angles",
  words: { angle: "The amount of turn between two lines.", turn: "A movement around a point." },
  stops: [
    ["A turn", "An **angle** is an amount of **turn**.", "Open a door a little. That is a small angle.",
      [X("Turning", "classroom", ["Start", "The door is shut.", [["🚪", 50, 55]]], ["Little", "A small turn.", [["🚪", 45, 55], ["↪️", 65, 45]]], ["More", "A bigger turn.", [["🚪", 40, 55], ["🔄", 70, 45]]])],
      mc("What is an angle?", "an amount of turn", [["a kind of line", "Lines make it."], ["a colour", "No."]], o("Turn.", "Turn."))],
    ["Quarter turns", "Four quarter **turn**s make a full turn.", "Face the window. Turn four times. You are back.",
      [E("Spin in four steps.", "🔄", "Four quarters.")],
      tf("Four quarter turns make one full turn.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Angles are turns", "Quarter turns add up", "Four make a full turn"],
  mini: [
    mc("How many quarter turns make a half turn?", "2", [["1", "A quarter only."], ["4", "A full turn."]], o("Half.", "2.")),
    mc("A full turn brings you...", "back to the start", [["halfway", "No."], ["sideways", "No."]], o("Circle.", "Start.")),
    tf("An angle is about turning.", true, o("Yes.", "Yes.")),
  ],
};

const right = {
  id: "right", kind: "try", title: "Right angles",
  words: { "right angle": "A quarter turn, like the corner of a book." },
  stops: [
    ["Square corner", "A **right angle** is a quarter turn.", "Corners of books and tiles are right angles.",
      [X("Find the corner", "home", ["Book", "Look at a corner.", [["📕", 50, 55]]], ["Window", "Windows have square corners.", [["🪟", 50, 55]]]),
       HANDS("Make a right angle checker with paper.", "Folded corner", ["Scrap paper"], ["Fold the paper in half.", "Fold it in half again.", "Press flat.", "Fit the corner on a book."])],
      tf("The corner of a book is a right angle.", true, o("Yes.", "Yes."))],
    ["Bigger or smaller", "Some angles are smaller than a right angle.", "Some are bigger. Use your checker to compare.",
      [E("Slice of pizza.", "🍕", "Smaller."), P(1, "Square tiles have right angle corners.", "Square tiles.")],
      mc("A thin pizza slice has an angle that is...", "smaller than a right angle", [["exactly a right angle", "Too wide."], ["a full turn", "No."]], o("Thin.", "Smaller."))],
  ],
  sum: ["Right angle is square", "Check with paper", "Compare sizes"],
  mini: [
    mc("A right angle is a...", "quarter turn", [["half turn", "Bigger."], ["full turn", "Much bigger."]], o("Quarter.", "Quarter.")),
    mc("How many right angles does a square have?", "4", [["2", "Count corners."], ["1", "Count corners."]], o("Count.", "4.")),
    tf("All angles are right angles.", false, o("Some are bigger.", "No.")),
  ],
};

const lines = {
  id: "lines", kind: "play", title: "Kinds of lines",
  words: { horizontal: "Flat, going side to side.", vertical: "Straight up and down.", parallel: "Lines that never meet." },
  stops: [
    ["Flat and tall", "A **horizontal** line lies flat.", "A **vertical** line stands up.",
      [X("Lines around us", "town", ["Flat", "The road is flat.", [["🛣️", 50, 65]]], ["Tall", "The pole stands up.", [["🚩", 50, 45]]]),
       GAME("Match the line pictures.", "memory_match", "Line pairs", "Find the matching pairs.", ["➖", "🛣️", "📏", "🚪", "🪜", "🛤️"])],
      mc("Which line is vertical?", "a flagpole", [["a calm sea", "That is flat."], ["a table top", "Flat."]], o("Up.", "Pole."))],
    ["Never meeting", "**Parallel** lines stay the same distance apart.", "Train tracks run side by side.",
      [E("Rail tracks.", "🛤️", "Side by side.")],
      tf("Parallel lines never meet.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Horizontal is flat", "Vertical is tall", "Parallel never meet"],
  mini: [
    mc("The horizon of the sea is...", "horizontal", [["vertical", "That stands."], ["curly", "No."]], o("Flat.", "Flat.")),
    mc("Ladder sides are...", "parallel", [["crossing", "They do not cross."], ["round", "No."]], o("Apart.", "Parallel.")),
    tf("A vertical line goes up and down.", true, o("Yes.", "Yes.")),
  ],
};

const use = {
  id: "use", kind: "use", title: "Shapes and corners",
  words: { perpendicular: "Lines that meet at a right angle.", rectangle: "A shape with four right angles." },
  stops: [
    ["Meeting square", "**Perpendicular** lines meet at a right angle.", "A letter T has lines like this.",
      [X("Letters", "classroom", ["T", "Lines meet squarely.", [["✝️", 50, 55]]], ["L", "A corner too.", [["📐", 50, 55]]])],
      tf("The letter T has perpendicular lines.", true, o("Yes.", "Yes."))],
    ["Count corners", "A **rectangle** has four right angles.", "Doors, screens and books are rectangles.",
      [E("A rectangle door.", "🚪", "Four corners.")],
      mc("How many right angles has a rectangle?", "4", [["3", "Count."], ["2", "Count."]], o("Corners.", "4."))],
  ],
  sum: ["Perpendicular is square", "Rectangles have four", "Look around you"],
  mini: [
    mc("Lines meeting at a right angle are...", "perpendicular", [["parallel", "Never meet."], ["curved", "No."]], o("Square.", "Perpendicular.")),
    mc("A shape with four right angles is a...", "rectangle", [["triangle", "Three corners."], ["circle", "No corners."]], o("Four.", "Rectangle.")),
    tf("A circle has right angles.", false, o("No corners.", "No.")),
  ],
};

export const topics = [topic({
  slug: "maths-class-2-right-angles-and-lines", subject: "maths", cls: 2, topic: 9, title: "Right Angles and Lines", unit: "Geometry",
  summary: "Spot turns, right angles and horizontal, vertical, parallel and perpendicular lines.",
  objectives: ["See angles as turns", "Find right angles", "Name kinds of lines", "Count corners in shapes"],
  can: ["I can show quarter turns", "I can spot right angles", "I can name lines", "I can count right angles"],
  real: "Builders need square corners and straight lines.",
  std: [NC("3G3", "Identify horizontal and vertical lines and pairs of perpendicular and parallel lines"), NC("3G2", "Recognise angles as a description of a turn; identify right angles")],
  warm: [mc("How many sides has a square?", "4", [["3", "Triangle."], ["5", "Pentagon."]], o("Count.", "4.")), mc("Which is a flat shape?", "a square", [["a ball", "Solid."], ["a box", "Solid."]], o("Flat.", "Square.")), tf("A triangle has three corners.", true, o("Yes.", "Yes."))],
  parts: [turns, right, lines, use],
  oak: { programme: "maths-primary-year-3", units: ["right-angles"], lessons: ["right-angles-in-turns", "parallel-and-perpendicular-lines"], words: ["angle", "parallel", "perpendicular"],
    mis: [["Children may think a longer side makes a bigger angle", ["q6", "q7"]], ["Children may think right angles only face one way", ["q8", "q12"]], ["Children may mix up horizontal and vertical", ["q15", "q21"]]] },
  clip: { title: "Omar the corner finder", caption: "Omar looks for square corners at home.", backdrop: "home", scenes: [
    ["Start.", "Omar folds a paper corner.", [["👦", 35, 55, "Omar"], ["📄", 60, 60]]],
    ["Book.", "He tests a book corner.", [["📕", 55, 55]]],
    ["Fits.", "It fits perfectly.", [["✅", 55, 40]]],
    ["Window.", "He checks the window.", [["🪟", 55, 55]]],
    ["Pizza.", "A pizza slice is thinner.", [["🍕", 55, 55]]],
    ["Door.", "A door has four corners.", [["🚪", 55, 55]]],
    ["Done.", "Omar finds right angles everywhere.", [["😊", 45, 55], ["📐", 65, 60]]],
  ] },
  quiz: [
    Q("turns", "recall", "t.fact", mc("A turn that takes you back to the start is a...", "full turn", [["half turn", "Faces back."], ["quarter turn", "A side."]], o("All round.", "Full.")), mc("Two quarter turns make a...", "half turn", [["full turn", "Four."], ["no turn", "No."]], o("Half.", "Half."))),
    Q("right", "recall", "r.fact", mc("Which object has a right angle?", "a book corner", [["a ball", "Round."], ["a ring", "Round."]], o("Corner.", "Book.")), mc("A right angle is the same as...", "one quarter turn", [["three turns", "No."], ["one full turn", "No."]], o("Quarter.", "Quarter."))),
    Q("lines", "recall", "l.fact", mc("A line that stands up is...", "vertical", [["horizontal", "Flat."], ["curved", "No."]], o("Up.", "Vertical.")), mc("A line that lies flat is...", "horizontal", [["vertical", "Tall."], ["slanted", "Leaning."]], o("Flat.", "Horizontal."))),
    Q("lines", "recall", "l.fact2", mc("Lines that never meet are...", "parallel", [["perpendicular", "Meet."], ["crossed", "Meet."]], o("Apart.", "Parallel.")), mc("Lines meeting in a square corner are...", "perpendicular", [["parallel", "Never meet."], ["round", "No."]], o("Corner.", "Perpendicular."))),
    Q("use", "recall", "u.fact", mc("A shape with four right angles is called a...", "rectangle", [["oval", "Curved."], ["triangle", "Three."]], o("Four.", "Rectangle.")), mc("Which letter has a right angle?", "L", [["O", "Round."], ["C", "Curved."]], o("Corner.", "L."))),
    Q("turns", "reason", "r.back", mc("Why does a full turn finish facing the start?", "you go all the way round", [["you stop halfway", "No."], ["you walk forward", "No."]], o("Circle.", "All round.")), mc("You make two half turns. Where do you face?", "the start", [["the back", "One half."], ["the left", "A quarter."]], o("Two halves.", "Start."))),
    Q("turns", "reason", "r.size", mc("Which turn is bigger?", "a half turn", [["a quarter turn", "Smaller."], ["no turn", "Zero."]], o("More.", "Half.")), mc("Which is the smallest turn?", "a quarter turn", [["a full turn", "Biggest."], ["a half turn", "Bigger."]], o("Least.", "Quarter."))),
    Q("right", "reason", "r.check", mc("Why fold paper twice to check corners?", "it makes a square corner", [["it makes a circle", "No."], ["it becomes a triangle only", "No."]], o("Fold.", "Square.")), mc("Your checker leaves a gap at a corner. The angle is...", "not a right angle", [["always a right angle", "Gap."], ["a line", "No."]], o("Gap.", "Different."))),
    Q("right", "reason", "r.long", mc("Do longer sides make a bigger angle?", "no, only the turn matters", [["yes, always", "No."], ["only in squares", "No."]], o("Turn.", "Turn.")), mc("A small book and a big table have corners. Which angle is bigger?", "they are the same", [["the table", "Size of object."], ["the book", "No."]], o("Square.", "Same."))),
    Q("lines", "reason", "r.road", mc("Why are train tracks parallel?", "they stay the same distance apart", [["they cross often", "No."], ["they are curly", "No."]], o("Gap.", "Same.")), mc("Why is a floor horizontal?", "so things do not roll away", [["to look tall", "No."], ["to make corners", "No."]], o("Flat.", "Flat."))),
    Q("use", "reason", "r.wall", mc("Why should a wall be vertical?", "it stands safely upright", [["it can roll", "No."], ["it lies flat", "No."]], o("Up.", "Upright.")), mc("Wall and floor meet in a square corner. They are...", "perpendicular", [["parallel", "Never meet."], ["the same line", "No."]], o("Corner.", "Perpendicular."))),
    Q("right", "reason", "r.pick", ms("Which have right angles? Pick two.", ["a tile", "a book"], ["a ball", "a plate"], o("Corners.", "Tile, book.")), ms("Which turns are bigger than a quarter? Pick two.", ["a half turn", "a full turn"], ["no turn", "a tiny turn"], o("More.", "Half, full."))),
    Q("lines", "reason", "l.pick", ms("Which are vertical? Pick two.", ["a lamp post", "a tall tree"], ["the sea edge", "a table top"], o("Upright.", "Post, tree.")), ms("Which are horizontal? Pick two.", ["a shelf", "the floor"], ["a flagpole", "a door side"], o("Flat.", "Shelf, floor."))),
    Q("use", "reason", "u.pick", ms("Which shapes have four right angles? Pick two.", ["square", "rectangle"], ["circle", "triangle"], o("Four.", "Square, rectangle.")), ms("Which have no right angle? Pick two.", ["a circle", "an oval"], ["a square", "a door"], o("Round.", "Circle, oval."))),
    Q("turns", "apply", "a.tf", tf("A half turn is two quarter turns.", true, o("Yes.", "Yes.")), tf("A full turn is two quarter turns.", false, o("Four.", "No."))),
    Q("right", "apply", "b.tf", tf("A square has four right angles.", true, o("Yes.", "Yes.")), tf("A triangle always has three right angles.", false, o("No.", "No."))),
    Q("lines", "apply", "c.tf", tf("Sides of a ladder are parallel.", true, o("Yes.", "Yes.")), tf("Parallel lines cross at a right angle.", false, o("They never meet.", "No."))),
    Q("turns", "apply", "d.st", st("Type how many quarter turns make a full turn.", ["4", "four"], o("Four.", "4.")), st("Type the word for a turn measure: a...", ["angle"], o("a...", "angle."))),
    Q("lines", "apply", "e.st", st("Type the word for flat lines.", ["horizontal"], o("h...", "horizontal.")), st("Type the word for upright lines.", ["vertical"], o("v...", "vertical."))),
    Q("use", "apply", "f.st", st("Type how many right angles a rectangle has.", ["4", "four"], o("Count.", "4.")), st("Type the word for lines that never meet.", ["parallel"], o("p...", "parallel."))),
    Q("lines", "apply", "g.fill", fill("Finish the line facts.", "A {b1} line is flat and a {b2} line stands.", [["horizontal", "parallel", "curved"], ["vertical", "slanted", "round"]], o("Flat, up.", "horizontal, vertical.")), fill("Finish the lines sentence.", "{b1} lines never {b2}.", [["Parallel", "Curly", "Crossing"], ["meet", "stop", "bend"]], o("Never.", "Parallel, meet."))),
    Q("right", "apply", "h.fill", fill("Finish the angle fact.", "A right angle is a {b1} turn.", [["quarter", "full", "half"]], o("Quarter.", "quarter.")), fill("Finish the full turn fact.", "{b1} right angles make a full {b2}.", [["Four", "Two", "Six"], ["turn", "line", "box"]], o("All round.", "Four, turn."))),
    Q("turns", "apply", "i.match", mat("Match the turn to quarters.", [["quarter turn", "1 quarter"], ["half turn", "2 quarters"], ["full turn", "4 quarters"]], o("Count.", "Right pairs.")), mat("Match the word.", [["angle", "turn"], ["corner", "where sides meet"], ["square", "four sides"]], o("Words.", "Right pairs."))),
    Q("lines", "apply", "j.match", mat("Match the line word to picture.", [["horizontal", "a shelf"], ["vertical", "a pole"], ["parallel", "rail tracks"]], o("Look.", "Right pairs.")), mat("Match the meaning.", [["flat", "horizontal"], ["upright", "vertical"], ["square meeting", "perpendicular"]], o("Words.", "Right pairs."))),
    Q("turns", "apply", "k.order", ord("Order from smallest turn to biggest.", ["quarter turn", "half turn", "full turn"], o("Small first.", "Right order.")), ord("Order from biggest turn to smallest.", ["full turn", "half turn", "quarter turn"], o("Big first.", "Right order."))),
    Q("right", "apply", "l.order", ord("Order making the corner checker.", ["fold in half", "fold again", "press flat"], o("Fold first.", "Right order.")), ord("Order by number of right angles.", ["circle", "right triangle", "rectangle"], o("0, 1, 4.", "Right order."))),
    Q("lines", "apply", "m.hot", hot("Tap the vertical thing.", [["🚩", "flagpole", 25, 50], ["🛤️", "tracks", 75, 50]], ["flagpole"], { ...o("Up.", "flagpole."), labels: true }), hot("Tap the parallel thing.", [["🚩", "flagpole", 25, 50], ["🛤️", "tracks", 75, 50]], ["tracks"], { ...o("Side by side.", "tracks."), labels: true })),
    Q("use", "apply", "n.hot", hot("Tap the one with right angles.", [["🚪", "door", 25, 50], ["⚽", "ball", 75, 50]], ["door"], { ...o("Corners.", "door."), labels: true }), hot("Tap the round one.", [["🚪", "door", 25, 50], ["⚽", "ball", 75, 50]], ["ball"], { ...o("No corners.", "ball."), labels: true })),
    Q("turns", "apply", "o.slider", sld("Slide the quarter turns in a half turn.", { min: 0, max: 6, step: 1 }, 2, 0, o("Half.", "2.")), sld("Slide the quarter turns in a full turn.", { min: 0, max: 6, step: 1 }, 4, 0, o("All.", "4."))),
    Q("use", "apply", "p.slider", sld("Slide the right angles on a square.", { min: 0, max: 8, step: 1 }, 4, 0, o("Corners.", "4.")), sld("Two squares apart. Slide all their right angles.", { min: 0, max: 10, step: 1 }, 8, 0, o("4+4.", "8."))),
  ],
})];
