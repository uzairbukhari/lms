// Class 5 Science topic 9: life cycles of animals (England Year 5).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const mammals = {
  id: "mammals", kind: "learn", title: "Mammals and birds",
  words: { mammal: "An animal whose young feed on milk.", "life cycle": "The stages an animal goes through.", gestation: "The time a baby grows inside its mother." },
  stops: [
    ["Born or hatched", "Most **mammal**s are born alive.", "Their mothers feed them milk. Birds hatch from eggs.",
      [X("Two beginnings", "farm", ["Calf", "A calf is born.", [["🐄", 30, 55], ["🐮", 45, 65]]], ["Chick", "A chick hatches.", [["🥚", 65, 60], ["🐣", 80, 55]]])],
      mc("How do birds begin life?", "they hatch from eggs", [["they are born from milk", "No."], ["they grow from seeds", "No."]], o("Eggs.", "Hatch."))],
    ["Growing inside", "**Gestation** is the time inside the mother.", "A mouse needs about three weeks. An elephant needs about 22 months.",
      [P(1, "Elephants carry their young for a long time.", "An elephant and calf.")],
      tf("Larger mammals often have longer gestation.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Mammals feed milk", "Birds hatch", "Gestation varies"],
  mini: [
    mc("The time a baby grows inside its mother is...", "gestation", [["germination", "Seeds."], ["migration", "Moving."]], o("Inside.", "Gestation.")),
    mc("Which is a mammal?", "a cow", [["a frog", "Amphibian."], ["a hen", "Bird."]], o("Milk.", "Cow.")),
    tf("Mammals feed their young milk.", true, o("Yes.", "Yes.")),
  ],
};

const insects = {
  id: "insects", kind: "try", title: "Insects change shape",
  words: { metamorphosis: "A big change in body shape while growing.", larva: "The young form of an insect.", pupa: "The stage where the body changes." },
  stops: [
    ["Four stages", "A butterfly shows full **metamorphosis**.", "Egg, **larva**, **pupa**, adult.",
      [X("Butterfly story", "meadow", ["Egg", "A tiny egg on a leaf.", [["🥚", 20, 55, "egg"]]], ["Larva", "A caterpillar eats leaves.", [["🐛", 40, 55, "larva"]]], ["Pupa", "It changes in a case.", [["🟤", 60, 55, "pupa"]]], ["Adult", "A butterfly flies out.", [["🦋", 80, 40, "adult"]]]),
       HANDS("Act it out with a family member.", "Become a butterfly", ["A blanket", "A paper leaf"], ["Curl like an egg.", "Crawl like a caterpillar.", "Wrap up as a pupa.", "Open your arms to fly."])],
      mc("Which stage is a caterpillar?", "larva", [["pupa", "The case."], ["adult", "Butterfly."]], o("Eating.", "Larva."))],
    ["Partial change", "Grasshoppers change step by step.", "The young look like small adults.",
      [E("A young grasshopper.", "🦗", "Small adult shape.")],
      tf("A grasshopper has a pupa stage.", false, o("It grows step by step.", "No."))],
  ],
  sum: ["Egg then larva", "Pupa then adult", "Some change step by step"],
  mini: [
    mc("The big change in an insect's body is...", "metamorphosis", [["migration", "Travel."], ["hibernation", "Winter sleep."]], o("Change.", "Metamorphosis.")),
    mc("After the pupa comes the...", "adult", [["egg", "First."], ["larva", "Before."]], o("Fly.", "Adult.")),
    tf("A larva is a young insect.", true, o("Yes.", "Yes.")),
  ],
};

const amphib = {
  id: "amphib", kind: "play", title: "Frogs",
  words: { amphibian: "An animal that lives in water when young, then on land.", gills: "Parts that breathe in water.", tadpole: "A young frog that lives in water." },
  stops: [
    ["Water to land", "A frog is an **amphibian**.", "Its young, a **tadpole**, breathes with **gills**.",
      [X("Pond life", "pond", ["Spawn", "Eggs float in water.", [["🫧", 25, 60, "eggs"]]], ["Tadpole", "A tadpole swims.", [["🐟", 45, 65, "tadpole"]]], ["Froglet", "Legs grow.", [["🐸", 65, 55, "froglet"]]], ["Frog", "The frog hops on land.", [["🐸", 80, 45, "frog"]]]),
       GAME("Match the animal stages.", "memory_match", "Stage pairs", "Find the matching pairs.", ["🥚", "🐣", "🐛", "🦋", "🐸", "🐄"])],
      mc("How does a young tadpole breathe?", "with gills", [["with lungs only", "Later."], ["with leaves", "No."]], o("Water.", "Gills."))],
    ["Lungs later", "Adult frogs use lungs.", "Their tails shrink away.",
      [P(3, "A frog can live in water and on land.", "A frog near water."), E("A small frog.", "🐸", "Tail gone.")],
      tf("Adult frogs have long tails.", false, o("The tail goes.", "No."))],
  ],
  sum: ["Eggs in water", "Tadpoles use gills", "Frogs use lungs"],
  mini: [
    mc("A young frog is called a...", "tadpole", [["calf", "Cow."], ["kitten", "Cat."]], o("Water.", "Tadpole.")),
    mc("Frogs are...", "amphibians", [["mammals", "No milk."], ["birds", "No."]], o("Water and land.", "Amphibians.")),
    tf("Tadpoles breathe with gills.", true, o("Yes.", "Yes.")),
  ],
};

const compare = {
  id: "compare", kind: "use", title: "Compare and protect",
  words: { offspring: "The young of a living thing.", habitat: "The natural home of a living thing." },
  stops: [
    ["Many or few", "Frogs lay hundreds of eggs.", "Elephants usually have one calf. Few **offspring** get more care.",
      [X("Care and numbers", "forest", ["Many", "Lots of eggs, little care.", [["🫧", 30, 55], ["🐸", 45, 60]]], ["One", "One calf, much care.", [["🐘", 70, 55], ["💛", 60, 35]]])],
      mc("Which usually has one young at a time?", "an elephant", [["a frog", "Hundreds."], ["a butterfly", "Many eggs."]], o("Big.", "Elephant."))],
    ["Safe homes", "Each stage needs a **habitat**.", "If ponds dry up, frogs cannot lay eggs.",
      [P(2, "A healthy pond is home for frogs.", "A pond with plants.")],
      tf("Protecting habitats protects life cycles.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Numbers vary", "Care varies", "Protect homes"],
  mini: [
    mc("The young of an animal are its...", "offspring", [["outfits", "No."], ["offices", "No."]], o("Young.", "Offspring.")),
    mc("An animal's natural home is its...", "habitat", [["habit", "Routine."], ["hat", "No."]], o("Home.", "Habitat.")),
    tf("A frog lays many eggs.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "science-class-5-animal-life-cycles", subject: "science", cls: 5, topic: 9, title: "Animal Life Cycles", unit: "Living things",
  summary: "Compare the life cycles of mammals, birds, insects and amphibians.",
  objectives: ["Describe mammal and bird cycles", "Explain metamorphosis", "Order a frog's cycle", "Compare offspring and care"],
  can: ["I can compare life cycles", "I can explain metamorphosis", "I can order frog stages", "I can say why habitats matter"],
  real: "Farmers and conservationists need to know how animals grow.",
  std: [NC("5L1", "Describe the differences in the life cycles of a mammal, an amphibian, an insect and a bird"), NC("5L2", "Describe the life process of reproduction in some plants and animals")],
  warm: [mc("Which part of a flower makes pollen?", "stamen", [["carpel", "Holds ovules."], ["petal", "Attracts."]], o("Last topic.", "Stamen.")), mc("Which animal lays eggs?", "a hen", [["a cow", "Gives birth."], ["a cat", "Gives birth."]], o("Bird.", "Hen.")), tf("All living things reproduce.", true, o("Yes.", "Yes."))],
  parts: [mammals, insects, amphib, compare],
  oak: { programme: "science-primary-year-5", units: ["reproduction-and-life-cycles-animals"], lessons: ["life-cycles-of-animals", "metamorphosis"], words: ["metamorphosis", "gestation", "offspring"],
    mis: [["Children may think all insects have a pupa", ["q9", "q16"]], ["Children may think tadpoles are fish", ["q8", "q11"]], ["Children may think all animals look like their parents from birth", ["q6", "q14"]]] },
  clip: { title: "Iman's pond watch", caption: "Iman watches a pond all spring.", backdrop: "pond", scenes: [
    ["Pond.", "Iman finds a quiet pond.", [["👧", 30, 55, "Iman"]]],
    ["Eggs.", "Clear eggs float in water.", [["🫧", 55, 65]]],
    ["Tadpoles.", "Days later, tadpoles swim.", [["🐟", 55, 65]]],
    ["Legs.", "Little legs start to grow.", [["🐸", 55, 60]]],
    ["Hop.", "A frog hops onto land.", [["🐸", 75, 50]]],
    ["Notes.", "She draws each stage.", [["✏️", 50, 45], ["📄", 60, 60]]],
    ["Care.", "She leaves the pond clean.", [["🌿", 50, 55], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("mammals", "recall", "m.fact", mc("The time a mammal grows inside its mother is...", "gestation", [["metamorphosis", "Insects."], ["pollination", "Plants."]], o("Inside.", "Gestation.")), mc("Animals that feed young with milk are...", "mammals", [["insects", "No."], ["amphibians", "No."]], o("Milk.", "Mammals."))),
    Q("insects", "recall", "i.fact", mc("A butterfly's caterpillar stage is the...", "larva", [["pupa", "Case."], ["spawn", "Frog eggs."]], o("Young.", "Larva.")), mc("The case stage between larva and adult is the...", "pupa", [["egg", "First."], ["calf", "Cow."]], o("Change.", "Pupa."))),
    Q("amphib", "recall", "a.fact", mc("Which breathes in water when young?", "a tadpole", [["a chick", "Air."], ["a calf", "Air."]], o("Pond.", "Tadpole.")), mc("Frogs lay eggs in...", "water", [["sand only", "No."], ["trees only", "No."]], o("Pond.", "Water."))),
    Q("compare", "recall", "c.fact", mc("An animal's young are called...", "offspring", [["outsides", "No."], ["options", "No."]], o("Young.", "Offspring.")), mc("A natural home is a...", "habitat", [["harbour", "Ships."], ["habit", "Routine."]], o("Home.", "Habitat."))),
    Q("mammals", "recall", "m.fact2", mc("Which hatches from an egg?", "a duck", [["a goat", "Born live."], ["a horse", "Born live."]], o("Bird.", "Duck.")), mc("A baby cow is a...", "calf", [["chick", "Hen."], ["cub", "Bear."]], o("Cow.", "Calf."))),
    Q("insects", "reason", "r.meta", mc("Why is a butterfly's change called full metamorphosis?", "the body changes completely in a pupa", [["it only grows bigger", "No."], ["it never eats", "No."]], o("Pupa.", "Complete.")), mc("A young grasshopper looks like an adult. It shows...", "partial change", [["full metamorphosis", "No pupa."], ["no growth", "It grows."]], o("No pupa.", "Partial."))),
    Q("insects", "reason", "r.eat", mc("Why does a caterpillar eat so much?", "it needs energy to grow and change", [["to make noise", "No."], ["to weigh leaves", "No."]], o("Energy.", "Grow.")), mc("Why is the pupa stage important?", "the body rebuilds into an adult", [["it lays eggs", "Adult does."], ["it is for swimming", "No."]], o("Rebuild.", "Adult."))),
    Q("amphib", "reason", "r.gill", mc("Why do frogs need lungs as adults?", "they breathe air on land", [["to swim faster", "No."], ["to lay eggs", "No."]], o("Air.", "Land.")), mc("Why does a tadpole have a tail?", "to swim", [["to fly", "No."], ["to chew", "No."]], o("Water.", "Swim."))),
    Q("mammals", "reason", "r.gest", mc("Which likely has the longest gestation?", "an elephant", [["a mouse", "Short."], ["a rabbit", "Short."]], o("Big.", "Elephant.")), mc("Why might a calf need long care?", "it is learning to feed and survive", [["it cannot drink milk", "It can."], ["calves lay eggs", "No."]], o("Learn.", "Care."))),
    Q("compare", "reason", "r.many", mc("Why do frogs lay many eggs?", "many will not survive", [["all will live", "No."], ["eggs are heavy", "No."]], o("Survive.", "Few live.")), mc("Why can a mammal have fewer young?", "they give them much care", [["they are all eaten", "No."], ["they never feed them", "No."]], o("Care.", "Care."))),
    Q("compare", "reason", "r.home", mc("A pond is filled in. What happens to frogs?", "they lose a place to lay eggs", [["they grow gills again", "No."], ["they move into nests", "No."]], o("Eggs.", "No place.")), mc("Why protect habitats?", "every life stage needs a home", [["to stop rain", "No."], ["for decoration only", "No."]], o("Stages.", "Home."))),
    Q("mammals", "reason", "m.pick", ms("Which give birth to live young? Pick two.", ["cow", "cat"], ["hen", "frog"], o("Mammals.", "Two.")), ms("Which lay eggs? Pick two.", ["duck", "frog"], ["goat", "human"], o("Eggs.", "Two."))),
    Q("insects", "reason", "i.pick", ms("Which have a pupa? Pick two.", ["butterfly", "beetle"], ["grasshopper", "cockroach"], o("Full change.", "Two.")), ms("Which are insect stages? Pick two.", ["larva", "pupa"], ["calf", "fledgling"], o("Insect.", "Two."))),
    Q("amphib", "reason", "a.pick", ms("Which happen as a tadpole grows? Pick two.", ["legs grow", "tail shrinks"], ["it gets feathers", "it grows fur"], o("Change.", "Two.")), ms("Which are true of frogs? Pick two.", ["young live in water", "adults can live on land"], ["they feed milk", "they hatch chicks"], o("Amphibian.", "Two."))),
    Q("mammals", "apply", "a.tf", tf("Gestation is the time inside the mother.", true, o("Yes.", "Yes.")), tf("All birds give birth to live young.", false, o("They lay eggs.", "No."))),
    Q("insects", "apply", "b.tf", tf("A butterfly starts as an egg.", true, o("Yes.", "Yes.")), tf("A pupa eats leaves all day.", false, o("It rests and changes.", "No."))),
    Q("amphib", "apply", "c.tf", tf("A tadpole lives in water.", true, o("Yes.", "Yes.")), tf("Adult frogs breathe only with gills.", false, o("Lungs.", "No."))),
    Q("insects", "apply", "d.st", st("Type the first stage of a butterfly's life.", ["egg"], o("e...", "egg.")), st("Type the adult of a caterpillar.", ["butterfly", "moth"], o("b...", "butterfly."))),
    Q("amphib", "apply", "e.st", st("Type the young frog's name.", ["tadpole"], o("t...", "tadpole.")), st("Type the group frogs belong to.", ["amphibian", "amphibians"], o("am...", "amphibian."))),
    Q("compare", "apply", "f.st", st("Type the word for an animal's young.", ["offspring"], o("o...", "offspring.")), st("Type the word for an animal's home.", ["habitat"], o("h...", "habitat."))),
    Q("insects", "apply", "g.fill", fill("Finish the butterfly cycle.", "Egg, {b1}, {b2}, adult.", [["larva", "calf", "chick"], ["pupa", "root", "milk"]], o("Order.", "larva, pupa.")), fill("Finish the change fact.", "A {b1} changes inside a {b2}.", [["caterpillar", "puppy", "duckling"], ["pupa", "nest", "pouch"]], o("Case.", "caterpillar, pupa."))),
    Q("amphib", "apply", "h.fill", fill("Finish the frog fact.", "Tadpoles use {b1}; frogs use {b2}.", [["gills", "wings", "horns"], ["lungs", "roots", "fins"]], o("Breathe.", "gills, lungs.")), fill("Finish the water fact.", "Frogs lay {b1} in {b2}.", [["eggs", "seeds", "milk"], ["water", "sand", "clouds"]], o("Pond.", "eggs, water."))),
    Q("mammals", "apply", "i.match", mat("Match animal to start.", [["cow", "born live"], ["hen", "hatches"], ["frog", "eggs in water"]], o("Start.", "Right pairs.")), mat("Match young to adult.", [["calf", "cow"], ["chick", "hen"], ["tadpole", "frog"]], o("Young.", "Right pairs."))),
    Q("compare", "apply", "j.match", mat("Match word to meaning.", [["gestation", "time inside"], ["pupa", "changing stage"], ["habitat", "natural home"]], o("Words.", "Right pairs.")), mat("Match animal to group.", [["frog", "amphibian"], ["cat", "mammal"], ["bee", "insect"]], o("Groups.", "Right pairs."))),
    Q("insects", "apply", "k.order", ord("Order the butterfly stages.", ["egg", "larva", "pupa"], o("Egg first.", "Right order.")), ord("Order these later stages.", ["larva", "pupa", "adult"], o("Larva first.", "Right order."))),
    Q("amphib", "apply", "l.order", ord("Order the frog stages.", ["eggs", "tadpole", "frog"], o("Eggs first.", "Right order.")), ord("Order how legs appear.", ["tadpole", "froglet", "adult frog"], o("Young first.", "Right order."))),
    Q("insects", "apply", "m.hot", hot("Tap the larva.", [["🐛", "caterpillar", 25, 50], ["🦋", "butterfly", 75, 50]], ["caterpillar"], { ...o("Young.", "caterpillar."), labels: true }), hot("Tap the adult insect.", [["🐛", "caterpillar", 25, 50], ["🦋", "butterfly", 75, 50]], ["butterfly"], { ...o("Wings.", "butterfly."), labels: true })),
    Q("mammals", "apply", "n.hot", hot("Tap the mammal.", [["🐄", "cow", 25, 50], ["🐔", "hen", 75, 50]], ["cow"], { ...o("Milk.", "cow."), labels: true }), hot("Tap what hatches.", [["🐣", "chick", 25, 50], ["🐐", "kid goat", 75, 50]], ["chick"], { ...o("Egg.", "chick."), labels: true })),
    Q("insects", "apply", "o.slider", sld("Stages in a butterfly's life. Slide.", { min: 0, max: 8, step: 1 }, 4, 0, o("Count.", "4.")), sld("Stages: egg, young, adult. Slide how many.", { min: 0, max: 8, step: 1 }, 3, 0, o("Count.", "3."))),
    Q("mammals", "apply", "p.slider", sld("A mouse gestation is about 3 weeks. Slide days.", { min: 0, max: 40, step: 1 }, 21, 1, o("3×7.", "21.")), sld("A cat has 2 litters of 4 kittens. Slide kittens.", { min: 0, max: 16, step: 1 }, 8, 0, o("2×4.", "8."))),
  ],
})];
