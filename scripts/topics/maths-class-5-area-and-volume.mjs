// Class 5 Maths topic 7: area and volume (England Year 5).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const area = {
  id: "area", kind: "learn", title: "Area of rectangles",
  words: { area: "The amount of space inside a flat shape.", "square centimetre": "A square with 1 cm sides.", formula: "A rule written with symbols or words." },
  stops: [
    ["Count squares", "**Area** is the space inside a flat shape.", "We measure it in **square centimetre** units. A 4 by 3 rectangle holds 12.",
      [X("Tile a floor", "home", ["Row", "Four tiles in a row.", [["🟦", 30, 55], ["🟦", 40, 55], ["🟦", 50, 55], ["🟦", 60, 55]]], ["Rows", "Three rows of four.", [["🟦", 30, 40], ["🟦", 30, 55], ["🟦", 30, 70], ["🟦", 60, 55]]], ["Total", "Twelve tiles.", [["🔢", 50, 55, "12"]]])],
      mc("A rectangle is 5 cm by 2 cm. Area?", "10 cm²", [["14 cm", "That is perimeter."], ["7 cm²", "Multiply, do not add."]], o("Multiply.", "10."))],
    ["The formula", "The **formula** is length times width.", "A room 8 m by 6 m has area 48 square metres.",
      [E("A rectangle of squares.", "🧱", "L × W."), P(1, "Floor tiles make area easy to see.", "Square tiles on a floor.")],
      tf("Area of a square with side 4 cm is 16 cm².", true, o("4 × 4.", "Yes."))],
  ],
  sum: ["Area is space inside", "Count squares", "Length times width"],
  mini: [
    mc("Which unit suits area?", "cm²", [["cm", "That is length."], ["kg", "That is mass."]], o("Squared.", "cm².")),
    mc("A 9 by 9 square has area...", "81", [["36", "That is perimeter."], ["18", "That adds."]], o("9 × 9.", "81.")),
    tf("Area and perimeter are the same thing.", false, o("Inside or around.", "No.")),
  ],
};

const odd = {
  id: "odd", kind: "try", title: "Compound shapes",
  words: { "compound shape": "A shape made of simpler shapes joined together.", estimate: "A sensible rough answer." },
  stops: [
    ["Split it", "Cut a **compound shape** into rectangles.", "Find each area, then add them.",
      [X("Cut an L", "classroom", ["Shape", "An L shaped floor plan.", [["🟩", 35, 40], ["🟩", 35, 65], ["🟩", 55, 65]]], ["Split", "Two rectangles.", [["🟩", 35, 45], ["🟨", 55, 65]]], ["Add", "Sum the two areas.", [["➕", 50, 55]]])],
      mc("An L splits into areas 12 and 6. Total?", "18", [["6", "Add both."], ["72", "Do not multiply."]], o("Add.", "18."))],
    ["Estimate", "For curved shapes, **estimate** with squares.", "Count whole squares and pair up half squares.",
      [E("A leaf on squared paper.", "🍃", "About..."), HANDS("Draw shapes on squared paper with a grown-up.", "Area estimate", ["Squared paper", "Pencil"], ["Trace your hand.", "Count whole squares.", "Pair up halves.", "Write an estimate."])],
      tf("Estimates help with irregular shapes.", true, o("Rough.", "Yes."))],
  ],
  sum: ["Split into rectangles", "Add the areas", "Estimate curves with squares"],
  mini: [
    mc("First step for a compound shape?", "split it into rectangles", [["measure the weight", "No."], ["colour it", "Not needed."]], o("Split.", "Rectangles.")),
    mc("Areas 20 and 15 give total...", "35", [["5", "Add."], ["300", "Do not multiply."]], o("Add.", "35.")),
    tf("Half squares can be combined.", true, o("Two halves.", "Yes.")),
  ],
};

