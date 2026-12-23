// Class 2 Science topic 8: flowers, pollination and seed dispersal (England Year 3).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const flower = {
  id: "flower", kind: "learn", title: "Parts of a flower",
  words: { petal: "A coloured part of a flower.", pollen: "A fine yellow powder in flowers.", flower: "The part of a plant that makes seeds." },
  stops: [
    ["Bright petals", "A **flower** has bright **petal**s.", "Petals help insects find it.",
      [X("Look inside", "meadow", ["Petals", "Colourful petals call bees.", [["🌸", 50, 55]]], ["Middle", "Pollen sits inside.", [["🌼", 50, 55, "pollen"]]], ["Bee", "A bee comes to visit.", [["🐝", 65, 35], ["🌼", 45, 60]]])],
      mc("What do petals help with?", "attracting insects", [["drinking water", "Roots do that."], ["holding soil", "Roots."]], o("Bright.", "Attract."))],
    ["Yellow dust", "**Pollen** is a fine yellow powder.", "It helps flowers make seeds.",
      [P(1, "A bee collects pollen from flowers.", "A bee on a flower.")],
      tf("Pollen is a fine powder.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Petals attract", "Pollen is powder", "Flowers make seeds"],
  mini: [
    mc("The bright coloured parts are...", "petals", [["roots", "Underground."], ["stems", "Stalks."]], o("Colour.", "petals.")),
    mc("Pollen looks like...", "yellow powder", [["blue rope", "No."], ["a stone", "No."]], o("Dust.", "powder.")),
    tf("Flowers help plants make seeds.", true, o("Yes.", "Yes.")),
  ],
};

const carry = {
  id: "carry", kind: "try", title: "Moving the pollen",
  words: { pollination: "Moving pollen from one flower to another.", nectar: "A sweet juice in flowers." },
  stops: [
    ["Bees help", "A bee drinks sweet **nectar**.", "**Pollination** happens when pollen rides on its body.",
      [X("Flower to flower", "meadow", ["Sip", "The bee sips nectar.", [["🐝", 40, 45], ["🌻", 40, 65]]], ["Dust", "Pollen sticks to its legs.", [["🐝", 55, 45, "pollen"]]], ["Fly", "It flies to another flower.", [["🐝", 70, 45], ["🌻", 75, 65]]])],
      mc("What sticks to the bee?", "pollen", [["petals", "They stay."], ["roots", "No."]], o("Dust.", "pollen."))],
    ["Wind too", "Some plants use the wind.", "Grass pollen blows through the air.",
      [E("Grass in the breeze.", "🌾", "Wind carries it."), HANDS("Act it out with a grown-up.", "Be a bee", ["Chalk", "Two paper flowers", "Flour in a bowl"], ["Dip a finger in flour.", "Touch one flower.", "Touch the second.", "See the powder move."])],
      tf("Wind can carry some pollen.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Bees carry pollen", "Wind helps grasses", "Nectar is sweet"],
  mini: [
    mc("Sweet juice in a flower is...", "nectar", [["soil", "No."], ["sand", "No."]], o("Sip.", "nectar.")),
    mc("Moving pollen between flowers is...", "pollination", [["evaporation", "Water to air."], ["digestion", "Food."]], o("Pollen.", "pollination.")),
    tf("Only bees can move pollen.", false, o("Wind, birds too.", "No.")),
  ],
};

const seeds = {
  id: "seeds", kind: "play", title: "Seeds travel",
  words: { seed: "A tiny part that can grow into a new plant.", dispersal: "Spreading seeds far away.", fruit: "The part that holds the seeds." },
  stops: [
    ["Why travel?", "Seeds need room, light and water.", "**Dispersal** takes a **seed** away from the parent.",
      [X("Three journeys", "forest", ["Wind", "Some seeds float.", [["🌬️", 30, 40], ["🪶", 50, 55]]], ["Animal", "Animals eat fruit and carry seeds.", [["🐦", 60, 40], ["🍒", 60, 65]]], ["Water", "Coconuts float on water.", [["🥥", 50, 60], ["🌊", 50, 75]]]),
       GAME("Match seeds to how they travel.", "memory_match", "Seed pairs", "Find the matching pairs.", ["🥥", "🌊", "🍒", "🐦", "🪶", "🌬️"])],
      mc("How does a coconut travel?", "by floating on water", [["by flying", "Too heavy."], ["by walking", "Plants cannot."]], o("Float.", "water."))],
    ["Fruit holds seeds", "A **fruit** keeps seeds safe.", "Cut a mango to find its big seed.",
      [E("Mango seed.", "🥭", "One big stone."), P(3, "A mango holds one big seed.", "Fresh mangoes.")],
      tf("A fruit can hold seeds.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Seeds need space", "Wind, animals, water", "Fruit holds seeds"],
  mini: [
    mc("A light fluffy seed is moved by...", "wind", [["a car", "No."], ["a fish", "No."]], o("Light.", "wind.")),
    mc("Why do seeds travel?", "to find room to grow", [["to sleep", "No."], ["to make noise", "No."]], o("Space.", "room.")),
    tf("Birds can carry seeds.", true, o("Yes.", "Yes.")),
  ],
};

const grow = {
  id: "grow", kind: "use", title: "From seed to plant",
  words: { germinate: "To start growing from a seed.", "life cycle": "The stages a living thing goes through." },
  stops: [
    ["Wake up", "A seed can **germinate** with water and warmth.", "First a root grows. Then a shoot.",
      [X("Sprouting", "kitchen", ["Seed", "A bean rests.", [["🫘", 50, 60]]], ["Root", "A root pushes down.", [["〰️", 50, 75]]], ["Shoot", "A shoot reaches up.", [["🌱", 50, 45]]])],
      mc("What grows first from most seeds?", "a root", [["a flower", "Much later."], ["a fruit", "Much later."]], o("Down.", "root."))],
    ["Round and round", "Seed, plant, flower, seed: the **life cycle**.", "The cycle begins again each year.",
      [P(2, "A young plant grows from the soil.", "A small seedling in soil."), E("A circle of arrows.", "🔄", "Again.")],
      tf("A life cycle repeats.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Seeds germinate", "Root then shoot", "Cycle repeats"],
  mini: [
    mc("Germinate means...", "start to grow", [["to melt", "No."], ["to fly", "No."]], o("Wake.", "grow.")),
    mc("Which comes after a flower?", "seeds", [["roots", "Earlier."], ["soil", "No."]], o("Cycle.", "seeds.")),
    tf("A shoot grows upward.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "science-class-2-flowers-pollen-and-seeds", subject: "science", cls: 2, topic: 8, title: "Flowers, Pollen and Seeds", unit: "Plants",
  summary: "Explore flower parts, pollination, seed travel and germination.",
  objectives: ["Name flower parts", "Explain pollination", "Describe seed dispersal", "Order the life cycle"],
  can: ["I can name petals and pollen", "I can explain pollination", "I can say how seeds travel", "I can order a life cycle"],
  real: "Mangoes, rice and flowers all depend on pollination.",
  std: [NC("3S3", "Investigate the way in which water is transported within plants"), NC("3S4", "Explore the part that flowers play in the life cycle of flowering plants, including pollination, seed formation and seed dispersal")],
  warm: [mc("Which part drinks water?", "root", [["petal", "No."], ["seed", "No."]], o("Last topic.", "root.")), mc("Which plant part makes food?", "leaf", [["root", "Drinks."], ["petal", "Attracts."]], o("Green.", "leaf.")), tf("Plants need sunlight.", true, o("Yes.", "Yes."))],
  parts: [flower, carry, seeds, grow],
  oak: { programme: "science-primary-year-3", units: ["what-plants-do-and-what-they-need"], lessons: ["pollination", "seed-dispersal"], words: ["pollination", "dispersal", "germinate"],
    mis: [["Children may think bees eat the flowers", ["q6", "q8"]], ["Children may think seeds only grow near the parent", ["q9", "q14"]], ["Children may think pollination and dispersal are the same", ["q7", "q21"]]] },
  clip: { title: "Ayesha and the bee", caption: "Ayesha follows a busy bee.", backdrop: "meadow", scenes: [
    ["Garden.", "Ayesha sits in the garden.", [["👧", 30, 55, "Ayesha"], ["🌼", 65, 60]]],
    ["Bee.", "A bee lands on a flower.", [["🐝", 55, 40], ["🌼", 55, 60]]],
    ["Dust.", "Yellow pollen sticks to it.", [["🟡", 55, 45]]],
    ["Next.", "It flies to another flower.", [["🐝", 75, 40]]],
    ["Fruit.", "Later, a fruit starts to grow.", [["🍎", 50, 55]]],
    ["Seed.", "Inside are tiny seeds.", [["🌰", 50, 55]]],
    ["Plant.", "One day a new plant grows.", [["🌱", 50, 55], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("flower", "recall", "f.fact", mc("The coloured parts of a flower are...", "petals", [["roots", "Underground."], ["thorns", "Sharp."]], o("Colour.", "petals.")), mc("The yellow powder in flowers is...", "pollen", [["salt", "No."], ["flour", "Food."]], o("Dust.", "pollen."))),
    Q("carry", "recall", "c.fact", mc("Sweet liquid in a flower is...", "nectar", [["mud", "No."], ["milk", "No."]], o("Sweet.", "nectar.")), mc("Moving pollen is called...", "pollination", [["dispersal", "Seeds."], ["melting", "No."]], o("Pollen.", "pollination."))),
    Q("seeds", "recall", "s.fact", mc("Spreading seeds is called...", "dispersal", [["pollination", "Pollen."], ["freezing", "No."]], o("Spread.", "dispersal.")), mc("The part that holds seeds is the...", "fruit", [["petal", "No."], ["root", "No."]], o("Holds.", "fruit."))),
    Q("grow", "recall", "g.fact", mc("Start to grow from a seed is to...", "germinate", [["pollinate", "Pollen."], ["rotate", "Spin."]], o("Start.", "germinate.")), mc("Seed, plant, flower, seed is a...", "life cycle", [["food chain", "Eating."], ["timeline of days", "No."]], o("Circle.", "life cycle."))),
    Q("flower", "recall", "f.fact2", mc("Which part of a plant makes seeds?", "the flower", [["the root", "Drinks."], ["the stem", "Holds."]], o("Bloom.", "flower.")), mc("A tiny part that can grow a new plant is a...", "seed", [["petal", "No."], ["thorn", "No."]], o("Tiny.", "seed."))),
    Q("carry", "reason", "r.bee", mc("Why does a bee visit flowers?", "to drink nectar", [["to sleep in roots", "No."], ["to eat leaves only", "No."]], o("Food.", "Nectar.")), mc("Why are petals bright?", "to attract insects", [["to drink rain", "No."], ["to scare bees", "No."]], o("Signal.", "Attract."))),
    Q("carry", "reason", "r.both", mc("How is pollination different from dispersal?", "one moves pollen, one moves seeds", [["they are the same", "Different."], ["both move roots", "No."]], o("Pollen vs seeds.", "Different.")), mc("No bees came to a garden. What might happen?", "fewer fruits", [["more fruits", "Pollination needed."], ["more stones", "No."]], o("Pollination.", "Fewer."))),
    Q("seeds", "reason", "r.room", mc("Why do seeds move away from the parent?", "to get light and water of their own", [["to get bored", "No."], ["to hide from rain", "No."]], o("Space.", "Own room.")), mc("A seed has tiny wings. How does it travel?", "it glides on the wind", [["it swims", "No."], ["it walks", "No."]], o("Wings.", "Wind."))),
    Q("seeds", "reason", "r.animal", mc("A bird eats a berry. Where might the seed go?", "somewhere new in droppings", [["inside the plant forever", "No."], ["it vanishes", "No."]], o("Carried.", "New place.")), mc("Why does a seed have hooks?", "to stick to animal fur", [["to catch fish", "No."], ["to hold water only", "No."]], o("Hooks.", "Fur."))),
    Q("grow", "reason", "r.wake", mc("A seed in a dry box stays still. Why?", "it needs water to germinate", [["it needs ice", "No."], ["it is too large", "No."]], o("Water.", "Water.")), mc("Why does a root grow first?", "to take in water", [["to make noise", "No."], ["to make petals", "No."]], o("Drink.", "Water."))),
    Q("grow", "reason", "r.order", mc("Which is in the right order?", "seed, root, shoot, flower", [["flower, root, seed, shoot", "Jumbled."], ["shoot, seed, flower, root", "Jumbled."]], o("Start at seed.", "Order.")), mc("What happens after a flower is pollinated?", "seeds form", [["roots vanish", "No."], ["petals turn to soil", "No."]], o("Seeds.", "Seeds."))),
    Q("flower", "reason", "f.pick", ms("Which help pollination? Pick two.", ["bees", "wind"], ["rocks", "spoons"], o("Carriers.", "bees, wind.")), ms("Which are parts of a flower? Pick two.", ["petal", "pollen"], ["wheel", "handle"], o("Flower.", "petal, pollen."))),
    Q("seeds", "reason", "s.pick", ms("Which carry seeds? Pick two.", ["water", "animals"], ["a closed book", "a chair"], o("Moves.", "water, animals.")), ms("Which help a seed germinate? Pick two.", ["water", "warmth"], ["a freezer", "salt"], o("Warm, wet.", "two."))),
    Q("grow", "reason", "g.pick", ms("Which are stages in a plant's life? Pick two.", ["seed", "flower"], ["brick", "engine"], o("Plant.", "seed, flower.")), ms("Which grow upward or downward from a seed? Pick two.", ["root", "shoot"], ["stone", "petal"], o("First.", "root, shoot."))),
    Q("flower", "apply", "a.tf", tf("Petals are often brightly coloured.", true, o("Yes.", "Yes.")), tf("Pollen is a type of root.", false, o("Powder.", "No."))),
    Q("carry", "apply", "b.tf", tf("Bees carry pollen between flowers.", true, o("Yes.", "Yes.")), tf("Nectar is salty sand.", false, o("Sweet juice.", "No."))),
    Q("seeds", "apply", "c.tf", tf("Coconuts can float.", true, o("Yes.", "Yes.")), tf("All seeds must land beside the parent.", false, o("They travel.", "No."))),
    Q("grow", "apply", "d.tf", tf("Seeds need water to start growing.", true, o("Yes.", "Yes.")), tf("A flower comes before a seed starts to grow into a new plant.", false, o("Think of the order.", "No."))),
    Q("carry", "apply", "e.st", st("Type the sweet juice bees drink.", ["nectar"], o("n...", "nectar.")), st("Type the insect that buzzes between flowers.", ["bee", "bees"], o("b...", "bee."))),
    Q("seeds", "apply", "f.st", st("Type the word for spreading seeds.", ["dispersal"], o("d...", "dispersal.")), st("Type the part that holds seeds.", ["fruit"], o("f...", "fruit."))),
    Q("grow", "apply", "g.fill", fill("Finish the growing fact.", "A seed needs {b1} to {b2}.", [["water", "sand", "paper"], ["germinate", "melt", "bounce"]], o("Wet seed.", "water, germinate.")), fill("Finish the root fact.", "The {b1} grows down to drink {b2}.", [["root", "petal", "flower"], ["water", "pollen", "honey"]], o("Down.", "root, water."))),
    Q("carry", "apply", "h.fill", fill("Finish the bee facts.", "Bees drink {b1} and carry {b2}.", [["nectar", "soil", "stone"], ["pollen", "rocks", "leaves"]], o("Bee.", "nectar, pollen.")), fill("Finish the pollination fact.", "Moving pollen is {b1}; it helps make {b2}.", [["pollination", "digestion", "rotation"], ["seeds", "soil", "rain"]], o("Seeds.", "pollination, seeds."))),
    Q("seeds", "apply", "i.match", mat("Match seed to traveller.", [["coconut", "water"], ["dandelion", "wind"], ["berry", "bird"]], o("Ways.", "Right pairs.")), mat("Match the word.", [["petal", "colour"], ["pollen", "powder"], ["nectar", "sweet juice"]], o("Words.", "Right pairs."))),
    Q("grow", "apply", "j.order", ord("Order the seed growing.", ["seed", "root", "shoot"], o("Seed first.", "Right order.")), ord("Order the life cycle.", ["flower", "seed", "young plant"], o("Flower, seed.", "Right order."))),
    Q("carry", "apply", "k.order", ord("Order the bee journey.", ["sips nectar", "picks up pollen", "visits next flower"], o("Sip first.", "Right order.")), ord("Order how fruit comes.", ["flower opens", "pollination", "fruit grows"], o("Open first.", "Right order."))),
    Q("flower", "apply", "l.match", mat("Match plant to what we eat.", [["mango", "fruit"], ["wheat", "seed"], ["cauliflower", "flower head"]], o("Food.", "Right pairs.")), mat("Match helper to job.", [["bee", "carries pollen"], ["wind", "blows pollen"], ["bird", "carries seeds"]], o("Helpers.", "Right pairs."))),
    Q("flower", "apply", "m.hot", hot("Tap the petal.", [["🌸", "petal", 40, 45], ["🌿", "stem", 50, 80]], ["petal"], { ...o("Colour.", "petal."), labels: true }), hot("Tap the pollen carrier.", [["🐝", "bee", 25, 50], ["🪨", "rock", 75, 50]], ["bee"], { ...o("Flies.", "bee."), labels: true })),
    Q("seeds", "apply", "n.hot", hot("Tap the floating seed.", [["🥥", "coconut", 25, 50], ["🌰", "nut in soil", 75, 50]], ["coconut"], { ...o("Floats.", "coconut."), labels: true }), hot("Tap the wind seed.", [["🪶", "fluffy seed", 25, 50], ["🥭", "mango", 75, 50]], ["fluffy seed"], { ...o("Light.", "fluffy."), labels: true })),
    Q("grow", "apply", "o.slider", sld("A shoot grows 2 cm each day. Slide after 3 days.", { min: 0, max: 12, step: 1 }, 6, 0, o("2×3.", "6.")), sld("5 seeds planted, 2 did not sprout. Slide.", { min: 0, max: 10, step: 1 }, 3, 0, o("5−2.", "3."))),
    Q("seeds", "apply", "p.slider", sld("A bee visits 3 flowers, then 4 more. Slide.", { min: 0, max: 12, step: 1 }, 7, 0, o("3+4.", "7.")), sld("A mango has how many big seeds? Slide.", { min: 0, max: 5, step: 1 }, 1, 0, o("One.", "1."))),
  ],
})];
