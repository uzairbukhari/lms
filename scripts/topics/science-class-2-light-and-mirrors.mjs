// Class 2 Science topic 9: light, seeing and mirrors (England Year 3).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const source = {
  id: "source", kind: "learn", title: "Where light comes from",
  words: { light: "Energy that lets us see.", source: "Something that makes its own light." },
  stops: [
    ["Light makes us see", "We need **light** to see.", "In total dark, we cannot see anything.",
      [X("Light and dark", "home", ["Lamp", "The lamp is on. We see the toys.", [["💡", 40, 35], ["🧸", 60, 65]]], ["Dark", "The lamp is off. It is hard to see.", [["🌑", 50, 40]]])],
      mc("What do we need to see?", "light", [["sound", "We hear sound."], ["wind", "No."]], o("Bright.", "Light."))],
    ["Sources", "A light **source** makes its own light.", "The Sun, a candle and a torch are sources.",
      [P(1, "A candle makes its own light.", "A candle flame."), E("The Sun is a source.", "☀️", "Never look at it.")],
      tf("A torch is a light source.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Light lets us see", "Sources make light", "Never look at the Sun"],
  mini: [
    mc("Which makes its own light?", "a candle", [["a mirror", "It reflects."], ["a spoon", "It reflects."]], o("Flame.", "Candle.")),
    mc("In total darkness we...", "cannot see", [["see colours", "No."], ["see better", "No."]], o("No light.", "Cannot.")),
    tf("The Moon makes its own light.", false, o("It reflects the Sun.", "No.")),
  ],
};

const bounce = {
  id: "bounce", kind: "try", title: "Light bounces",
  words: { reflect: "Light bounces off a surface.", mirror: "A smooth shiny surface that reflects well." },
  stops: [
    ["Bounce", "Light can **reflect** off things.", "It bounces from the thing into our eyes.",
      [X("Path of light", "home", ["Torch", "Light leaves the torch.", [["🔦", 25, 50]]], ["Ball", "It hits the ball.", [["⚽", 60, 55]]], ["Eye", "It bounces to your eye.", [["👁️", 80, 35]]])],
      mc("Reflect means light...", "bounces off", [["stops forever", "No."], ["turns to water", "No."]], o("Bounce.", "Bounce."))],
    ["Shiny and dull", "A **mirror** reflects very well.", "Rough, dull things scatter light in many ways.",
      [HANDS("Try this with a grown-up.", "Torch and mirror", ["Small mirror", "Torch", "Cardboard"], ["Darken the room a little.", "Shine the torch at the mirror.", "Catch the spot on card.", "Tilt and watch it move."]), E("A shiny mirror.", "🪞", "Smooth.")],
      tf("A mirror is smooth and shiny.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Light bounces", "Mirrors reflect well", "Dull things scatter"],
  mini: [
    mc("Which reflects best?", "a mirror", [["a wool sock", "Rough."], ["a brick", "Rough."]], o("Shiny.", "Mirror.")),
    mc("We see a ball because light...", "bounces off it into our eyes", [["comes from our eyes", "No."], ["stays inside it", "No."]], o("Bounce.", "Bounces.")),
    tf("Eyes send out light to see.", false, o("Light comes in.", "No.")),
  ],
};

const mirrors = {
  id: "mirrors", kind: "play", title: "Mirror fun",
  words: { image: "The picture you see in a mirror.", periscope: "A tube with mirrors to see over things." },
  stops: [
    ["Left and right", "A mirror **image** looks flipped.", "Raise your right hand. The picture raises its left.",
      [X("Mirror game", "home", ["Wave", "You wave your right hand.", [["🧒", 30, 55], ["✋", 40, 40]]], ["Flip", "The image waves the other side.", [["🪞", 55, 55], ["🤚", 75, 40]]]),
       GAME("Match light objects in pairs.", "memory_match", "Shiny pairs", "Find the matching pairs.", ["🪞", "💡", "🔦", "🕯️", "☀️", "🌙"])],
      mc("In a mirror, your right hand looks like...", "a left hand", [["a foot", "No."], ["nothing", "No."]], o("Flip.", "Left."))],
    ["See over walls", "A **periscope** uses two mirrors.", "Light bounces twice to reach your eye.",
      [P(3, "Still water can act like a mirror.", "A reflection in a lake."), E("A submarine periscope.", "🔭", "Two mirrors.")],
      tf("A periscope uses mirrors.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Images flip", "Periscopes use mirrors", "Light bounces twice"],
  mini: [
    mc("The picture in a mirror is an...", "image", [["island", "No."], ["insect", "No."]], o("Picture.", "Image.")),
    mc("A periscope helps you...", "see over things", [["hear better", "No."], ["swim", "No."]], o("Tube.", "See over.")),
    tf("A mirror image is always the same way round.", false, o("It flips.", "No.")),
  ],
};

const safe = {
  id: "safe", kind: "use", title: "Light and safety",
  words: { reflective: "Good at bouncing light back.", protect: "Keep something safe." },
  stops: [
    ["Be seen", "**Reflective** strips shine in car lights.", "They help drivers see walkers at night.",
      [X("Night walk", "town", ["Dark", "It is dark outside.", [["🌙", 75, 25], ["🚶", 35, 65]]], ["Lights", "Car lights hit the jacket strip.", [["🚗", 70, 65], ["✨", 40, 50]]])],
      mc("Why wear reflective strips?", "so drivers can see you", [["to stay warm", "No."], ["to run fast", "No."]], o("Seen.", "Drivers."))],
    ["Care for eyes", "**Protect** your eyes. Never stare at the Sun.", "Sunglasses and hats help on bright days.",
      [P(2, "Sunglasses protect eyes from bright light.", "Sunglasses on a table."), E("A sun hat.", "👒", "Shade.")],
      tf("It is safe to stare at the Sun.", false, o("It harms eyes.", "No."))],
  ],
  sum: ["Wear bright strips", "Protect your eyes", "Sun is very bright"],
  mini: [
    mc("Reflective means it...", "bounces light back", [["makes noise", "No."], ["soaks water", "No."]], o("Shines back.", "Bounces.")),
    mc("Which helps protect eyes?", "a hat", [["a spoon", "No."], ["a ball", "No."]], o("Shade.", "Hat.")),
    tf("Bright strips help you be seen at night.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "science-class-2-light-and-mirrors", subject: "science", cls: 2, topic: 9, title: "Light and Mirrors", unit: "Light",
  summary: "Explore light sources, reflection, mirrors and staying safe in the light.",
  objectives: ["Know we need light to see", "Sort light sources", "Explain reflection", "Stay safe with light"],
  can: ["I can name light sources", "I can say light bounces", "I can use a mirror", "I can protect my eyes"],
  real: "Mirrors in cars and bright strips on jackets keep us safe.",
  std: [NC("3P1", "Recognise that we need light in order to see things and that dark is the absence of light"), NC("3P2", "Notice that light is reflected from surfaces"), NC("3P3", "Recognise that light from the sun can be dangerous and that there are ways to protect their eyes")],
  warm: [mc("Which gives us daylight?", "the Sun", [["the Moon", "Night."], ["a cloud", "No."]], o("Bright.", "Sun.")), mc("Which part of us sees?", "eyes", [["ears", "Hear."], ["nose", "Smell."]], o("Look.", "Eyes.")), tf("A torch helps in the dark.", true, o("Yes.", "Yes."))],
  parts: [source, bounce, mirrors, safe],
  oak: { programme: "science-primary-year-3", units: ["introduction-to-light-and-shadows"], lessons: ["sources-of-light", "reflecting-light"], words: ["light", "reflect", "source"],
    mis: [["Children may think the Moon makes light", ["q6", "q16"]], ["Children may think eyes send out light", ["q8", "q12"]], ["Children may think only mirrors reflect", ["q9", "q14"]]] },
  clip: { title: "Hamza's night walk", caption: "Hamza finds his way with light.", backdrop: "town", scenes: [
    ["Evening.", "Hamza goes for a walk.", [["👦", 35, 60, "Hamza"], ["🌇", 65, 30]]],
    ["Dark.", "Soon the street gets dark.", [["🌙", 70, 25]]],
    ["Torch.", "He turns on a torch.", [["🔦", 50, 55]]],
    ["Strip.", "His jacket strip shines.", [["✨", 45, 50]]],
    ["Car.", "A driver sees him clearly.", [["🚗", 70, 65]]],
    ["Safe.", "He waits and crosses safely.", [["🚸", 50, 55]]],
    ["Home.", "At home, he looks in a mirror.", [["🪞", 50, 55], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("source", "recall", "s.fact", mc("A thing that makes light is a light...", "source", [["mirror", "Reflects."], ["shadow", "Dark."]], o("Start.", "Source.")), mc("Which is a light source?", "a torch", [["a mirror", "Reflects."], ["a wall", "No."]], o("Glows.", "Torch."))),
    Q("bounce", "recall", "b.fact", mc("Light bouncing is called...", "reflection", [["melting", "No."], ["shadow", "Blocked."]], o("Bounce.", "Reflection.")), mc("A smooth shiny surface that reflects well is a...", "mirror", [["sponge", "Rough."], ["carpet", "Rough."]], o("Shiny.", "Mirror."))),
    Q("mirrors", "recall", "m.fact", mc("What you see in a mirror is your...", "image", [["shadow", "Dark shape."], ["echo", "Sound."]], o("Picture.", "Image.")), mc("A tube with mirrors to see over walls is a...", "periscope", [["telescope", "Stars."], ["kettle", "No."]], o("Tube.", "Periscope."))),
    Q("safe", "recall", "a.fact", mc("Which should you never look at directly?", "the Sun", [["a book", "Safe."], ["a plant", "Safe."]], o("Very bright.", "Sun.")), mc("Strips that shine in car lights are...", "reflective", [["invisible", "No."], ["noisy", "No."]], o("Bounce.", "Reflective."))),
    Q("source", "recall", "s.fact2", mc("No light at all is called...", "darkness", [["brightness", "Opposite."], ["colour", "No."]], o("Night.", "Darkness.")), mc("Our biggest natural light source is the...", "Sun", [["Moon", "Reflects."], ["lamp", "Made by people."]], o("Day.", "Sun."))),
    Q("source", "reason", "r.moon", mc("Why does the Moon shine?", "it reflects light from the Sun", [["it burns", "No."], ["it has lamps", "No."]], o("Borrowed.", "Reflects.")), mc("Is a mirror a light source?", "no, it only reflects light", [["yes, it glows", "No."], ["yes, at night", "No."]], o("No own light.", "Reflects."))),
    Q("source", "reason", "r.dark", mc("Why can't you see in a dark cave?", "there is no light to reflect", [["eyes stop working", "No."], ["it is too quiet", "No."]], o("No light.", "Nothing bounces.")), mc("A torch is off in a dark room. What do you see?", "very little or nothing", [["all the colours", "Need light."], ["only red", "No."]], o("Dark.", "Nothing."))),
    Q("bounce", "reason", "r.path", mc("How do we see a book?", "light bounces off it into our eyes", [["our eyes shine on it", "No."], ["the book makes light", "No."]], o("Bounce.", "In to eyes.")), mc("What moves the light spot on your card?", "tilting the mirror", [["shouting", "No."], ["waiting", "No."]], o("Angle.", "Tilt."))),
    Q("bounce", "reason", "r.rough", mc("Why can't you see your face in a brick?", "it is rough and scatters light", [["it is too small", "No."], ["it is red", "No."]], o("Rough.", "Scatters.")), mc("Why is a calm lake like a mirror?", "its surface is smooth", [["it is deep", "No."], ["it is cold", "No."]], o("Smooth.", "Smooth."))),
    Q("mirrors", "reason", "r.peri", mc("Why does a periscope need two mirrors?", "to bounce light down to your eye", [["to make it heavy", "No."], ["to make sound", "No."]], o("Twice.", "Two bounces.")), mc("Why does your image raise the other hand?", "a mirror flips left and right", [["mirrors are slow", "No."], ["it is a trick of sound", "No."]], o("Flip.", "Flipped."))),
    Q("safe", "reason", "r.safe", mc("Why are bright strips useful at night?", "they bounce car light back to the driver", [["they stop cars", "No."], ["they make heat", "No."]], o("Seen.", "Driver sees.")), mc("Why wear a hat on a sunny day?", "it shades your eyes", [["it makes light", "No."], ["it adds colour only", "No."]], o("Shade.", "Shade."))),
    Q("source", "reason", "s.pick", ms("Which make their own light? Pick two.", ["candle", "torch"], ["mirror", "spoon"], o("Glow.", "Candle, torch.")), ms("Which only reflect? Pick two.", ["Moon", "mirror"], ["Sun", "lamp"], o("No own light.", "Moon, mirror."))),
    Q("bounce", "reason", "b.pick", ms("Which reflect well? Pick two.", ["a mirror", "a shiny spoon"], ["a woolly scarf", "a sponge"], o("Smooth.", "Mirror, spoon.")), ms("Which are dull? Pick two.", ["a brick", "a towel"], ["a new coin", "a polished tray"], o("Rough.", "Brick, towel."))),
    Q("safe", "reason", "a.pick", ms("Which keep eyes safe? Pick two.", ["sunglasses", "a sun hat"], ["staring at the Sun", "a torch in the eye"], o("Shade.", "Two.")), ms("Which help you be seen? Pick two.", ["bright jacket", "reflective strip"], ["a black coat alone", "hiding"], o("Shine.", "Two."))),
    Q("bounce", "apply", "a.tf", tf("A mirror reflects light.", true, o("Yes.", "Yes.")), tf("Rough paper reflects like a mirror.", false, o("It scatters.", "No."))),
    Q("source", "apply", "b.tf", tf("A candle flame is a light source.", true, o("Yes.", "Yes.")), tf("A shiny coin makes its own light.", false, o("It reflects.", "No."))),
    Q("safe", "apply", "c.tf", tf("Sunglasses can protect eyes.", true, o("Yes.", "Yes.")), tf("It is safe to look at the Sun through a window.", false, o("Still too bright.", "No."))),
    Q("bounce", "apply", "d.st", st("Type the shiny surface you see yourself in.", ["mirror"], o("m...", "mirror.")), st("Type the word for light bouncing.", ["reflection", "reflect"], o("r...", "reflection."))),
    Q("source", "apply", "e.st", st("Type the bright star that gives daylight.", ["sun"], o("S...", "Sun.")), st("Type the handheld light you switch on.", ["torch"], o("t...", "torch."))),
    Q("mirrors", "apply", "f.st", st("Type the word for a mirror picture.", ["image"], o("i...", "image.")), st("Type the tube that uses two mirrors.", ["periscope"], o("p...", "periscope."))),
    Q("source", "apply", "g.fill", fill("Finish the seeing fact.", "We see when {b1} enters our {b2}.", [["light", "sound", "wind"], ["eyes", "ears", "hands"]], o("Look.", "light, eyes.")), fill("Finish the darkness fact.", "Dark means there is {b1} {b2}.", [["no", "lots", "more"], ["light", "noise", "rain"]], o("Night.", "no light."))),
    Q("bounce", "apply", "h.fill", fill("Finish the mirror fact.", "A {b1} surface {b2} light well.", [["smooth", "woolly", "bumpy"], ["reflects", "eats", "makes"]], o("Mirror.", "smooth, reflects.")), fill("Finish the bounce fact.", "Light can {b1} off a ball into your {b2}.", [["bounce", "melt", "sleep"], ["eye", "shoe", "knee"]], o("Path.", "bounce, eye."))),
    Q("source", "apply", "i.match", mat("Match thing to type.", [["Sun", "natural source"], ["torch", "made by people"], ["mirror", "reflector"]], o("Type.", "Right pairs.")), mat("Match the word.", [["light", "lets us see"], ["dark", "no light"], ["shiny", "bounces well"]], o("Words.", "Right pairs."))),
    Q("safe", "apply", "j.match", mat("Match the item to its job.", [["hat", "shades eyes"], ["strip", "helps be seen"], ["torch", "lights the path"]], o("Jobs.", "Right pairs.")), mat("Match the idea.", [["periscope", "two mirrors"], ["image", "picture in mirror"], ["reflective", "bounces back"]], o("Ideas.", "Right pairs."))),
    Q("bounce", "apply", "k.order", ord("Order the path of light.", ["torch shines", "light hits ball", "light reaches eye"], o("Start at torch.", "Right order.")), ord("Order the mirror activity.", ["darken the room", "shine the torch", "catch the spot"], o("Dark first.", "Right order."))),
    Q("mirrors", "apply", "l.order", ord("Order the periscope path.", ["top mirror", "bottom mirror", "your eye"], o("Top first.", "Right order.")), ord("Order from darkest to brightest.", ["dark cupboard", "lit candle", "midday Sun"], o("Dark first.", "Right order."))),
    Q("source", "apply", "m.hot", hot("Tap the light source.", [["🔦", "torch", 25, 50], ["🪞", "mirror", 75, 50]], ["torch"], { ...o("Glows.", "torch."), labels: true }), hot("Tap the reflector.", [["🔦", "torch", 25, 50], ["🪞", "mirror", 75, 50]], ["mirror"], { ...o("Bounce.", "mirror."), labels: true })),
    Q("safe", "apply", "n.hot", hot("Tap what protects eyes.", [["🕶️", "sunglasses", 25, 50], ["🥄", "spoon", 75, 50]], ["sunglasses"], { ...o("Shade.", "sunglasses."), labels: true }), hot("Tap what you must not stare at.", [["☀️", "Sun", 25, 50], ["🌳", "tree", 75, 50]], ["Sun"], { ...o("Bright.", "Sun."), labels: true })),
    Q("mirrors", "apply", "o.slider", sld("A periscope has how many mirrors? Slide.", { min: 0, max: 6, step: 1 }, 2, 0, o("Two.", "2.")), sld("Count the sources: Sun, torch, mirror. Slide.", { min: 0, max: 5, step: 1 }, 2, 0, o("Not mirror.", "2."))),
    Q("bounce", "apply", "p.slider", sld("Light bounces on two mirrors. Slide bounces.", { min: 0, max: 5, step: 1 }, 2, 0, o("Each once.", "2.")), sld("3 torches, one breaks. Slide the working ones.", { min: 0, max: 5, step: 1 }, 2, 0, o("3−1.", "2."))),
  ],
})];
