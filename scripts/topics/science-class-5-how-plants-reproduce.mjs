// Class 5 Science topic 8: plant reproduction (England Year 5).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const parts = {
  id: "parts", kind: "learn", title: "Inside a flower",
  words: { stamen: "The male part that makes pollen.", carpel: "The female part that holds ovules.", ovule: "A tiny egg cell in a flower." },
  stops: [
    ["Male and female", "The **stamen** makes pollen.", "The **carpel** holds **ovule**s.",
      [X("Cut a lily", "lab", ["Stamen", "Pollen on the tips.", [["🌷", 40, 55, "stamen"]]], ["Carpel", "The centre holds ovules.", [["🌷", 60, 55, "carpel"]]])],
      mc("Which part makes pollen?", "stamen", [["carpel", "Holds ovules."], ["sepal", "Protects the bud."]], o("Male.", "stamen."))],
    ["Stigma and style", "Pollen lands on the sticky stigma.", "A tube grows down the style to the ovule.",
      [E("Sticky top.", "🌺", "Catches pollen."), P(1, "A close look shows the pollen-covered parts.", "Inside a flower.")],
      tf("The stigma catches pollen.", true, o("Sticky.", "Yes."))],
  ],
  sum: ["Stamen makes pollen", "Carpel holds ovules", "Stigma catches"],
  mini: [
    mc("Ovules are found in the...", "carpel", [["stamen", "Pollen."], ["petal", "Attracts."]], o("Female.", "carpel.")),
    mc("The sticky tip is the...", "stigma", [["sepal", "No."], ["stem", "No."]], o("Catch.", "stigma.")),
    tf("The stamen is the female part.", false, o("Male.", "No.")),
  ],
};

