// Class 2 Science topic 11: food chains (England Year 3/4).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const need = {
  id: "need", kind: "learn", title: "Who eats what?",
  words: { "food chain": "Who eats what, in order.", energy: "Power that living things need." },
  stops: [
    ["Living things need food", "All living things need **energy**.", "Food gives animals energy.",
      [X("Eating", "meadow", ["Grass", "Grass grows with sunlight.", [["🌿", 30, 65]]], ["Rabbit", "A rabbit eats the grass.", [["🐇", 65, 60]]])],
      mc("Why do animals eat?", "to get energy", [["to get taller ears", "No."], ["to change colour", "No."]], o("Power.", "Energy."))],
    ["A chain", "A **food chain** shows who eats what.", "Arrows mean 'is eaten by'.",
      [P(1, "A rabbit eats grass in a meadow.", "A rabbit on green grass.")],
      mc("What do the arrows in a food chain show?", "where the energy goes", [["where the wind blows", "No."], ["how fast animals run", "No."]], o("Energy.", "Arrows."))],
  ],
  sum: ["Living things need energy", "Chains show eating", "Arrows show energy"],
  mini: [
    mc("Power for living things is...", "energy", [["echo", "Sound."], ["edge", "No."]], o("Power.", "Energy.")),
    mc("A rabbit mainly eats...", "plants", [["rocks", "No."], ["metal", "No."]], o("Green.", "Plants.")),
    tf("A food chain shows who eats what.", true, o("Yes.", "Yes.")),
  ],
};

const makers = {
  id: "makers", kind: "try", title: "Plants start it",
  words: { producer: "A living thing that makes its own food.", consumer: "A living thing that eats other things." },
  stops: [
    ["Plants make food", "Green plants are **producer**s.", "They use sunlight to make food.",
      [P(2, "A green leaf makes food using sunlight.", "Green leaves in sunlight."), E("The sun.", "☀️", "Start.")],
      mc("Which is a producer?", "a grass plant", [["a fox", "It eats."], ["a frog", "It eats."]], o("Makes food.", "Grass."))],
    ["Eaters", "Animals are **consumer**s.", "They eat plants or other animals.",
      [X("Pond chain", "pond", ["Weed", "Pond weed.", [["🌿", 20, 70]]], ["Fish", "A fish eats weed.", [["🐟", 50, 55]]], ["Bird", "A heron eats the fish.", [["🦢", 80, 40]]]),
       HANDS("Build with a grown-up.", "Paper chain", ["Paper strips", "Pens", "Glue"], ["Write one living thing per strip.", "Make loops in order.", "Start with a plant.", "Say who eats who."])],
      tf("All food chains start with a plant.", true, o("Mostly yes.", "Yes."))],
  ],
  sum: ["Plants make food", "Animals eat", "Chains start with plants"],
  mini: [
    mc("A living thing that makes its food is a...", "producer", [["painter", "No."], ["passenger", "No."]], o("Makes.", "Producer.")),
    mc("A living thing that eats others is a...", "consumer", [["carpenter", "No."], ["collector", "No."]], o("Eats.", "Consumer.")),
    tf("A sheep is a consumer.", true, o("Yes.", "Yes.")),
  ],
};

const groups = {
  id: "groups", kind: "play", title: "Predators and prey",
  words: { predator: "An animal that hunts others.", prey: "An animal that is hunted.", herbivore: "An animal that eats only plants." },
  stops: [
    ["Hunters", "A **predator** hunts.", "The hunted animal is **prey**.",
      [X("Hunting", "forest", ["Mouse", "A small mouse.", [["🐁", 35, 70]]], ["Owl", "An owl hunts mice.", [["🦉", 65, 35]]]),
       GAME("Match the pairs.", "memory_match", "Food pairs", "Find the matching pairs.", ["🌿", "🐇", "🦊", "🐟", "🦉", "🐁"])],
      mc("In 'owl eats mouse', which is prey?", "the mouse", [["the owl", "Hunter."], ["the grass", "Plant."]], o("Hunted.", "Mouse."))],
    ["Plant eaters", "A **herbivore** eats only plants.", "A cow is a herbivore.",
      [P(3, "A cow grazes on grass.", "A cow in a field.")],
      tf("A lion is a herbivore.", false, o("It eats meat.", "No."))],
  ],
  sum: ["Predators hunt", "Prey is hunted", "Herbivores eat plants"],
  mini: [
    mc("An animal that hunts is a...", "predator", [["producer", "Plant."], ["pebble", "No."]], o("Hunts.", "Predator.")),
    mc("A rabbit hunted by a fox is...", "prey", [["predator", "Hunter."], ["producer", "Plant."]], o("Hunted.", "Prey.")),
    tf("A giraffe eats plants.", true, o("Yes.", "Yes.")),
  ],
};

