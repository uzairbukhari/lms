// Class 5 Science topic 12: microbes and classification (England Year 6 content).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const sort = {
  id: "sort", kind: "learn", title: "Sorting living things",
  words: { classify: "Sort into groups by features.", vertebrate: "An animal with a backbone.", invertebrate: "An animal without a backbone." },
  stops: [
    ["Why group?", "Scientists **classify** living things.", "Groups share features.",
      [X("Sorting", "farm", ["Animals", "Animals move and eat.", [["🐘", 30, 55]]], ["Plants", "Plants make food.", [["🌳", 70, 55]]])],
      mc("To sort into groups by features is to...", "classify", [["decorate", "No."], ["digest", "Food."]], o("Sort.", "Classify."))],
    ["Backbones", "**Vertebrate**s have a backbone.", "**Invertebrate**s do not.",
      [P(1, "A snail has no backbone.", "A snail on a leaf.")],
      mc("Which is an invertebrate?", "a snail", [["a frog", "Has a backbone."], ["a cat", "Has a backbone."]], o("No bones.", "Snail."))],
  ],
  sum: ["Classify by features", "Backbone or not", "Plants and animals"],
  mini: [
    mc("An animal with a backbone is a...", "vertebrate", [["fungus", "Not animal."], ["virus", "No."]], o("Spine.", "Vertebrate.")),
    mc("A spider is...", "an invertebrate", [["a mammal", "No."], ["a fish", "No."]], o("No backbone.", "Invertebrate.")),
    tf("A fish is a vertebrate.", true, o("Yes.", "Yes.")),
  ],
};