const volume = {
  id: "volume", kind: "play", title: "Volume of cuboids",
  words: { volume: "The amount of space a solid takes up.", cuboid: "A box shape with six rectangle faces.", "cubic centimetre": "A cube with 1 cm edges." },
  stops: [
    ["Stack cubes", "**Volume** counts **cubic centimetre** blocks in a **cuboid**.", "A layer of 3 by 2 has 6 cubes. Four layers make 24.",
      [X("Build a box", "classroom", ["Layer", "One layer of six.", [["🧊", 40, 65], ["🧊", 50, 65], ["🧊", 60, 65]]], ["More", "Four layers.", [["🧊", 50, 35], ["🧊", 50, 50], ["🧊", 50, 65]]], ["Total", "Twenty four cubes.", [["🔢", 50, 55, "24"]]]),
       GAME("Match the box pictures.", "memory_match", "Box pairs", "Find the matching pairs.", ["📦", "🧊", "🎁", "🧱", "🗄️", "📚"])],
      mc("A 3 by 2 by 4 cuboid has volume...", "24 cm³", [["9 cm³", "That adds."], ["24 cm²", "Volume is cubed."]], o("Multiply.", "24 cm³."))],
    ["Multiply three", "Volume is length × width × height.", "A cube with side 2 has volume 8.",
      [E("A small cube.", "🧊", "2 × 2 × 2.")],
      tf("A cube of side 3 cm has volume 27 cm³.", true, o("3×3×3.", "Yes."))],
  ],
  sum: ["Volume fills space", "Layers of cubes", "Multiply three lengths"],
  mini: [
    mc("Which unit suits volume?", "cm³", [["cm²", "Area."], ["cm", "Length."]], o("Cubed.", "cm³.")),
    mc("A cube of side 5 has volume...", "125", [["25", "That is area of a face."], ["15", "That adds."]], o("5×5×5.", "125.")),
    tf("Volume is about flat space only.", false, o("Solid.", "No.")),
  ],
};