const change = {
  id: "change", kind: "use", title: "If one changes",
  words: { habitat: "The home of a living thing.", protect: "Keep safe." },
  stops: [
    ["Fewer plants", "If plants vanish, rabbits go hungry.", "Then foxes go hungry too.",
      [X("Chain effect", "meadow", ["Gone", "The grass dries up.", [["🍂", 25, 65]]], ["Hungry", "Rabbits have less food.", [["🐇", 55, 60]]], ["Hungry", "Foxes have less too.", [["🦊", 80, 55]]])],
      mc("If there are fewer rabbits, foxes may...", "have less food", [["grow wings", "No."], ["eat rocks", "No."]], o("Food.", "Less."))],
    ["Care", "We can **protect** every **habitat**.", "Plant trees and keep ponds clean.",
      [E("A young tree.", "🌱", "Plant one.")],
      tf("Clean ponds help living things.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Chains are linked", "One change matters", "Protect habitats"],
  mini: [
    mc("The home of a living thing is its...", "habitat", [["habit", "Behaviour."], ["hat", "No."]], o("Home.", "Habitat.")),
    mc("To keep something safe is to...", "protect", [["throw", "No."], ["break", "No."]], o("Safe.", "Protect.")),
    tf("Removing one link can affect others.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "science-class-2-food-chains", subject: "science", cls: 2, topic: 11, title: "Food Chains", unit: "Living things",
  summary: "Follow energy from plants to animals, learn producers, consumers, predators and prey.",
  objectives: ["Read a food chain", "Know producers and consumers", "Name predators and prey", "Explain changes"],
  can: ["I can follow a food chain", "I can find the producer", "I can name prey", "I can say why chains matter"],
  real: "Gardens, ponds and farms are full of food chains.",
  std: [NC("4S1", "Construct and interpret a variety of food chains, identifying producers, predators and prey"), NC("3S1", "Identify that animals get nutrition from what they eat")],
  warm: [mc("What do plants need to grow?", "light and water", [["sweets", "No."], ["shoes", "No."]], o("Grow.", "Light and water.")), mc("Which is an animal?", "a frog", [["a stone", "No."], ["a chair", "No."]], o("Alive.", "Frog.")), tf("Animals need food.", true, o("Yes.", "Yes."))],
  parts: [need, makers, groups, change],
  oak: { programme: "science-primary-year-4", units: ["living-things-food-chains"], lessons: ["food-chains"], words: ["producer", "predator", "prey"],
    mis: [["Children may draw arrows the wrong way", ["q6", "q13"]], ["Children may think plants eat", ["q2", "q9"]], ["Children may think only big animals are predators", ["q8", "q17"]]] },
  clip: { title: "Leo the leaf-eater", caption: "Follow energy in a meadow.", backdrop: "meadow", scenes: [
    ["Sun.", "The sun shines on grass.", [["☀️", 70, 20], ["🌿", 40, 70]]],
    ["Grass.", "Grass makes its own food.", [["🌿", 50, 65]]],
    ["Bug.", "A grasshopper nibbles it.", [["🦗", 50, 60]]],
    ["Frog.", "A frog catches the bug.", [["🐸", 50, 60]]],
    ["Snake.", "A snake finds the frog.", [["🐍", 50, 60]]],
    ["Bird.", "An eagle spots the snake.", [["🦅", 55, 30]]],
    ["Chain.", "That is a food chain.", [["🌿", 20, 65], ["🦗", 40, 60], ["🐸", 60, 60], ["🦅", 80, 40]]],
  ] },
  quiz: [
    Q("need", "recall", "n.fact", mc("What is a food chain?", "who eats what, in order", [["a metal chain", "No."], ["a shop list", "No."]], o("Order.", "Who eats what.")), mc("What do all living things need?", "energy", [["money", "No."], ["shoes", "No."]], o("Power.", "Energy."))),
    Q("makers", "recall", "m.fact", mc("Which living things make their own food?", "plants", [["animals", "They eat."], ["rocks", "Not alive."]], o("Sunlight.", "Plants.")), mc("A consumer is a living thing that...", "eats other things", [["makes food from light", "Producer."], ["never eats", "No."]], o("Eats.", "Eats."))),
    Q("groups", "recall", "g.fact", mc("An animal that eats only plants is a...", "herbivore", [["carnivore", "Meat."], ["producer", "Plant."]], o("Plant eater.", "Herbivore.")), mc("The hunted animal is the...", "prey", [["predator", "Hunter."], ["parent", "No."]], o("Hunted.", "Prey."))),
    Q("change", "recall", "c.fact", mc("A pond or forest where a creature lives is a...", "habitat", [["harbour", "Boats."], ["handle", "No."]], o("Home.", "Habitat.")), mc("To keep safe is to...", "protect", [["pollute", "Harm."], ["pick", "No."]], o("Safe.", "Protect."))),
    Q("need", "recall", "n.fact2", mc("Where does the energy in a food chain start?", "the Sun", [["the Moon", "No light of its own."], ["a rock", "No."]], o("Light.", "Sun.")), mc("Which comes first in a chain?", "a plant", [["a lion", "Later."], ["a hawk", "Later."]], o("Start.", "Plant."))),
    Q("need", "reason", "r.arrow", mc("grass → rabbit → fox. Which way does energy go?", "grass to rabbit to fox", [["fox to grass", "Backwards."], ["rabbit to grass", "Backwards."]], o("Follow arrows.", "Grass first.")), mc("Why is grass first?", "it makes its own food", [["it runs fast", "No."], ["it is the biggest", "No."]], o("Producer.", "Makes."))),
    Q("makers", "reason", "r.plant", mc("Why do plants need sunlight?", "to make food", [["to stay quiet", "No."], ["to walk", "No."]], o("Light.", "Food.")), mc("If a plant is in a dark box for weeks, it...", "cannot make enough food", [["grows very well", "No."], ["starts hunting", "No."]], o("No light.", "No food."))),
    Q("groups", "reason", "r.hunt", mc("Why do owls have sharp claws?", "to catch prey", [["to dig for gold", "No."], ["to make food from light", "No."]], o("Catch.", "Prey.")), mc("A frog eats insects, and a snake eats frogs. The frog is...", "both predator and prey", [["only a producer", "No."], ["only a plant", "No."]], o("Middle.", "Both."))),
    Q("change", "reason", "r.gone", mc("If frogs disappear, insects may...", "increase", [["vanish too", "Less eating."], ["turn green", "No."]], o("No frogs.", "More bugs.")), mc("If grass dies, rabbits may...", "go hungry", [["grow tall", "No."], ["sing loudly", "No."]], o("Food.", "Hungry."))),
    Q("change", "reason", "r.care", mc("Why keep a pond clean?", "living things there need it", [["so it looks square", "No."], ["to make it dry", "No."]], o("Care.", "Living.")), mc("Which helps a habitat?", "planting native trees", [["dumping rubbish", "Harmful."], ["cutting all plants", "Harmful."]], o("Help.", "Trees."))),
    Q("makers", "reason", "m.why", mc("Could a chain exist with no plants?", "no, they make the first food", [["yes, rocks make food", "No."], ["yes, air is food", "No."]], o("Start.", "Plants.")), mc("Which is the producer in: pond weed → snail → duck?", "pond weed", [["snail", "Eats."], ["duck", "Eats."]], o("Plant.", "Weed."))),
    Q("makers", "reason", "m.pick", ms("Which are producers? Pick two.", ["grass", "tree"], ["rabbit", "hawk"], o("Plants.", "Two.")), ms("Which are consumers? Pick two.", ["goat", "frog"], ["rose", "moss"], o("Animals.", "Two."))),
    Q("groups", "reason", "g.pick", ms("Which are predators? Pick two.", ["eagle", "cat"], ["cabbage", "carrot"], o("Hunt.", "Two.")), ms("Which are herbivores? Pick two.", ["cow", "giraffe"], ["shark", "tiger"], o("Plants.", "Two."))),
    Q("change", "reason", "c.pick", ms("Which help habitats? Pick two.", ["planting trees", "picking up litter"], ["pouring oil in water", "burning bushes"], o("Care.", "Two.")), ms("What could happen if plants die? Pick two.", ["rabbits go hungry", "foxes go hungry"], ["rocks grow", "the Sun stops"], o("Chain.", "Two."))),
    Q("need", "apply", "a.tf", tf("Arrows point from the food to the eater.", true, o("Yes.", "Yes.")), tf("Arrows point to the animal that is eaten.", false, o("Other way.", "No."))),
    Q("makers", "apply", "b.tf", tf("Plants are producers.", true, o("Yes.", "Yes.")), tf("A tiger is a producer.", false, o("It eats.", "No."))),
    Q("groups", "apply", "c.tf", tf("Some animals are both predators and prey.", true, o("Yes.", "Yes.")), tf("A herbivore eats mostly meat.", false, o("Plants.", "No."))),
    Q("need", "apply", "d.st", st("Type the word for the order of who eats what: food ...", ["chain"], o("ch...", "chain.")), st("Type what animals get from food.", ["energy"], o("e...", "energy."))),
    Q("makers", "apply", "e.st", st("Type the word for a living thing that makes its food.", ["producer"], o("pro...", "producer.")), st("Type the word for a living thing that eats others.", ["consumer"], o("con...", "consumer."))),
    Q("groups", "apply", "f.st", st("Type the word for a hunting animal.", ["predator"], o("pre...", "predator.")), st("Type the word for a hunted animal.", ["prey"], o("p...", "prey."))),
    Q("makers", "apply", "g.fill", fill("Finish the chain fact.", "{b1} make food using {b2}.", [["Plants", "Foxes", "Stones"], ["sunlight", "sand", "noise"]], o("Start.", "Plants sunlight.")), fill("Finish the chain.", "grass → {b1} → {b2}", [["rabbit", "rock", "cloud"], ["fox", "daisy", "tap"]], o("Order.", "rabbit fox."))),
    Q("change", "apply", "h.fill", fill("Finish the care rule.", "{b1} the pond so animals can {b2}.", [["Clean", "Burn", "Block"], ["live", "leave", "hide"]], o("Care.", "Clean live.")), fill("Finish the effect.", "Fewer plants mean less {b1} for {b2}.", [["food", "rain", "noise"], ["rabbits", "rocks", "clouds"]], o("Chain.", "food rabbits."))),
    Q("need", "apply", "i.match", mat("Match eater to food.", [["rabbit", "grass"], ["frog", "insect"], ["owl", "mouse"]], o("Food.", "Right pairs.")), mat("Match animal to chain role.", [["grass", "producer"], ["fox", "predator"], ["mouse", "prey"]], o("Role.", "Right pairs."))),
    Q("groups", "apply", "j.match", mat("Match word to meaning.", [["predator", "hunts"], ["prey", "is hunted"], ["herbivore", "eats plants"]], o("Words.", "Right pairs.")), mat("Match animal to diet.", [["cow", "grass"], ["cat", "mice"], ["caterpillar", "leaves"]], o("Diet.", "Right pairs."))),
    Q("need", "apply", "k.order", ord("Order the meadow chain.", ["grass", "grasshopper", "frog"], o("Plant first.", "Right order.")), ord("Order the pond chain.", ["pond weed", "fish", "heron"], o("Plant first.", "Right order."))),
    Q("change", "apply", "l.order", ord("Order what happens.", ["grass dries up", "rabbits go hungry", "foxes go hungry"], o("Plants first.", "Right order.")), ord("Order how to help.", ["see litter", "pick it up", "bin it"], o("See first.", "Right order."))),
    Q("makers", "apply", "m.hot", hot("Tap the producer.", [["🌿", "plant", 25, 50], ["🦊", "fox", 75, 50]], ["plant"], { ...o("Makes food.", "plant."), labels: true }), hot("Tap what gives plants light.", [["☀️", "sun", 25, 50], ["🪨", "rock", 75, 50]], ["sun"], { ...o("Light.", "sun."), labels: true })),
    Q("groups", "apply", "n.hot", hot("Tap the predator.", [["🦉", "owl", 25, 50], ["🐁", "mouse", 75, 50]], ["owl"], { ...o("Hunts.", "owl."), labels: true }), hot("Tap the herbivore.", [["🐄", "cow", 25, 50], ["🦁", "lion", 75, 50]], ["cow"], { ...o("Plants.", "cow."), labels: true })),
    Q("need", "apply", "o.slider", sld("grass → bug → frog → snake. Slide the number of links.", { min: 0, max: 8, step: 1 }, 4, 0, o("Count.", "4.")), sld("How many animals are in leaf → slug → hen?", { min: 0, max: 5, step: 1 }, 2, 0, o("Slug and hen.", "2."))),
    Q("change", "apply", "p.slider", sld("There were 9 frogs and 4 left. Slide frogs left.", { min: 0, max: 10, step: 1 }, 5, 0, o("9−4.", "5.")), sld("You plant 3 trees, then 3 more. Slide trees.", { min: 0, max: 10, step: 1 }, 6, 0, o("3+3.", "6."))),
  ],
})];