const groups = {
  id: "groups", kind: "try", title: "Animal groups",
  words: { mammal: "Has hair and feeds babies milk.", reptile: "Has dry scales.", amphibian: "Lives in water and on land." },
  stops: [
    ["Five vertebrates", "**Mammal**s, birds, fish, **reptile**s, **amphibian**s.", "Each has its own features.",
      [X("Meet them", "pond", ["Frog", "Moist skin.", [["🐸", 30, 55]]], ["Lizard", "Dry scales.", [["🦎", 70, 55]]])],
      mc("Which animal feeds its babies milk?", "a dolphin", [["a shark", "Fish."], ["a crocodile", "Reptile."]], o("Mammal.", "Dolphin."))],
    ["Keys", "A key asks yes or no questions.", "It names a creature.",
      [HANDS("Make with a grown-up.", "Sorting key", ["Animal pictures", "Paper"], ["Pick five animals.", "Ask one yes or no question.", "Split them into piles.", "Keep asking until each is alone."]), E("A magnifier.", "🔍", "Look.")],
      tf("A key can use yes or no questions.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Five vertebrate groups", "Use features", "Keys help name"],
  mini: [
    mc("Dry scales suggest a...", "reptile", [["mammal", "Hair."], ["bird", "Feathers."]], o("Scales.", "Reptile.")),
    mc("Feathers suggest a...", "bird", [["fish", "Scales, gills."], ["amphibian", "Moist skin."]], o("Feathers.", "Bird.")),
    tf("A whale is a fish.", false, o("Mammal.", "No.")),
  ],
};

const tiny = {
  id: "tiny", kind: "play", title: "Microbes",
  words: { microbe: "A living thing too small to see.", bacteria: "Tiny single-celled microbes.", virus: "A tiny germ that needs cells to copy itself." },
  stops: [
    ["Too small to see", "A **microbe** needs a microscope.", "Some are **bacteria**, some are **virus**es.",
      [X("Zoom in", "lab", ["Germ", "Far too small to see.", [["🦠", 50, 50]]], ["Scope", "A microscope magnifies.", [["🔬", 75, 55]]]),
       GAME("Match the microbe ideas.", "memory_match", "Microbe pairs", "Find the matching pairs.", ["🦠", "🔬", "🍞", "🧀", "🧼", "🤧"])],
      mc("What helps us see microbes?", "a microscope", [["a telescope", "Far away."], ["a compass", "Direction."]], o("Magnify.", "Microscope."))],
    ["Good and bad", "Some help make yoghurt and bread.", "Others can cause illness.",
      [P(2, "Bread rises with help from tiny living yeast.", "A loaf of bread.")],
      tf("All microbes are harmful.", false, o("Some help.", "No."))],
  ],
  sum: ["Microbes are tiny", "Some helpful", "Some harmful"],
  mini: [
    mc("A living thing too small to see is a...", "microbe", [["meteor", "Space."], ["mammal", "Big."]], o("Tiny.", "Microbe.")),
    mc("Which food uses helpful microbes?", "yoghurt", [["salt", "No."], ["water", "No."]], o("Cultures.", "Yoghurt.")),
    tf("Yeast helps bread rise.", true, o("Yes.", "Yes.")),
  ],
};

const health = {
  id: "health", kind: "use", title: "Stop the spread",
  words: { hygiene: "Keeping clean to stay healthy.", vaccine: "Helps the body learn to fight a germ." },
  stops: [
    ["Clean hands", "Good **hygiene** stops germs spreading.", "Wash with soap for 20 seconds.",
      [X("Spread", "home", ["Sneeze", "Catch it in a tissue.", [["🤧", 30, 50]]], ["Wash", "Then wash your hands.", [["🧼", 70, 55]]])],
      mc("How long should handwashing last?", "about 20 seconds", [["1 second", "Too short."], ["2 hours", "Too long."]], o("20 s.", "20."))],
    ["Protection", "A **vaccine** helps the body prepare.", "Doctors advise when to have them.",
      [P(3, "Washing with soap removes many germs.", "Hands washing with soap."), E("A shield.", "🛡️", "Protect.")],
      tf("Vaccines can help the body defend itself.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Wash hands", "Cover sneezes", "Vaccines protect"],
  mini: [
    mc("Keeping clean to stay healthy is...", "hygiene", [["hibernation", "Sleep."], ["habitat", "Home."]], o("Clean.", "Hygiene.")),
    mc("A helper that teaches the body to fight germs is a...", "vaccine", [["vitamin only", "Food."], ["vase", "No."]], o("Learn.", "Vaccine.")),
    tf("Sneezing into a tissue helps others.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "science-class-5-microbes-and-classification", subject: "science", cls: 5, topic: 12, title: "Microbes and Classification", unit: "Living things",
  summary: "Classify plants and animals, meet microbes and learn how to stop germs spreading.",
  objectives: ["Classify by features", "Know vertebrate groups", "Describe microbes", "Use good hygiene"],
  can: ["I can sort animals", "I can use a key", "I can describe microbes", "I can stop germs spreading"],
  real: "Doctors, farmers and bakers all deal with microbes.",
  std: [NC("6B1", "Describe how living things are classified into broad groups including micro-organisms"), NC("6B2", "Give reasons for classifying plants and animals based on specific characteristics")],
  warm: [mc("Which organ pumps blood?", "heart", [["lung", "Breathes."], ["stomach", "Food."]], o("Pump.", "Heart.")), mc("A living thing that makes food from light is a...", "plant", [["rock", "No."], ["fish", "Eats."]], o("Light.", "Plant.")), tf("Animals can be grouped by features.", true, o("Yes.", "Yes."))],
  parts: [sort, groups, tiny, health],
  oak: { programme: "science-primary-year-6", units: ["classification"], lessons: ["classifying-organisms"], words: ["classify", "microorganism", "vertebrate"],
    mis: [["Children may think whales and dolphins are fish", ["q7", "q13"]], ["Children may think all microbes cause disease", ["q9", "q16"]], ["Children may think spiders are insects", ["q6", "q19"]]] },
  clip: { title: "The germ detective", caption: "Hamza learns how germs spread.", backdrop: "lab", scenes: [
    ["Sneeze.", "Hamza sneezes hard.", [["👦", 30, 55, "Hamza"], ["🤧", 65, 45]]],
    ["Invisible.", "Germs fly, too small to see.", [["🦠", 55, 45]]],
    ["Touch.", "He touches a door.", [["🚪", 55, 55]]],
    ["Zoom.", "A microscope shows them.", [["🔬", 55, 55]]],
    ["Wash.", "He scrubs with soap.", [["🧼", 55, 55]]],
    ["Gone.", "Far fewer germs remain.", [["✨", 55, 45]]],
    ["Well.", "Everyone stays healthy.", [["🛡️", 50, 45], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("sort", "recall", "s.fact", mc("Animals with no backbone are called...", "invertebrates", [["vertebrates", "Have one."], ["minerals", "Rocks."]], o("No spine.", "Invertebrates.")), mc("Sorting by shared features is...", "classification", [["circulation", "Blood."], ["condensation", "Water."]], o("Sort.", "Classification."))),
    Q("groups", "recall", "g.fact", mc("A frog belongs to the...", "amphibians", [["reptiles", "Dry scales."], ["mammals", "Hair."]], o("Water and land.", "Amphibian.")), mc("Animals with hair that feed young milk are...", "mammals", [["birds", "Feathers."], ["fish", "Gills."]], o("Milk.", "Mammals."))),
    Q("tiny", "recall", "t.fact", mc("Tiny single-celled living things are...", "bacteria", [["beetles", "Bigger."], ["berries", "Fruit."]], o("One cell.", "Bacteria.")), mc("A tool that magnifies tiny things is a...", "microscope", [["microphone", "Sound."], ["magnet", "Pull."]], o("Magnify.", "Microscope."))),
    Q("health", "recall", "h.fact", mc("Washing to stay well is part of...", "hygiene", [["history", "Past."], ["harvest", "Crops."]], o("Clean.", "Hygiene.")), mc("Protection that helps your body learn a germ is a...", "vaccine", [["vapour", "Gas."], ["volume", "Space."]], o("Learn.", "Vaccine."))),
    Q("sort", "recall", "s.fact2", mc("Which has a backbone?", "a sparrow", [["an ant", "No."], ["a worm", "No."]], o("Spine.", "Sparrow.")), mc("Which living thing makes its food?", "a sunflower", [["a mouse", "Eats."], ["a mushroom", "Absorbs food."]], o("Plant.", "Sunflower."))),
    Q("sort", "reason", "r.insect", mc("A spider has 8 legs. Why is it not an insect?", "insects have 6 legs", [["spiders are plants", "No."], ["insects have no legs", "No."]], o("Count legs.", "Six.")), mc("Why group by features?", "it helps us identify and compare", [["to make animals sleep", "No."], ["to hide species", "No."]], o("Identify.", "Compare."))),
    Q("groups", "reason", "r.whale", mc("Why is a dolphin a mammal?", "it breathes air and feeds milk", [["it lives in water", "Fish do too."], ["it has fins", "Not enough."]], o("Milk.", "Mammal.")), mc("A penguin swims but is a bird because...", "it has feathers and lays eggs", [["it flies high", "It does not."], ["it has fur", "No."]], o("Feathers.", "Bird."))),
    Q("groups", "reason", "r.key", mc("Why use yes or no questions in a key?", "each split is clear", [["they are longer", "No."], ["they need no features", "No."]], o("Clear.", "Clear.")), mc("A key question: 'Does it have feathers?' Yes means...", "bird", [["reptile", "No."], ["fish", "No."]], o("Feathers.", "Bird."))),
    Q("tiny", "reason", "r.help", mc("Why are some microbes useful?", "they help make foods and break down waste", [["they make rocks", "No."], ["they are metal", "No."]], o("Useful.", "Food, waste.")), mc("Which shows a helpful microbe?", "compost rotting", [["a broken glass", "No."], ["a melting candle", "No."]], o("Decay.", "Compost."))),
    Q("health", "reason", "r.spread", mc("Why do colds spread in a class?", "germs pass through air and hands", [["desks grow germs", "No."], ["books sneeze", "No."]], o("Air, hands.", "Spread.")), mc("Why wash before eating?", "to remove germs from hands", [["to cool food", "No."], ["to make food heavy", "No."]], o("Remove.", "Germs."))),
    Q("health", "reason", "r.soap", mc("Why use soap, not water only?", "soap lifts off germs and dirt", [["soap adds germs", "No."], ["water has no use", "No."]], o("Lifts.", "Soap.")), mc("Antibiotics work against bacteria, not viruses. A cold is a virus, so...", "antibiotics will not cure it", [["take any tablet", "Ask a doctor."], ["antibiotics always work", "No."]], o("Virus.", "No cure."))),
    Q("sort", "reason", "s.pick", ms("Which are vertebrates? Pick two.", ["shark", "owl"], ["octopus", "bee"], o("Spine.", "Two.")), ms("Which are invertebrates? Pick two.", ["jellyfish", "ladybird"], ["horse", "trout"], o("No spine.", "Two."))),
    Q("groups", "reason", "g.pick", ms("Which are mammals? Pick two.", ["bat", "whale"], ["eagle", "salmon"], o("Milk.", "Two.")), ms("Which features help sort? Pick two.", ["skin covering", "number of legs"], ["favourite colour", "name of owner"], o("Body.", "Two."))),
    Q("tiny", "reason", "t.pick", ms("Which are microbes? Pick two.", ["bacteria", "viruses"], ["ants", "sand grains"], o("Tiny.", "Two.")), ms("Which foods use microbes? Pick two.", ["cheese", "yoghurt"], ["salt", "sugar cubes"], o("Cultures.", "Two."))),
    Q("sort", "apply", "a.tf", tf("Worms have no backbone.", true, o("Yes.", "Yes.")), tf("A tortoise is an invertebrate.", false, o("Has a backbone.", "No."))),
    Q("tiny", "apply", "b.tf", tf("Viruses are smaller than bacteria.", true, o("Yes.", "Yes.")), tf("Every bacterium makes us ill.", false, o("Many are harmless.", "No."))),
    Q("health", "apply", "c.tf", tf("Covering a sneeze protects others.", true, o("Yes.", "Yes.")), tf("Sharing a used tissue is healthy.", false, o("Spreads germs.", "No."))),
    Q("sort", "apply", "d.st", st("Type the word for an animal with a backbone.", ["vertebrate", "vertebrates"], o("vert...", "vertebrate.")), st("Type the word for sorting by features.", ["classify", "classification"], o("class...", "classify."))),
    Q("tiny", "apply", "e.st", st("Type the tool that magnifies microbes.", ["microscope"], o("micro...", "microscope.")), st("Type the word for a too-small-to-see living thing.", ["microbe", "microorganism"], o("mic...", "microbe."))),
    Q("health", "apply", "f.st", st("Type the word for keeping clean.", ["hygiene"], o("hy...", "hygiene.")), st("Type the protection that prepares the body.", ["vaccine", "vaccination"], o("vac...", "vaccine."))),
    Q("groups", "apply", "g.fill", fill("Finish the fact.", "Birds have {b1} and lay {b2}.", [["feathers", "fur", "scales"], ["eggs", "nets", "milk"]], o("Bird.", "feathers eggs.")), fill("Finish this fact.", "Mammals have {b1} and feed babies {b2}.", [["hair", "gills", "shells"], ["milk", "seeds", "soil"]], o("Mammal.", "hair milk."))),
    Q("health", "apply", "h.fill", fill("Finish the rule.", "Wash with {b1} for about {b2} seconds.", [["soap", "salt", "sand"], ["20", "2", "200"]], o("Hygiene.", "soap 20.")), fill("Finish the sneeze rule.", "Catch it in a {b1}, then {b2} your hands.", [["tissue", "book", "cup"], ["wash", "hide", "shake"]], o("Clean.", "tissue wash."))),
    Q("groups", "apply", "i.match", mat("Match animal to group.", [["frog", "amphibian"], ["snake", "reptile"], ["cat", "mammal"]], o("Groups.", "Right pairs.")), mat("Match covering to group.", [["feathers", "bird"], ["scales and gills", "fish"], ["hair", "mammal"]], o("Covering.", "Right pairs."))),
    Q("tiny", "apply", "j.match", mat("Match microbe to use.", [["yeast", "bread"], ["bacteria", "yoghurt"], ["mould", "some cheeses"]], o("Food.", "Right pairs.")), mat("Match habit to reason.", [["washing", "removes germs"], ["tissue", "traps droplets"], ["vaccine", "prepares the body"]], o("Health.", "Right pairs."))),
    Q("sort", "apply", "k.order", ord("Order from smallest.", ["virus", "bacterium", "ant"], o("Tiny first.", "Right order.")), ord("Order using a key.", ["ask a question", "split the group", "name the creature"], o("Ask first.", "Right order."))),
    Q("health", "apply", "l.order", ord("Order handwashing.", ["wet hands", "use soap and scrub", "rinse and dry"], o("Wet first.", "Right order.")), ord("Order how a cold spreads.", ["a sneeze", "germs on a hand", "someone else catches it"], o("Sneeze first.", "Right order."))),
    Q("groups", "apply", "m.hot", hot("Tap the amphibian.", [["🐸", "frog", 25, 50], ["🦎", "lizard", 75, 50]], ["frog"], { ...o("Water and land.", "frog."), labels: true }), hot("Tap the mammal.", [["🐬", "dolphin", 25, 50], ["🐟", "fish", 75, 50]], ["dolphin"], { ...o("Milk.", "dolphin."), labels: true })),
    Q("tiny", "apply", "n.hot", hot("Tap the tool for tiny things.", [["🔬", "microscope", 25, 50], ["🔭", "telescope", 75, 50]], ["microscope"], { ...o("Magnify.", "microscope."), labels: true }), hot("Tap the microbe.", [["🦠", "germ", 25, 50], ["🐜", "ant", 75, 50]], ["germ"], { ...o("Tiny.", "germ."), labels: true })),
    Q("health", "apply", "o.slider", sld("Slide handwashing seconds.", { min: 0, max: 40, step: 5 }, 20, 0, o("About 20.", "20.")), sld("Wash before lunch and after play. Slide times.", { min: 0, max: 6, step: 1 }, 2, 0, o("1+1.", "2."))),
    Q("sort", "apply", "p.slider", sld("Slide how many legs an insect has.", { min: 0, max: 10, step: 1 }, 6, 0, o("Six.", "6.")), sld("Slide how many vertebrate groups we named.", { min: 0, max: 8, step: 1 }, 5, 0, o("Five.", "5."))),
  ],
})];
