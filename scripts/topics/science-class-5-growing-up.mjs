// Class 5 Science topic 10: the human timeline (England Year 5; growth and development only).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const stages = {
  id: "stages", kind: "learn", title: "Stages of life",
  words: { infancy: "The first year or so of life.", childhood: "The years of being a child.", adulthood: "The years of being a grown-up." },
  stops: [
    ["A long journey", "People grow through stages.", "**Infancy**, **childhood**, the teenage years, **adulthood** and old age.",
      [X("A timeline", "home", ["Baby", "A baby needs full care.", [["👶", 15, 55, "0"]]], ["Child", "A child learns and plays.", [["🧒", 38, 55, "5"]]], ["Adult", "Adults work and care.", [["🧑", 65, 55, "30"]]], ["Older", "Older people share wisdom.", [["🧓", 88, 55, "70"]]])],
      mc("Which comes first?", "infancy", [["adulthood", "Later."], ["old age", "Last."]], o("Baby.", "Infancy."))],
    ["Babies learn fast", "In the first year, babies learn to sit and crawl.", "Many walk at around one year.",
      [P(1, "Small hands grow bigger as we grow.", "An adult holding a child's hand.")],
      tf("Babies need adults to feed and protect them.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Life has stages", "Babies need care", "Growth continues"],
  mini: [
    mc("The first stage after birth is...", "infancy", [["retirement", "Much later."], ["adulthood", "Later."]], o("Baby.", "Infancy.")),
    mc("Many babies first walk at about...", "one year", [["one day", "No."], ["ten years", "No."]], o("Year.", "One.")),
    tf("People keep changing through life.", true, o("Yes.", "Yes.")),
  ],
};

const growth = {
  id: "growth", kind: "try", title: "Measuring growth",
  words: { growth: "Getting bigger or taller.", average: "A typical middle value." },
  stops: [
    ["Height over time", "**Growth** is fast in infancy.", "It slows during childhood, then quickens in the teens.",
      [X("Height chart", "classroom", ["Start", "About 50 cm at birth.", [["📏", 25, 55, "50 cm"]]], ["Two", "About 85 cm at two.", [["📏", 50, 55, "85 cm"]]], ["Ten", "About 138 cm at ten.", [["📏", 75, 55, "138 cm"]]]),
       HANDS("Measure your family with a grown-up.", "Height chart", ["Tape measure", "Paper", "Pencil"], ["Stand against a wall.", "Mark each height.", "Write names and dates.", "Compare the numbers."])],
      mc("When do children usually grow fastest?", "in the first years", [["after age forty", "No."], ["at night only", "No."]], o("Early.", "Early."))],
    ["Everyone differs", "Children grow at different speeds.", "**Average** numbers are only a guide.",
      [P(3, "A tape measure can track height.", "A measuring tape."), E("Different heights.", "📏", "All normal.")],
      tf("All children grow at exactly the same speed.", false, o("They differ.", "No."))],
  ],
  sum: ["Fast early growth", "Slows, then speeds", "Everyone differs"],
  mini: [
    mc("Getting taller is part of...", "growth", [["gravity", "Pull."], ["geography", "No."]], o("Bigger.", "Growth.")),
    mc("Why should we not compare unkindly?", "people grow at different speeds", [["heights never change", "No."], ["everyone is the same", "No."]], o("Differ.", "Differ.")),
    tf("A tape measure can track height.", true, o("Yes.", "Yes.")),
  ],
};

const care = {
  id: "care", kind: "play", title: "Growing healthy",
  words: { nutrition: "Food that helps the body.", sleep: "Rest that helps the body and brain." },
  stops: [
    ["Body needs", "Good **nutrition** builds bones and muscle.", "Protein, fruit, vegetables and calcium help.",
      [X("Healthy plate", "kitchen", ["Food", "Fill the plate with colour.", [["🥗", 35, 55], ["🍗", 55, 55], ["🥛", 70, 55]]], ["Water", "Drink water often.", [["💧", 50, 55]]]),
       GAME("Match healthy habits.", "memory_match", "Healthy pairs", "Find the matching pairs.", ["🥗", "💧", "😴", "🏃", "🪥", "🧼"])],
      mc("Which helps strong bones?", "milk and yoghurt", [["fizzy drinks only", "No."], ["sweets", "No."]], o("Calcium.", "Milk."))],
    ["Sleep and play", "Children need plenty of **sleep**.", "Running and playing keep the heart strong.",
      [E("Sleeping child.", "😴", "Rest to grow.")],
      tf("Sleep helps the body repair and grow.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Eat well", "Sleep enough", "Stay active"],
  mini: [
    mc("Food that helps the body is about...", "nutrition", [["navigation", "No."], ["narration", "No."]], o("Food.", "Nutrition.")),
    mc("Which is a healthy habit?", "playing outside", [["skipping sleep", "No."], ["never drinking water", "No."]], o("Active.", "Play.")),
    tf("Brushing teeth is a healthy habit.", true, o("Yes.", "Yes.")),
  ],
};

const elders = {
  id: "elders", kind: "use", title: "Older age and care",
  words: { elderly: "Older people.", respect: "Treat with kindness and honour." },
  stops: [
    ["Changes in age", "As people age, some senses and muscles weaken.", "Many stay active and wise.",
      [X("Grandparents", "home", ["Story", "Dada tells a story.", [["👴", 30, 55], ["🧒", 55, 55]]], ["Help", "A child helps carry bags.", [["🧓", 55, 55], ["🛍️", 70, 55]]])],
      mc("Which change can come with old age?", "eyesight may weaken", [["people grow taller", "No."], ["skin never changes", "No."]], o("Senses.", "Sight."))],
    ["Honouring elders", "**Respect** and care for older people.", "Listen to them and help them.",
      [P(2, "Adults and children can learn from each other.", "A grown-up reading with a child."), E("A warm heart.", "❤️", "Care.")],
      tf("Older people can teach us a lot.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Bodies change with age", "Elders share wisdom", "Show respect"],
  mini: [
    mc("The word for older people is...", "elderly", [["infants", "Babies."], ["juniors", "No."]], o("Old.", "Elderly.")),
    mc("A kind way to help Nani is to...", "carry something for her", [["ignore her", "No."], ["interrupt her", "No."]], o("Help.", "Carry.")),
    tf("Older people should be shown respect.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "science-class-5-growing-up", subject: "science", cls: 5, topic: 10, title: "Growing Up: The Human Timeline", unit: "Animals including humans",
  summary: "Follow the stages of human life, track growth and learn healthy habits and respect for elders.",
  objectives: ["Order life stages", "Describe growth", "Name healthy habits", "Care for older people"],
  can: ["I can order life stages", "I can describe growth", "I can plan healthy habits", "I can show respect"],
  real: "Doctors track growth to check children are healthy.",
  std: [NC("5A2", "Describe the changes as humans develop to old age")],
  warm: [mc("Which is a mammal?", "a human", [["a hen", "Bird."], ["a frog", "Amphibian."]], o("Last topic.", "Human.")), mc("What do babies drink first?", "milk", [["juice", "Later."], ["tea", "No."]], o("Feed.", "Milk.")), tf("We need food to grow.", true, o("Yes.", "Yes."))],
  parts: [stages, growth, care, elders],
  oak: { programme: "science-primary-year-5", units: ["human-development"], lessons: ["stages-of-human-development"], words: ["infancy", "growth", "nutrition"],
    mis: [["Children may think growth is always steady", ["q7", "q11"]], ["Children may think old age means being ill", ["q13", "q18"]], ["Children may think everyone grows the same", ["q8", "q22"]]] },
  clip: { title: "Fatima's family album", caption: "Fatima looks at old photos.", backdrop: "home", scenes: [
    ["Album.", "Fatima opens a photo album.", [["👧", 30, 55, "Fatima"], ["📔", 60, 60]]],
    ["Baby.", "There she is as a baby.", [["👶", 55, 55]]],
    ["Crawl.", "Next she is crawling.", [["🧒", 55, 55]]],
    ["School.", "Now she goes to school.", [["🎒", 55, 55]]],
    ["Ammi.", "Ammi was once a child too.", [["👩", 55, 55]]],
    ["Nani.", "Nani shares her stories.", [["👵", 55, 55]]],
    ["Smile.", "Everyone grows in their own way.", [["❤️", 50, 45], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("stages", "recall", "s.fact", mc("A baby's first year is part of...", "infancy", [["adolescence", "Teens."], ["retirement", "No."]], o("Baby.", "Infancy.")), mc("The years of being a grown-up are...", "adulthood", [["childhood", "Young."], ["infancy", "Baby."]], o("Adult.", "Adulthood."))),
    Q("growth", "recall", "g.fact", mc("A typical middle value is an...", "average", [["answer", "No."], ["angle", "Maths shape."]], o("Middle.", "Average.")), mc("Getting bigger over time is...", "growth", [["decay", "No."], ["sleep", "No."]], o("Bigger.", "Growth."))),
    Q("care", "recall", "c.fact", mc("Food that gives the body what it needs is...", "good nutrition", [["junk only", "No."], ["noise", "No."]], o("Food.", "Nutrition.")), mc("Rest that helps brain and body is...", "sleep", [["speed", "No."], ["snack", "No."]], o("Night.", "Sleep."))),
    Q("elders", "recall", "e.fact", mc("Another word for older people is...", "the elderly", [["the newborn", "Babies."], ["the teenagers", "Young."]], o("Old.", "Elderly.")), mc("Treating someone with honour is...", "respect", [["rudeness", "No."], ["rushing", "No."]], o("Honour.", "Respect."))),
    Q("stages", "recall", "s.fact2", mc("Which stage comes between childhood and adulthood?", "the teenage years", [["infancy", "First."], ["old age", "Last."]], o("13 to 19.", "Teens.")), mc("Which stage is usually last?", "old age", [["infancy", "First."], ["childhood", "Early."]], o("End.", "Old age."))),
    Q("stages", "reason", "r.baby", mc("Why does a baby need full care?", "it cannot feed or protect itself", [["it is very strong", "No."], ["it already walks", "No."]], o("Help.", "Cannot.")), mc("Why does a baby cry?", "to tell adults it needs something", [["to grow taller", "No."], ["to make noise for fun", "No."]], o("Signal.", "Needs."))),
    Q("growth", "reason", "r.fast", mc("Why is it wrong to say one height is best?", "people grow at different speeds", [["tall people are always older", "No."], ["short people never grow", "No."]], o("Differ.", "Normal.")), mc("A 2-year-old is 85 cm; a newborn 50 cm. What changed?", "they grew 35 cm", [["they grew 135 cm", "No."], ["they shrank", "No."]], o("85−50.", "35."))),
    Q("growth", "reason", "r.chart", mc("Why keep a growth chart?", "to see how someone grows over time", [["to decide friends", "No."], ["to hide heights", "No."]], o("Track.", "Over time.")), mc("Why do doctors measure babies?", "to check they are growing well", [["to sell clothes", "No."], ["for a game", "No."]], o("Health.", "Check."))),
    Q("care", "reason", "r.calc", mc("Why eat foods with calcium?", "it helps bones grow strong", [["it makes noise", "No."], ["it makes hair blue", "No."]], o("Bones.", "Bones.")), mc("Why sleep early on school nights?", "the body and brain repair and grow", [["to waste time", "No."], ["to stop growing", "No."]], o("Repair.", "Repair."))),
    Q("care", "reason", "r.active", mc("Why is running good?", "it strengthens the heart and muscles", [["it shortens bones", "No."], ["it stops digestion", "No."]], o("Heart.", "Heart.")), mc("Which breakfast helps most?", "porridge with fruit", [["only sweets", "No."], ["nothing at all", "No."]], o("Balanced.", "Porridge."))),
    Q("elders", "reason", "r.age", mc("Why might Dada need help up stairs?", "muscles and joints can weaken", [["he grows too tall", "No."], ["stairs move", "No."]], o("Weaker.", "Muscles.")), mc("Why listen to elders' stories?", "they share experience", [["they never know anything", "No."], ["to stop learning", "No."]], o("Wisdom.", "Experience."))),
    Q("stages", "reason", "s.pick", ms("Which happen in infancy? Pick two.", ["learning to crawl", "learning to sit"], ["driving a car", "going to work"], o("Baby.", "Two.")), ms("Which are stages of life? Pick two.", ["childhood", "adulthood"], ["Monday", "winter"], o("Stages.", "Two."))),
    Q("care", "reason", "c.pick", ms("Which help growth? Pick two.", ["balanced meals", "enough sleep"], ["no water", "staying up all night"], o("Healthy.", "Two.")), ms("Which keep a body active? Pick two.", ["cycling", "skipping"], ["only screens", "sitting all day"], o("Move.", "Two."))),
    Q("elders", "reason", "e.pick", ms("Which show respect to elders? Pick two.", ["listen carefully", "offer a seat"], ["shout at them", "rush them"], o("Kind.", "Two.")), ms("Which may change with age? Pick two.", ["hearing", "strength"], ["blood colour", "number of days"], o("Body.", "Two."))),
    Q("stages", "apply", "a.tf", tf("Childhood comes before adulthood.", true, o("Yes.", "Yes.")), tf("Old age is the first stage.", false, o("Infancy.", "No."))),
    Q("growth", "apply", "b.tf", tf("People can grow at different speeds.", true, o("Yes.", "Yes.")), tf("Adults keep getting taller all their lives.", false, o("Growth stops.", "No."))),
    Q("elders", "apply", "c.tf", tf("We should help older people kindly.", true, o("Yes.", "Yes.")), tf("Old age means a person cannot enjoy anything.", false, o("Many do.", "No."))),
    Q("stages", "apply", "d.st", st("Type the stage for a newborn baby.", ["infancy"], o("in...", "infancy.")), st("Type the stage when you are a child.", ["childhood"], o("ch...", "childhood."))),
    Q("care", "apply", "e.st", st("Type the word for healthy food choices.", ["nutrition"], o("nu...", "nutrition.")), st("Type the mineral in milk that helps bones.", ["calcium"], o("ca...", "calcium."))),
    Q("growth", "apply", "f.st", st("Type the word for a middle value.", ["average"], o("av...", "average.")), st("Type the word for getting bigger.", ["growth", "growing"], o("gr...", "growth."))),
    Q("stages", "apply", "g.fill", fill("Finish the order.", "Infancy, then {b1}, then {b2}.", [["childhood", "old age", "adulthood"], ["the teenage years", "infancy", "retirement"]], o("In order.", "childhood, teens.")), fill("Finish the baby fact.", "A {b1} needs adults for {b2}.", [["baby", "teacher", "farmer"], ["care", "cars", "noise"]], o("Help.", "baby, care."))),
    Q("care", "apply", "h.fill", fill("Finish the healthy habit.", "Eat {b1}, drink water and get {b2}.", [["vegetables", "plastic", "stones"], ["sleep", "lost", "wet"]], o("Healthy.", "vegetables, sleep.")), fill("Finish the fact.", "Exercise helps the {b1} and {b2}.", [["heart", "pencil", "kettle"], ["muscles", "windows", "shoes"]], o("Body.", "heart, muscles."))),
    Q("stages", "apply", "i.match", mat("Match stage to activity.", [["infancy", "crawls"], ["childhood", "learns at school"], ["adulthood", "works"]], o("Life.", "Right pairs.")), mat("Match age to height.", [["newborn", "about 50 cm"], ["age two", "about 85 cm"], ["age ten", "about 138 cm"]], o("Growth.", "Right pairs."))),
    Q("care", "apply", "j.match", mat("Match habit to benefit.", [["milk", "bones"], ["running", "heart"], ["sleep", "brain rest"]], o("Body.", "Right pairs.")), mat("Match word to meaning.", [["infancy", "baby time"], ["elderly", "older people"], ["average", "typical value"]], o("Words.", "Right pairs."))),
    Q("stages", "apply", "k.order", ord("Order the life stages.", ["infancy", "childhood", "adulthood"], o("Young first.", "Right order.")), ord("Order these stages.", ["childhood", "teenage years", "old age"], o("Time.", "Right order."))),
    Q("growth", "apply", "l.order", ord("Order by typical height.", ["newborn", "age five", "age ten"], o("Small first.", "Right order.")), ord("Order measuring your height.", ["stand by the wall", "mark the top", "read the tape"], o("Stand first.", "Right order."))),
    Q("elders", "apply", "m.hot", hot("Tap the older person.", [["👵", "grandmother", 25, 50], ["👶", "baby", 75, 50]], ["grandmother"], { ...o("Old.", "grandmother."), labels: true }), hot("Tap the baby.", [["👵", "grandmother", 25, 50], ["👶", "baby", 75, 50]], ["baby"], { ...o("Young.", "baby."), labels: true })),
    Q("care", "apply", "n.hot", hot("Tap the healthy choice.", [["🥗", "salad", 25, 50], ["🍭", "lolly", 75, 50]], ["salad"], { ...o("Vegetables.", "salad."), labels: true }), hot("Tap what helps rest.", [["😴", "sleep", 25, 50], ["📺", "late screen", 75, 50]], ["sleep"], { ...o("Rest.", "sleep."), labels: true })),
    Q("growth", "apply", "o.slider", sld("A child was 90 cm, now 102 cm. Slide growth.", { min: 0, max: 30, step: 1 }, 12, 0, o("102−90.", "12.")), sld("Grown 6 cm a year for 3 years. Slide cm.", { min: 0, max: 30, step: 1 }, 18, 0, o("6×3.", "18."))),
    Q("care", "apply", "p.slider", sld("A child sleeps 8 p.m. to 6 a.m. Slide hours.", { min: 0, max: 14, step: 1 }, 10, 0, o("Count.", "10.")), sld("Play for 30 minutes twice. Slide minutes.", { min: 0, max: 100, step: 10 }, 60, 0, o("30+30.", "60."))),
  ],
})];