const use = {
  id: "use", kind: "use", title: "Plan a garden",
  words: { capacity: "How much a container can hold.", litre: "A unit for measuring liquids." },
  stops: [
    ["Use it", "Area tells how much grass or paint you need.", "A garden 6 m by 5 m needs 30 square metres.",
      [X("Garden plan", "farm", ["Draw", "Draw the garden.", [["🟩", 50, 55, "6×5"]]], ["Buy", "Buy 30 square metres.", [["🌱", 50, 55, "30"]]])],
      mc("6 m by 5 m of grass. How much to buy?", "30 m²", [["22 m", "That is perimeter."], ["11 m²", "That adds."]], o("6 × 5.", "30."))],
    ["Containers", "**Capacity** is how much a container holds.", "A 10 cm cube holds one **litre**.",
      [E("A litre box.", "🧃", "1000 cm³.")],
      tf("1 litre is 1000 cubic centimetres.", true, o("10×10×10.", "Yes."))],
  ],
  sum: ["Area buys materials", "Volume fills containers", "Check the units"],
  mini: [
    mc("Which needs area?", "tiling a floor", [["filling a jug", "That is capacity."], ["weighing flour", "Mass."]], o("Flat.", "Tiling.")),
    mc("Which needs volume?", "filling a box with cubes", [["fencing", "Perimeter."], ["painting", "Area."]], o("Solid.", "Box.")),
    tf("Always write the units.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "maths-class-5-area-and-volume", subject: "maths", cls: 5, topic: 7, title: "Area and Volume", unit: "Measurement",
  summary: "Find the area of rectangles and compound shapes and the volume of cuboids.",
  objectives: ["Calculate area of rectangles", "Split compound shapes", "Estimate irregular areas", "Calculate volume of cuboids"],
  can: ["I can use length times width", "I can split an L shape", "I can find volume", "I can choose units"],
  real: "Builders tile floors and pack boxes using area and volume.",
  std: [NC("5M5", "Calculate and compare the area of rectangles and estimate the area of irregular shapes"), NC("5M7", "Estimate volume and capacity")],
  warm: [mc("What is 7 × 8?", "56", [["54", "7×8."], ["64", "8×8."]], o("Tables.", "56.")), mc("What is 84 ÷ 4?", "21", [["24", "Check 4×24."], ["12", "Too small."]], o("Last topic.", "21.")), tf("A rectangle has four right angles.", true, o("Yes.", "Yes."))],
  parts: [area, odd, volume, use],
  oak: { programme: "maths-primary-year-5", units: ["area"], lessons: ["calculate-area-of-rectangles", "volume-of-cuboids"], words: ["area", "volume", "cuboid"],
    mis: [["Pupils may add instead of multiplying for area", ["q6", "q20"]], ["Pupils may mix area and perimeter", ["q9", "q13"]], ["Pupils may forget cubic units", ["q22", "q24"]]] },
  clip: { title: "Hassan builds a box", caption: "Hassan packs cubes into a gift box.", backdrop: "home", scenes: [
    ["Gift.", "Hassan has a gift box.", [["👦", 30, 55, "Hassan"], ["🎁", 65, 55]]],
    ["Floor.", "Its floor is four by three.", [["🟦", 50, 65, "4x3"]]],
    ["Layer.", "Twelve cubes make one layer.", [["🧊", 40, 60], ["🧊", 60, 60]]],
    ["Height.", "The box is two layers tall.", [["📏", 50, 45]]],
    ["Total.", "Twenty four cubes fill it.", [["🔢", 50, 55, "24"]]],
    ["Sweet.", "He packs dates and sweets.", [["🍬", 50, 55]]],
    ["Give.", "He gives it to his neighbour.", [["👦", 35, 55], ["🤝", 65, 55]]],
  ] },
  quiz: [
    Q("area", "recall", "a.fact", mc("The space inside a flat shape is its...", "area", [["perimeter", "Round the edge."], ["volume", "Solid."]], o("Inside.", "area.")), mc("Area of a rectangle is length...", "times width", [["plus width", "Adds."], ["minus width", "No."]], o("×.", "times."))),
    Q("odd", "recall", "o.fact", mc("A shape made of simpler shapes is a...", "compound shape", [["cuboid", "A box."], ["circle", "No."]], o("Joined.", "compound.")), mc("A sensible rough answer is an...", "estimate", [["exact value", "No."], ["edge", "No."]], o("About.", "estimate."))),
    Q("volume", "recall", "v.fact", mc("Volume is measured in...", "cubic units", [["square units", "Area."], ["plain units", "Length."]], o("Cubed.", "cubic.")), mc("A box shape is a...", "cuboid", [["sphere", "Ball."], ["cone", "Point."]], o("Box.", "cuboid."))),
    Q("use", "recall", "u.fact", mc("How much a container holds is its...", "capacity", [["area", "Flat."], ["angle", "No."]], o("Holds.", "capacity.")), mc("A litre is how many cm³?", "1000", [["100", "Too small."], ["10", "Too small."]], o("Big.", "1000."))),
    Q("area", "recall", "a.fact2", mc("A square's area is side times...", "side", [["four", "That is perimeter."], ["two", "No."]], o("Twice.", "side.")), mc("A square with 1 m sides has area of one...", "square metre", [["metre", "Length."], ["cubic metre", "Volume."]], o("Flat.", "m²."))),
    Q("area", "reason", "r.mult", mc("Why multiply to find area?", "there are equal rows of squares", [["it gives perimeter", "No."], ["adding is banned", "No."]], o("Rows.", "Repeated addition.")), mc("A 6 by 4 and an 8 by 3 rectangle have...", "the same area", [["different areas", "Both 24."], ["different units only", "No."]], o("24 each.", "Same."))),
    Q("area", "reason", "r.per", mc("Two shapes have area 16. Must they have the same perimeter?", "no, shapes can differ", [["yes, always", "Check 4×4 and 2×8."], ["only if square", "No."]], o("Compare.", "16 and 20.")), mc("Which has the larger perimeter for area 12?", "1 by 12", [["3 by 4", "14."], ["2 by 6", "16."]], o("Long thin.", "26."))),
    Q("odd", "reason", "r.split", mc("Why split an L shape?", "rectangles are easy to measure", [["to change the area", "It stays."], ["to make it prettier", "No."]], o("Easier.", "Simple parts.")), mc("Does splitting differently give a different total?", "no, the area is the same", [["yes, always", "Same shape."], ["only for big shapes", "No."]], o("Same.", "Same."))),
    Q("odd", "reason", "r.curve", mc("How can you estimate a leaf's area?", "count squares and pair halves", [["weigh it", "Mass."], ["measure its colour", "No."]], o("Squares.", "Count.")), mc("Why is an estimate not exact?", "part squares are approximated", [["counting is wrong", "No."], ["squares move", "No."]], o("Halves.", "Approximate."))),
    Q("volume", "reason", "r.layer", mc("Why does volume use three numbers?", "length, width and height", [["colour, size, weight", "No."], ["area, perimeter, angle", "No."]], o("3-D.", "Three.")), mc("A cuboid doubles in height. Its volume...", "doubles", [["halves", "Opposite."], ["stays", "It grows."]], o("Layers.", "Doubles."))),
    Q("volume", "reason", "r.cube", mc("Why is a cube's volume side × side × side?", "all edges are equal", [["it has six colours", "No."], ["it is small", "No."]], o("Equal.", "All equal.")), mc("Which box holds more: 2×2×5 or 3×3×2?", "2×2×5", [["3×3×2", "18 is less than 20."], ["equal", "20 and 18."]], o("Work out.", "20."))),
    Q("use", "reason", "u.pick", ms("Which need area? Pick two.", ["carpeting a room", "painting a wall"], ["filling a tank", "fencing a field"], o("Surface.", "Carpet, paint.")), ms("Which need volume or capacity? Pick two.", ["filling a jug", "packing cubes"], ["tiling", "framing a picture"], o("Fill.", "Jug, pack."))),
    Q("area", "reason", "a.pick", ms("Which have area 24 cm²? Pick two.", ["6 by 4", "8 by 3"], ["12 by 4", "5 by 5"], o("Multiply.", "24.")), ms("Which have area 36 cm²? Pick two.", ["6 by 6", "4 by 9"], ["5 by 7", "3 by 9"], o("Multiply.", "36."))),
    Q("volume", "reason", "v.pick", ms("Which have volume 24? Pick two.", ["2×3×4", "1×4×6"], ["3×3×3", "2×2×5"], o("Multiply.", "24.")), ms("Which have volume 8? Pick two.", ["2×2×2", "1×1×8"], ["3×2×1", "4×4×1"], o("Multiply.", "8."))),
    Q("area", "apply", "b.tf", tf("A 7 by 5 rectangle has area 35.", true, o("Yes.", "Yes.")), tf("A 10 by 4 rectangle has area 28.", false, o("40.", "No."))),
    Q("odd", "apply", "c.tf", tf("Compound area is the sum of parts.", true, o("Add.", "Yes.")), tf("You multiply part areas to get the total.", false, o("Add.", "No."))),
    Q("volume", "apply", "d.tf", tf("A 1×1×1 cube has volume 1 cm³.", true, o("Yes.", "Yes.")), tf("Volume is measured in cm².", false, o("cm³.", "No."))),
    Q("area", "apply", "e.st", st("Type the area of a 9 m by 3 m room in m².", ["27"], o("×.", "27.")), st("Type the area of a 12 by 5 rectangle.", ["60"], o("×.", "60."))),
    Q("volume", "apply", "f.st", st("Type the volume of a 4×5×2 cuboid.", ["40"], o("×.", "40.")), st("Type the volume of a 6×2×3 cuboid.", ["36"], o("×.", "36."))),
    Q("odd", "apply", "g.st", st("Areas 24 and 18. Type the total.", ["42"], o("Add.", "42.")), st("A 10 by 8 shape with a 2 by 3 bite. Type the area left.", ["74"], o("80 − 6.", "74."))),
    Q("area", "apply", "h.fill", fill("Finish the area rule.", "Area = length {b1} width.", [["×", "+", "−"]], o("Times.", "×.")), fill("Finish the area unit.", "Area of a room is measured in {b1}.", [["m²", "m", "m³"]], o("Squared.", "m²."))),
    Q("volume", "apply", "i.fill", fill("Finish the volume rule.", "Volume = length × width × {b1}.", [["height", "weight", "angle"]], o("Third.", "height.")), fill("Finish the cube fact.", "A cube of side 4 has volume {b1}.", [["64", "16", "12"]], o("4×4×4.", "64."))),
    Q("area", "apply", "j.match", mat("Match rectangles to areas.", [["3 by 7", "21"], ["5 by 8", "40"], ["9 by 4", "36"]], o("×.", "Right pairs.")), mat("Match the measure to its unit.", [["perimeter", "cm"], ["area", "cm²"], ["volume", "cm³"]], o("Units.", "Right pairs."))),
    Q("volume", "apply", "k.match", mat("Match cuboids to volumes.", [["2×3×2", "12"], ["5×2×2", "20"], ["3×3×3", "27"]], o("×.", "Right pairs.")), mat("Match the shape to its description.", [["cube", "all edges equal"], ["cuboid", "box"], ["rectangle", "flat shape"]], o("Shapes.", "Right pairs."))),
    Q("odd", "apply", "l.order", ord("Order the compound area steps.", ["Split the shape", "Find each area", "Add them"], o("Split first.", "Right order.")), ord("Order by area, smallest first.", ["2 by 3", "4 by 4", "5 by 6"], o("6, 16, 30.", "Right order."))),
    Q("use", "apply", "m.order", ord("Order the floor job.", ["Measure the room", "Work out area", "Buy tiles"], o("Measure first.", "Right order.")), ord("Order by volume, smallest first.", ["cube side 2", "cube side 3", "cube side 4"], o("8, 27, 64.", "Right order."))),
    Q("area", "apply", "n.hot", hot("Tap the biggest area.", [["🟦", "5×5", 25, 50], ["🟦", "6×4", 50, 50], ["🟦", "8×2", 75, 50]], ["5×5"], { ...o("25.", "5×5."), labels: true }), hot("Tap the smallest area.", [["🟦", "5×5", 25, 50], ["🟦", "6×4", 50, 50], ["🟦", "8×2", 75, 50]], ["8×2"], { ...o("16.", "8×2."), labels: true })),
    Q("volume", "apply", "o.hot", hot("Tap the cube.", [["🧊", "2×2×2", 25, 50], ["📦", "4×2×1", 75, 50]], ["2×2×2"], { ...o("Equal sides.", "cube."), labels: true }), hot("Tap the box with volume 12.", [["📦", "2×3×2", 25, 50], ["📦", "2×2×2", 75, 50]], ["2×3×2"], { ...o("12.", "2×3×2."), labels: true })),
    Q("use", "apply", "p.slider", sld("Garden 7 m by 4 m. Slide to the area.", { min: 0, max: 50, step: 1 }, 28, 0, o("7×4.", "28.")), sld("A box 2×2×6. Slide to the volume.", { min: 0, max: 50, step: 1 }, 24, 0, o("2×2×6.", "24."))),
    Q("odd", "apply", "q.slider", sld("An L of 15 and 9. Slide to the total.", { min: 0, max: 40, step: 1 }, 24, 0, o("15+9.", "24.")), sld("A 6 by 6 square minus 4 squares. Slide.", { min: 0, max: 40, step: 1 }, 32, 0, o("36−4.", "32."))),
  ],
})];
