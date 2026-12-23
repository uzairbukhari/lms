// Class 2 Science topic 10: shadows (England Year 3).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const make = {
  id: "make", kind: "learn", title: "How shadows form",
  words: { shadow: "A dark shape made when light is blocked.", block: "Stop something getting through." },
  stops: [
    ["Light is blocked", "A **shadow** forms when we **block** light.", "Light travels in straight lines.",
      [X("Make a shadow", "home", ["Lamp", "Light shines out.", [["💡", 20, 40]]], ["Block", "A toy stands in the way.", [["🧸", 50, 60]]], ["Shadow", "A dark shape falls behind.", [["⬛", 80, 65]]])],
      mc("When do shadows form?", "when something blocks light", [["when it rains", "No."], ["when we are asleep", "No."]], o("Block.", "Block."))],
    ["Shapes match", "A shadow keeps the outline of the object.", "A round ball makes a round shadow.",
      [E("A ball and its shadow.", "⚽", "Same outline.")],
      tf("A shadow can show the shape of an object.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Light is blocked", "Shadows are dark", "Shape matches"],
  mini: [
    mc("A shadow is a...", "dark shape", [["bright light", "No."], ["sound", "No."]], o("Dark.", "Dark shape.")),
    mc("Light travels in...", "straight lines", [["circles only", "No."], ["zig zags only", "No."]], o("Straight.", "Straight.")),
    tf("A ball casts a round shadow.", true, o("Yes.", "Yes.")),
  ],
};

const let_ = {
  id: "materials", kind: "try", title: "Does light get through?",
  words: { opaque: "Lets no light through.", transparent: "Lets light through clearly.", translucent: "Lets some light through." },
  stops: [
    ["Three kinds", "**Opaque** things block light.", "**Transparent** things, like glass, let it through.",
      [X("Sorting materials", "kitchen", ["Wood", "Wood blocks light.", [["🪵", 25, 55]]], ["Glass", "Glass lets light through.", [["🥛", 50, 55]]], ["Paper", "Thin paper lets some light through.", [["📄", 75, 55]]])],
      mc("Which is opaque?", "a book", [["clear water", "Lets light."], ["a window", "Lets light."]], o("Solid.", "Book."))],
    ["Some light", "**Translucent** paper lets only some light.", "Its shadow is faint.",
      [HANDS("Test with a torch and a grown-up.", "Light test", ["Torch", "Glass", "Paper", "Book"], ["Darken the room.", "Shine through each thing.", "Look at the wall.", "Sort them into three groups."]), P(1, "Clear glass lets light pass through.", "A clear glass of water.")],
      tf("Tracing paper is translucent.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Opaque blocks", "Transparent passes", "Translucent some"],
  mini: [
    mc("Which lets light through clearly?", "clear glass", [["a brick", "Opaque."], ["a shoe", "Opaque."]], o("See.", "Glass.")),
    mc("A book is...", "opaque", [["transparent", "No."], ["a gas", "No."]], o("Block.", "Opaque.")),
    tf("Transparent things make very dark shadows.", false, o("Light passes.", "No.")),
  ],
};

const size = {
  id: "size", kind: "play", title: "Big and small shadows",
  words: { closer: "Nearer to something.", further: "Farther away from something." },
  stops: [
    ["Closer is bigger", "Move a toy **closer** to the torch.", "Its shadow grows bigger.",
      [X("Grow and shrink", "home", ["Near", "Near the torch: huge shadow.", [["🔦", 20, 55], ["🧸", 40, 55]]], ["Far", "Far from torch: small shadow.", [["🔦", 20, 55], ["🧸", 70, 55]]]),
       GAME("Match the light pictures.", "memory_match", "Shadow pairs", "Find the matching pairs.", ["💡", "🧸", "🌞", "🌳", "✋", "🐰"])],
      mc("Toy near the torch gives a...", "bigger shadow", [["smaller shadow", "Farther."], ["no shadow", "Still blocks."]], o("Near.", "Bigger."))],
    ["Hand puppets", "Use hands to make a rabbit shadow.", "Move **further** for a smaller one.",
      [E("A hand rabbit.", "🐰", "Puppet.")],
      tf("Moving further from the torch makes the shadow smaller.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Closer means bigger", "Further means smaller", "Try puppets"],
  mini: [
    mc("To shrink a shadow, move the object...", "further from the torch", [["closer to the torch", "Bigger."], ["into water", "No."]], o("Far.", "Further.")),
    mc("A shadow gets huge when the object is...", "very close to the light", [["very far from light", "Small."], ["behind you", "No."]], o("Near.", "Close.")),
    tf("Shadow size can change.", true, o("Yes.", "Yes.")),
  ],
};

const sun = {
  id: "sun", kind: "use", title: "Sun shadows",
  words: { sundial: "A clock that uses the Sun's shadow.", noon: "Middle of the day." },
  stops: [
    ["Through the day", "Morning shadows are long.", "At **noon** they are shortest.",
      [X("Day shadows", "meadow", ["Morning", "Long shadow.", [["🌅", 20, 30], ["🌳", 55, 55]]], ["Noon", "Short shadow.", [["🌞", 50, 20], ["🌳", 55, 55]]], ["Evening", "Long again.", [["🌇", 80, 30], ["🌳", 55, 55]]])],
      mc("When is the shadow shortest?", "around noon", [["early morning", "Long."], ["late evening", "Long."]], o("Sun high.", "Noon."))],
    ["Telling time", "A **sundial** uses a shadow to show time.", "The shadow moves as the Earth turns.",
      [P(2, "A sundial shows time with a shadow.", "A sundial in a garden."), P(3, "Trees make long shadows in the evening.", "A tree in the evening.")],
      tf("A sundial uses shadows.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Long morning shadows", "Short at noon", "Sundials tell time"],
  mini: [
    mc("A clock that uses shadows is a...", "sundial", [["sandcastle", "No."], ["sundae", "Food."]], o("Sun.", "Sundial.")),
    mc("Why do shadows move during the day?", "the Earth turns", [["trees walk", "No."], ["the wall slides", "No."]], o("Turns.", "Earth.")),
    tf("Evening shadows are long.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "science-class-2-changing-shadows", subject: "science", cls: 2, topic: 10, title: "Changing Shadows", unit: "Light",
  summary: "Find out how shadows form, change size and move during the day.",
  objectives: ["Explain how shadows form", "Sort materials by light", "Change shadow size", "Watch Sun shadows"],
  can: ["I can say how shadows form", "I can sort opaque things", "I can change shadow size", "I can use a sundial idea"],
  real: "Sundials and shade trees use shadows.",
  std: [NC("3P4", "Recognise that shadows are formed when the light from a light source is blocked by an opaque object"), NC("3P5", "Find patterns in the way that the size of shadows change")],
  warm: [mc("Which gives light?", "a torch", [["a cup", "No."], ["a sock", "No."]], o("Source.", "Torch.")), mc("A mirror does what to light?", "bounces it", [["eats it", "No."], ["makes it", "No."]], o("Reflect.", "Bounces.")), tf("Glass lets you see through it.", true, o("Yes.", "Yes."))],
  parts: [make, let_, size, sun],
  oak: { programme: "science-primary-year-3", units: ["introduction-to-light-and-shadows"], lessons: ["how-shadows-are-formed", "changing-shadow-size"], words: ["shadow", "opaque", "transparent"],
    mis: [["Children may think shadows are made by dark light", ["q6", "q16"]], ["Children may think a shadow is a reflection", ["q7", "q11"]], ["Children may think moving closer makes it smaller", ["q8", "q14"]]] },
  clip: { title: "Zara's shadow dance", caption: "Zara plays with her shadow.", backdrop: "meadow", scenes: [
    ["Sunny.", "Zara steps into the sun.", [["👧", 35, 55, "Zara"], ["🌞", 75, 25]]],
    ["Shadow.", "Her shadow stretches behind her.", [["⬛", 60, 70]]],
    ["Wave.", "She waves and it waves.", [["✋", 50, 45]]],
    ["Jump.", "She jumps and it jumps.", [["🦘", 50, 45]]],
    ["Noon.", "At noon it gets short.", [["🌞", 50, 20]]],
    ["Evening.", "Later, it grows long again.", [["🌇", 75, 30]]],
    ["Home.", "Zara says goodbye to it.", [["👋", 50, 45], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("make", "recall", "k.fact", mc("Light cannot pass through a shadow's cause because it is...", "blocked", [["painted", "No."], ["frozen", "No."]], o("Stopped.", "Blocked.")), mc("The dark shape behind an object is a...", "shadow", [["mirror", "Reflects."], ["rainbow", "Colours."]], o("Dark.", "Shadow."))),
    Q("materials", "recall", "m.fact", mc("A material that lets no light through is...", "opaque", [["transparent", "Passes."], ["translucent", "Some."]], o("Block.", "Opaque.")), mc("A material that lets all light through is...", "transparent", [["opaque", "Blocks."], ["solid", "No."]], o("Clear.", "Transparent."))),
    Q("size", "recall", "s.fact", mc("Farther from the light, a shadow gets...", "smaller", [["bigger", "Closer."], ["colourful", "No."]], o("Far.", "Smaller.")), mc("Nearer the torch, a shadow gets...", "bigger", [["smaller", "Farther."], ["invisible", "No."]], o("Near.", "Bigger."))),
    Q("sun", "recall", "u.fact", mc("A sundial tells the...", "time", [["weight", "No."], ["temperature", "No."]], o("Clock.", "Time.")), mc("The Sun is highest around...", "noon", [["midnight", "Night."], ["dawn", "Low."]], o("Midday.", "Noon."))),
    Q("make", "recall", "k.fact2", mc("Which needs to be there for a shadow?", "a light source", [["a fan", "No."], ["a bell", "No."]], o("Light.", "Source.")), mc("A tree's shadow is made by the tree blocking...", "sunlight", [["wind", "No."], ["rain", "No."]], o("Sun.", "Sunlight."))),
    Q("make", "reason", "r.path", mc("Why does a shadow form behind a wall?", "light travels straight and cannot bend round", [["the wall makes dark", "No."], ["air stops it", "No."]], o("Straight.", "Straight.")), mc("Why does your shadow copy you?", "you block the light in your shape", [["it is a mirror", "No."], ["it is your twin", "No."]], o("Block.", "Your shape."))),
    Q("materials", "reason", "r.glass", mc("Why does glass give a faint or no shadow?", "most light passes through", [["glass is dark", "No."], ["glass is heavy", "No."]], o("Passes.", "Passes.")), mc("Why use thick fabric for a curtain?", "it blocks light well", [["it shines", "No."], ["it is see-through", "No."]], o("Block.", "Opaque."))),
    Q("materials", "reason", "r.trans", mc("Which is best for a bathroom window?", "translucent glass", [["clear glass", "Too see-through."], ["a brick wall", "No light."]], o("Some light.", "Translucent.")), mc("Which lets you see shapes but not clearly?", "frosted glass", [["clear air", "Clear."], ["a metal lid", "Opaque."]], o("Some.", "Frosted."))),
    Q("size", "reason", "r.big", mc("Why does a near object cast a bigger shadow?", "it blocks more of the spreading light", [["it gets heavier", "No."], ["the torch changes colour", "No."]], o("Blocks more.", "More light blocked.")), mc("You want a giant hand shadow. Where do you put your hand?", "close to the torch", [["far from the torch", "Small."], ["behind the wall", "No."]], o("Near.", "Close."))),
    Q("sun", "reason", "r.long", mc("Why are evening shadows long?", "the Sun is low in the sky", [["the ground stretches", "No."], ["trees get taller", "No."]], o("Low.", "Low Sun.")), mc("Why is it short at noon?", "the Sun is high overhead", [["it is very cold", "No."], ["clouds cover it", "No."]], o("High.", "High Sun."))),
    Q("sun", "reason", "r.move", mc("Why does a sundial shadow move?", "the Sun's position seems to change", [["someone turns it", "No."], ["the stone grows", "No."]], o("Sun moves.", "Earth turns.")), mc("Why sit under a tree on a hot day?", "it gives shade by blocking sunlight", [["it gives more sunlight", "No."], ["it makes rain", "No."]], o("Shade.", "Blocks."))),
    Q("materials", "reason", "m.pick", ms("Which are opaque? Pick two.", ["a wooden door", "a tin can"], ["clear glass", "clean water"], o("Block.", "Two.")), ms("Which are translucent? Pick two.", ["tracing paper", "frosted glass"], ["a brick", "a mirror back"], o("Some light.", "Two."))),
    Q("size", "reason", "s.pick", ms("Which change a shadow's size? Pick two.", ["move the toy", "move the torch"], ["sing a song", "wear a hat"], o("Distance.", "Two.")), ms("Which make hand puppets? Pick two.", ["a torch", "your hands"], ["a mirror alone", "a drum"], o("Light and hands.", "Two."))),
    Q("make", "reason", "k.pick", ms("Which need light to make a shadow? Pick two.", ["a lamp and a chair", "the Sun and a tree"], ["a dark cupboard", "a closed box at night"], o("Light.", "Two.")), ms("Which make shadows outdoors? Pick two.", ["a person", "a lamp post"], ["the air", "a clear window"], o("Block.", "Two."))),
    Q("make", "apply", "a.tf", tf("Shadows are usually on the far side from the light.", true, o("Yes.", "Yes.")), tf("A shadow makes its own light.", false, o("Dark.", "No."))),
    Q("materials", "apply", "b.tf", tf("A clear plastic cup lets light through.", true, o("Yes.", "Yes.")), tf("A cardboard box is transparent.", false, o("Opaque.", "No."))),
    Q("sun", "apply", "c.tf", tf("Shadows change during the day.", true, o("Yes.", "Yes.")), tf("Shadows are longest at noon.", false, o("Shortest.", "No."))),
    Q("make", "apply", "d.st", st("Type the word for a dark shape from blocked light.", ["shadow"], o("s...", "shadow.")), st("Type the word for stopping light.", ["block", "blocking"], o("bl...", "block."))),
    Q("materials", "apply", "e.st", st("Type the word for lets no light through.", ["opaque"], o("o...", "opaque.")), st("Type the word for clear and lets light through.", ["transparent"], o("tr...", "transparent."))),
    Q("sun", "apply", "f.st", st("Type the shadow clock.", ["sundial"], o("s...", "sundial.")), st("Type the middle of the day word.", ["noon", "midday"], o("n...", "noon."))),
    Q("size", "apply", "g.fill", fill("Finish the size rule.", "Closer to the light: a {b1} shadow. Further: a {b2} one.", [["bigger", "smaller", "blue"], ["smaller", "bigger", "round"]], o("Near/far.", "bigger, smaller.")), fill("Finish the torch rule.", "Move the toy {b1} to make it {b2}.", [["closer", "away", "down"], ["grow", "shrink", "spin"]], o("Near.", "closer, grow."))),
    Q("make", "apply", "h.fill", fill("Finish the shadow fact.", "Light travels in {b1} lines and objects {b2} it.", [["straight", "curly", "short"], ["block", "eat", "paint"]], o("Straight.", "straight, block.")), fill("Finish the day fact.", "Morning shadows are {b1}; noon shadows are {b2}.", [["long", "short", "round"], ["short", "long", "wide"]], o("Sun height.", "long, short."))),
    Q("materials", "apply", "i.match", mat("Match material to group.", [["brick", "opaque"], ["clear glass", "transparent"], ["tracing paper", "translucent"]], o("Light.", "Right pairs.")), mat("Match thing to shadow.", [["ball", "round shadow"], ["book", "rectangle shadow"], ["window", "almost no shadow"]], o("Shape.", "Right pairs."))),
    Q("size", "apply", "j.match", mat("Match action to change.", [["move closer", "bigger"], ["move away", "smaller"], ["switch off", "no shadow"]], o("Effect.", "Right pairs.")), mat("Match time to shadow.", [["morning", "long on the west"], ["noon", "shortest"], ["evening", "long on the east"]], o("Sun.", "Right pairs."))),
    Q("sun", "apply", "k.order", ord("Order the day, early first.", ["long morning shadow", "short noon shadow", "long evening shadow"], o("Sunrise first.", "Right order.")), ord("Order shadow length, shortest first.", ["noon", "4 p.m.", "sunset"], o("High Sun first.", "Right order."))),
    Q("make", "apply", "l.order", ord("Order making a shadow.", ["switch on torch", "place toy", "look at wall"], o("Light first.", "Right order.")), ord("Order by light let through, least first.", ["wood", "tracing paper", "clear glass"], o("Block first.", "Right order."))),
    Q("materials", "apply", "m.hot", hot("Tap the opaque object.", [["🧱", "brick", 25, 50], ["🥛", "glass", 75, 50]], ["brick"], { ...o("Block.", "brick."), labels: true }), hot("Tap the transparent object.", [["🧱", "brick", 25, 50], ["🥛", "glass", 75, 50]], ["glass"], { ...o("Clear.", "glass."), labels: true })),
    Q("sun", "apply", "n.hot", hot("Tap the shortest shadow time.", [["🌞", "noon", 25, 50], ["🌅", "morning", 75, 50]], ["noon"], { ...o("High.", "noon."), labels: true }), hot("Tap the low Sun.", [["🌞", "noon", 25, 50], ["🌅", "morning", 75, 50]], ["morning"], { ...o("Low.", "morning."), labels: true })),
    Q("size", "apply", "o.slider", sld("A shadow is 10 cm. Twice as big is how long?", { min: 0, max: 30, step: 5 }, 20, 0, o("10+10.", "20.")), sld("Shadow is 30 cm. Half as big is?", { min: 0, max: 30, step: 5 }, 15, 0, o("30÷2.", "15."))),
    Q("sun", "apply", "p.slider", sld("Morning shadow 90 cm; noon 30 cm. Slide the difference.", { min: 0, max: 100, step: 10 }, 60, 0, o("90−30.", "60.")), sld("Noon shadow 20 cm; evening 70 cm. Slide the difference.", { min: 0, max: 100, step: 10 }, 50, 0, o("70−20.", "50."))),
  ],
})];