const fert = {
  id: "fert", kind: "try", title: "Pollination to fertilisation",
  words: { fertilisation: "When pollen joins with an ovule.", pollination: "Moving pollen to a stigma." },
  stops: [
    ["Two steps", "**Pollination** comes first.", "Then **fertilisation** makes a seed.",
      [X("Journey of pollen", "meadow", ["Carry", "A bee brings pollen.", [["🐝", 35, 40], ["🌺", 40, 65]]], ["Tube", "A tube grows down.", [["〰️", 55, 55]]], ["Join", "Pollen joins the ovule.", [["✨", 65, 65]]])],
      mc("Which happens first?", "pollination", [["fertilisation", "After."], ["germination", "Later."]], o("Carry first.", "pollination."))],
    ["Seeds and fruit", "The fertilised ovule becomes a seed.", "The ovary around it becomes fruit.",
      [E("A peach cut open.", "🍑", "Seed inside."), HANDS("Cut open fruit with a grown-up.", "Fruit detectives", ["An apple", "A tomato", "A grown-up with a knife"], ["Ask a grown-up to cut them.", "Find the seeds.", "Count them.", "Draw what you see."])],
      tf("A fertilised ovule becomes a seed.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Pollinate then fertilise", "Ovule to seed", "Ovary to fruit"],
  mini: [
    mc("What joins the ovule in fertilisation?", "pollen", [["soil", "No."], ["petal", "No."]], o("Male cell.", "pollen.")),
    mc("The ovary grows into the...", "fruit", [["root", "No."], ["leaf", "No."]], o("Around seed.", "fruit.")),
    tf("Fertilisation makes seeds.", true, o("Yes.", "Yes.")),
  ],
};

const asexual = {
  id: "asexual", kind: "play", title: "Without seeds",
  words: { "asexual reproduction": "Making new plants from one parent.", tuber: "A swollen underground stem.", cutting: "A piece of plant that grows roots.", runner: "A side stem that makes new plants." },
  stops: [
    ["One parent", "**Asexual reproduction** needs one parent.", "Potato **tuber**s grow new plants from buds.",
      [X("Three ways", "farm", ["Tuber", "Potato eyes sprout.", [["🥔", 30, 60, "eyes"]]], ["Runner", "Strawberry runners spread.", [["🍓", 55, 55, "runner"]]], ["Cutting", "A mint stem roots.", [["🌿", 80, 55, "cutting"]]]),
       GAME("Match plants to methods.", "memory_match", "Plant pairs", "Find the matching pairs.", ["🥔", "🍓", "🌿", "🧄", "🌱", "🌸"])],
      mc("Which makes new potatoes from eyes?", "tubers", [["pollen", "That is flowers."], ["petals", "No."]], o("Underground.", "tubers."))],
    ["Copies", "These young plants are copies of the parent.", "A **runner** or **cutting** keeps the same features.",
      [E("Twin leaves.", "🌿", "Same traits."), P(3, "Strawberry plants send out runners.", "Strawberry plants.")],
      tf("A cutting can grow into a new plant.", true, o("Yes.", "Yes."))],
  ],
  sum: ["One parent", "Tubers, runners, cuttings", "Copies of parent"],
  mini: [
    mc("Asexual reproduction uses...", "one parent", [["two parents", "That is sexual."], ["no parent", "No."]], o("One.", "one.")),
    mc("Strawberries spread using...", "runners", [["beaks", "No."], ["fins", "No."]], o("Side stems.", "runners.")),
    tf("Asexual offspring are copies.", true, o("Same genes.", "Yes.")),
  ],
};

const why = {
  id: "why", kind: "use", title: "Why both ways?",
  words: { variation: "Differences between living things.", gardener: "A person who grows plants." },
  stops: [
    ["Mixing", "Seeds from two parents give **variation**.", "Variety helps some plants survive disease.",
      [X("Garden mix", "farm", ["Seeds", "Different seedlings.", [["🌱", 30, 55], ["🌿", 55, 55], ["🍀", 80, 55]]], ["Clones", "Cuttings look alike.", [["🌿", 40, 55], ["🌿", 60, 55]]])],
      mc("Why is variation useful?", "some may survive disease better", [["all become identical", "Opposite."], ["it stops growth", "No."]], o("Differences.", "Survive."))],
    ["Gardeners choose", "A **gardener** uses cuttings to keep a good plant.", "Seeds are used to try new mixes.",
      [P(2, "Gardeners take care of young plants.", "A gardener with seedlings."), E("A pot of mint.", "🪴", "Cutting.")],
      tf("Cuttings keep the same features.", true, o("Copy.", "Yes."))],
  ],
  sum: ["Variety helps survival", "Cuttings copy", "Gardeners choose"],
  mini: [
    mc("Variation means...", "differences", [["sameness", "Opposite."], ["weight", "No."]], o("Differ.", "differences.")),
    mc("To keep an exact copy a gardener uses a...", "cutting", [["random seed", "Mixes."], ["stone", "No."]], o("Copy.", "cutting.")),
    tf("Seeds from two parents can differ.", true, o("Mix.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "science-class-5-how-plants-reproduce", subject: "science", cls: 5, topic: 8, title: "How Plants Reproduce", unit: "Living things",
  summary: "Label flower parts, explain fertilisation and compare sexual and asexual reproduction.",
  objectives: ["Name male and female parts", "Explain pollination and fertilisation", "Describe asexual reproduction", "Compare the two"],
  can: ["I can label a flower", "I can order fertilisation", "I can name cutting methods", "I can explain variation"],
  real: "Farmers and gardeners use both methods to grow food.",
  std: [NC("5S4", "Describe the life process of reproduction in some plants and animals"), NC("5S3", "Describe the differences in the life cycles")],
  warm: [mc("Night happens when our side faces...", "away from the Sun", [["the Sun", "That is day."], ["the Moon only", "No."]], o("Last topic.", "Away.")), mc("Which helps pollen move?", "a bee", [["a stone", "No."], ["a spoon", "No."]], o("Carrier.", "bee.")), tf("Many plants grow from seeds.", true, o("Yes.", "Yes."))],
  parts: [parts, fert, asexual, why],
  oak: { programme: "science-primary-year-5", units: ["reproduction-and-life-cycles-plants"], lessons: ["parts-of-a-flower", "asexual-reproduction-in-plants"], words: ["stamen", "carpel", "fertilisation"],
    mis: [["Pupils may confuse pollination with fertilisation", ["q6", "q16"]], ["Pupils may think all plants need seeds", ["q9", "q18"]], ["Pupils may mix up male and female parts", ["q1", "q11"]]] },
  clip: { title: "Omar's potato", caption: "Omar discovers a sprouting potato.", backdrop: "kitchen", scenes: [
    ["Find.", "Omar finds a potato with sprouts.", [["👦", 30, 55, "Omar"], ["🥔", 65, 60]]],
    ["Eyes.", "The sprouts grow from its eyes.", [["🥔", 50, 55, "eyes"]]],
    ["Plant.", "He plants a piece in soil.", [["🪴", 50, 55]]],
    ["Water.", "He waters it every few days.", [["💧", 50, 40], ["🌱", 50, 65]]],
    ["Grow.", "Green leaves appear.", [["🌿", 50, 55]]],
    ["Dig.", "Later new potatoes hide below.", [["🥔", 40, 70], ["🥔", 60, 70]]],
    ["Copy.", "They are copies of the first one.", [["📋", 50, 55]]],
  ] },
  quiz: [
    Q("parts", "recall", "p.fact", mc("The male part that makes pollen is the...", "stamen", [["carpel", "Female."], ["petal", "Attracts."]], o("Male.", "stamen.")), mc("The female part with ovules is the...", "carpel", [["stamen", "Male."], ["sepal", "Protects."]], o("Female.", "carpel."))),
    Q("fert", "recall", "f.fact", mc("When pollen joins an ovule it is...", "fertilisation", [["pollination", "Carrying."], ["germination", "Sprouting."]], o("Join.", "fertilisation.")), mc("A fertilised ovule becomes a...", "seed", [["root", "No."], ["petal", "No."]], o("Seed.", "seed."))),
    Q("asexual", "recall", "a.fact", mc("New plants from one parent is...", "asexual reproduction", [["pollination", "Two parents."], ["variation", "Differences."]], o("One.", "asexual.")), mc("A potato is a kind of...", "tuber", [["runner", "Side stem."], ["petal", "Flower."]], o("Underground.", "tuber."))),
    Q("why", "recall", "w.fact", mc("Differences between living things is...", "variation", [["rotation", "Spin."], ["gravity", "Pull."]], o("Differ.", "variation.")), mc("Someone who grows plants is a...", "gardener", [["pilot", "No."], ["baker", "No."]], o("Grows.", "gardener."))),
    Q("parts", "recall", "p.fact2", mc("The sticky top of the carpel is the...", "stigma", [["ovary", "Base."], ["petal", "No."]], o("Catch.", "stigma.")), mc("Which part of the carpel holds ovules?", "ovary", [["stigma", "Top."], ["stamen", "Male."]], o("Base.", "ovary."))),
    Q("fert", "reason", "r.order", mc("Why must pollination come before fertilisation?", "pollen must reach the stigma first", [["seeds need it last", "No."], ["petals must fall", "No."]], o("Arrive first.", "Reach.")), mc("A flower never gets pollen. Likely result?", "no seeds form", [["lots of seeds", "Need pollen."], ["bigger roots", "No."]], o("No join.", "No seeds."))),
    Q("fert", "reason", "r.fruit", mc("Why do fruits protect seeds?", "they cover and help spread them", [["they stop growth", "No."], ["they make pollen", "No."]], o("Cover.", "Protect, spread.")), mc("A tomato has seeds inside. It grew from the...", "ovary", [["stamen", "Pollen."], ["leaf", "No."]], o("Around ovules.", "ovary."))),
    Q("asexual", "reason", "r.copy", mc("Why is a cutting a copy?", "it grows from one plant's own cells", [["it mixes two plants", "Only one."], ["it uses new pollen", "No."]], o("One parent.", "Copy.")), mc("How does a strawberry runner help?", "it roots and starts a new plant", [["it eats insects", "No."], ["it makes pollen", "No."]], o("Roots.", "New plant."))),
    Q("asexual", "reason", "r.why", mc("Why might asexual spread be quick?", "no pollinator is needed", [["two bees are needed", "No."], ["it needs rain only", "No."]], o("One.", "Quick.")), mc("A risk of identical plants?", "one disease can harm all", [["they grow too different", "Opposite."], ["they cannot grow", "No."]], o("Same.", "All."))),
    Q("why", "reason", "r.variety", mc("Why do farmers like some seed variety?", "not all plants get sick together", [["it makes them identical", "No."], ["it stops fruit", "No."]], o("Differ.", "Safer.")), mc("To save a very sweet mango exactly, you would...", "graft or take a cutting", [["grow from any seed", "Mixes."], ["plant a stone", "No."]], o("Copy.", "Cutting."))),
    Q("parts", "reason", "p.pick", ms("Which are female parts? Pick two.", ["carpel", "stigma"], ["stamen", "pollen"], o("Female.", "Two.")), ms("Which are male? Pick two.", ["stamen", "pollen"], ["ovule", "ovary"], o("Male.", "Two."))),
    Q("asexual", "reason", "a.pick", ms("Which are asexual? Pick two.", ["potato tubers", "strawberry runners"], ["bee pollination", "seeds from two flowers"], o("One parent.", "Two.")), ms("Which can give a new plant without seeds? Pick two.", ["mint cutting", "spider plant babies"], ["pollen on a leaf", "a fallen petal"], o("Copies.", "Two."))),
    Q("fert", "reason", "f.pick", ms("Which happen after fertilisation? Pick two.", ["ovule becomes a seed", "ovary becomes fruit"], ["bee visits", "pollen forms"], o("After.", "Two.")), ms("Which help pollen travel? Pick two.", ["bees", "wind"], ["soil", "gravel"], o("Carriers.", "Two."))),
    Q("why", "reason", "w.pick", ms("Which are true of seeds from two parents? Pick two.", ["they mix traits", "they can vary"], ["all identical", "never grow"], o("Mix.", "Two.")), ms("Which are true of cuttings? Pick two.", ["copy the parent", "need one plant"], ["need pollen", "need two plants"], o("One.", "Two."))),
    Q("parts", "apply", "b.tf", tf("Pollen comes from the stamen.", true, o("Yes.", "Yes.")), tf("Ovules are found on petals.", false, o("In the ovary.", "No."))),
    Q("fert", "apply", "c.tf", tf("Pollination happens before fertilisation.", true, o("Yes.", "Yes.")), tf("Fertilisation turns a seed into a flower at once.", false, o("No.", "No."))),
    Q("asexual", "apply", "d.tf", tf("A potato can grow from its eyes.", true, o("Yes.", "Yes.")), tf("Asexual reproduction needs two parents.", false, o("One.", "No."))),
    Q("parts", "apply", "e.st", st("Type the female part of a flower.", ["carpel"], o("c...", "carpel.")), st("Type the tiny egg in the flower.", ["ovule", "ovules"], o("o...", "ovule."))),
    Q("asexual", "apply", "g.st", st("Type the word for a swollen underground stem.", ["tuber"], o("t...", "tuber.")), st("Type the word for a side stem that makes new plants.", ["runner"], o("r...", "runner."))),
    Q("why", "apply", "h.st", st("Type the word for differences.", ["variation"], o("v...", "variation.")), st("Type the person who grows plants.", ["gardener"], o("g...", "gardener."))),
    Q("fert", "apply", "i.fill", fill("Finish the two steps.", "First {b1}, then {b2}.", [["pollination", "germination", "digestion"], ["fertilisation", "evaporation", "rotation"]], o("Order.", "pollination, fertilisation.")), fill("Finish the seed story.", "The {b1} becomes a seed; the {b2} becomes fruit.", [["ovule", "petal", "stem"], ["ovary", "root", "stigma"]], o("Parts.", "ovule, ovary."))),
    Q("asexual", "apply", "j.match", mat("Match the plant to the method.", [["potato", "tuber"], ["strawberry", "runner"], ["mint", "cutting"]], o("Ways.", "Right pairs.")), mat("Match the part.", [["stamen", "pollen"], ["carpel", "ovules"], ["stigma", "sticky tip"]], o("Parts.", "Right pairs."))),
    Q("why", "apply", "k.match", mat("Match the method to the result.", [["seeds", "variety"], ["cuttings", "copies"], ["tubers", "copies underground"]], o("Result.", "Right pairs.")), mat("Match the word.", [["variation", "differences"], ["asexual", "one parent"], ["fertilise", "join"]], o("Words.", "Right pairs."))),
    Q("fert", "apply", "l.order", ord("Order the flower story.", ["pollen lands", "tube grows", "joins ovule"], o("Land first.", "Right order.")), ord("Order the fruit story.", ["pollination", "fertilisation", "fruit forms"], o("Carry first.", "Right order."))),
    Q("asexual", "apply", "m.order", ord("Order growing a cutting.", ["cut a stem", "place in water", "roots appear"], o("Cut first.", "Right order.")), ord("Order by time.", ["potato planted", "shoot appears", "new tubers"], o("Plant first.", "Right order."))),
    Q("parts", "apply", "n.hot", hot("Tap the part that holds ovules.", [["🌷", "stamen", 30, 45], ["🌷", "carpel", 60, 60]], ["carpel"], { ...o("Female.", "carpel."), labels: true }), hot("Tap the part that makes pollen.", [["🌷", "stamen", 30, 45], ["🌷", "carpel", 60, 60]], ["stamen"], { ...o("Male.", "stamen."), labels: true })),
    Q("why", "apply", "o.hot", hot("Tap the copy method.", [["🌿", "cutting", 25, 50], ["🐝", "bee and two flowers", 75, 50]], ["cutting"], { ...o("One.", "cutting."), labels: true }), hot("Tap the method that mixes.", [["🌿", "cutting", 25, 50], ["🐝", "bee and two flowers", 75, 50]], ["bee and two flowers"], { ...o("Two.", "bee."), labels: true })),
    Q("asexual", "apply", "p.slider", sld("A potato has 4 eyes, each makes a plant. Slide.", { min: 0, max: 10, step: 1 }, 4, 0, o("4.", "4.")), sld("3 runners each make 2 plants. Slide.", { min: 0, max: 12, step: 1 }, 6, 0, o("3×2.", "6."))),
    Q("fert", "apply", "q.slider", sld("A pod has 8 ovules; 6 are fertilised. Slide seeds.", { min: 0, max: 10, step: 1 }, 6, 0, o("6.", "6.")), sld("A fruit has 5 seeds, 2 sprout. Slide sprouts.", { min: 0, max: 10, step: 1 }, 2, 0, o("2.", "2."))),
    Q("parts", "apply", "r.fill", fill("Finish the flower parts.", "The {b1} makes pollen and the {b2} holds ovules.", [["stamen", "sepal", "petal"], ["ovary", "stem", "leaf"]], o("Male, female.", "stamen, ovary.")), fill("Finish the pollination fact.", "Pollen lands on the {b1}, then a tube grows to the {b2}.", [["stigma", "root", "petal"], ["ovule", "sepal", "anther"]], o("Top, egg.", "stigma, ovule."))),
  ],
})];
