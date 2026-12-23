// Class 5 GK topic 10: the Mughal Empire (South Asian history).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const start = {
  id: "start", kind: "learn", title: "How it began",
  words: { empire: "Many lands ruled by one ruler.", emperor: "The ruler of an empire.", dynasty: "A family of rulers one after another." },
  stops: [
    ["Babur", "In 1526, **Emperor** Babur won at Panipat.", "His family began a long **dynasty**.",
      [X("A new rule", "map", ["Arrive", "Babur came from Central Asia.", [["🐎", 25, 40]]], ["Battle", "He won at Panipat in 1526.", [["⚔️", 55, 55]]], ["Rule", "His family ruled for centuries.", [["👑", 75, 45]]])],
      mc("Who founded the Mughal Empire?", "Babur", [["Akbar", "Grandson."], ["Shah Jahan", "Later."]], o("First.", "Babur."))],
    ["Lands", "The **empire** grew over much of South Asia.", "It included lands that are now Pakistan.",
      [P(1, "Mughal forts still stand today.", "Lahore Fort seen through an arch.")],
      tf("Lahore was an important Mughal city.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Babur began it", "1526 at Panipat", "Much of South Asia"],
  mini: [
    mc("Many lands under one ruler make an...", "empire", [["island", "No."], ["election", "No."]], o("One ruler.", "Empire.")),
    mc("A family of rulers in turn is a...", "dynasty", [["diary", "No."], ["district", "Area."]], o("Family line.", "Dynasty.")),
    tf("Babur came from Central Asia.", true, o("Yes.", "Yes.")),
  ],
};

const akbar = {
  id: "akbar", kind: "try", title: "Akbar's rule",
  words: { tolerance: "Allowing people of different beliefs to live fairly.", tax: "Money paid to a government." },
  stops: [
    ["Akbar the ruler", "Akbar ruled from 1556 to 1605.", "He is known for **tolerance** of many faiths.",
      [X("A wide court", "town", ["Talk", "He listened to many scholars.", [["📚", 35, 55]]], ["Peace", "Different people joined his service.", [["🤝", 70, 55]]])],
      mc("Akbar is remembered for...", "tolerance towards many faiths", [["banning all books", "No."], ["living on a ship", "No."]], o("Fair.", "Tolerance."))],
    ["Running a big land", "Officials collected **tax** and kept records.", "Fair rules helped the empire stay strong.",
      [HANDS("Think with a grown-up.", "Plan a fair rule", ["Paper", "Pencil"], ["Imagine ruling a village.", "Write three fair rules.", "Say who each rule helps.", "Choose the best rule."]), E("A ledger.", "📒", "Records.")],
      tf("Good record keeping helps run a large land.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Akbar ruled long", "Respect for faiths", "Taxes and records"],
  mini: [
    mc("Money paid to a government is...", "tax", [["toll gate only", "No."], ["tale", "No."]], o("Pay.", "Tax.")),
    mc("Living fairly with different beliefs is...", "tolerance", [["treason", "No."], ["trading", "No."]], o("Fair.", "Tolerance.")),
    tf("Akbar came before Babur.", false, o("After.", "No.")),
  ],
};

const build = {
  id: "build", kind: "play", title: "Great buildings",
  words: { architecture: "The art of designing buildings.", marble: "A smooth, shiny stone.", mosque: "A place where Muslims pray." },
  stops: [
    ["Shah Jahan", "Shah Jahan built the Taj Mahal of white **marble**.", "Mughal **architecture** used arches and domes.",
      [X("White wonder", "town", ["Dome", "A great white dome.", [["🕌", 50, 45]]], ["River", "It stands by the Yamuna.", [["🌊", 50, 80]]]),
       GAME("Match the Mughal ideas.", "memory_match", "Empire pairs", "Find the matching pairs.", ["👑", "🕌", "🌿", "📜", "⚔️", "🏰"])],
      mc("Who built the Taj Mahal?", "Shah Jahan", [["Babur", "Earlier."], ["Akbar", "Grandfather."]], o("Famous.", "Shah Jahan."))],
    ["In Lahore", "The Badshahi **Mosque** was built under Aurangzeb.", "Lahore Fort and Shalimar Gardens are famous too.",
      [P(2, "Great mosques were built in Mughal times.", "A minaret of the Badshahi Mosque at night."), E("A garden with water.", "🌿", "Gardens.")],
      tf("The Shalimar Gardens are in Lahore.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Taj Mahal", "Badshahi Mosque", "Gardens and forts"],
  mini: [
    mc("Designing buildings is...", "architecture", [["astronomy", "Stars."], ["archery", "Bows."]], o("Build.", "Architecture.")),
    mc("A smooth shiny stone is...", "marble", [["mud", "Soft."], ["mist", "No."]], o("Shiny.", "Marble.")),
    tf("The Taj Mahal is in India.", true, o("Yes.", "Yes.")),
  ],
};

const end = {
  id: "end", kind: "use", title: "Change and legacy",
  words: { decline: "Slowly becoming weaker.", legacy: "What is left behind for later people." },
  stops: [
    ["Why it weakened", "After 1707 the empire began to **decline**.", "Wars, weak rulers and outside powers played a part.",
      [X("Slow change", "map", ["Split", "Lands broke away.", [["🧩", 35, 55]]], ["Company", "The East India Company grew.", [["🚢", 70, 55]]], ["1857", "The last emperor was removed.", [["📅", 55, 30]]])],
      mc("Which helped weaken the empire?", "conflicts and outside powers", [["too many gardens", "No."], ["shiny marble", "No."]], o("Power.", "Conflicts."))],
    ["What remains", "Their **legacy** includes buildings, food and art.", "Urdu grew richer in this time.",
      [P(3, "The Taj Mahal is a famous Mughal building.", "The Taj Mahal beside water."), E("A book of verse.", "📖", "Poetry.")],
      tf("Mughal buildings can still be visited.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Slow decline", "Ended in 1857", "Lasting legacy"],
  mini: [
    mc("Slowly becoming weaker is...", "decline", [["design", "Plan."], ["debate", "No."]], o("Weaker.", "Decline.")),
    mc("What is left for later people is a...", "legacy", [["ledge", "No."], ["lesson plan", "No."]], o("Left.", "Legacy.")),
    tf("The empire ended in a single day in 1526.", false, o("No.", "No.")),
  ],
};

export const topics = [topic({
  slug: "general-knowledge-class-5-the-mughal-empire", subject: "general-knowledge", cls: 5, topic: 10, title: "The Mughal Empire", unit: "History of South Asia",
  summary: "Learn how the Mughal Empire began, how Akbar ruled, what was built and why it declined.",
  objectives: ["Explain how it began", "Describe Akbar's rule", "Name great buildings", "Explain decline and legacy"],
  can: ["I can say who Babur was", "I can describe Akbar", "I can name buildings", "I can explain legacy"],
  real: "Lahore still shows Mughal forts, mosques and gardens.",
  std: [NC("5H1", "Study a non-European society that provides contrasts with British history"), NC("5H2", "Understand how knowledge of the past is constructed from a range of sources")],
  warm: [mc("Which is a source of the past?", "an old coin", [["a new phone", "No."], ["tomorrow's weather", "No."]], o("Old.", "Coin.")), mc("A century is...", "100 years", [["10 years", "A decade."], ["1000 years", "A millennium."]], o("Cent.", "100.")), tf("History is about the past.", true, o("Yes.", "Yes."))],
  parts: [start, akbar, build, end],
  oak: { programme: "history-primary-year-5", units: ["the-mughal-empire"], lessons: ["the-rise-of-the-mughals"], words: ["empire", "dynasty", "legacy"],
    mis: [["Children may think one emperor built everything", ["q3", "q12"]], ["Children may mix up Babur and Akbar", ["q1", "q19"]], ["Children may think the empire ended suddenly", ["q9", "q18"]]] },
  clip: { title: "Hamza visits Lahore Fort", caption: "Hamza explores Mughal Lahore.", backdrop: "town", scenes: [
    ["Gate.", "Hamza walks through a gate.", [["👦", 30, 60, "Hamza"], ["🏰", 70, 45]]],
    ["Walls.", "Red walls tower above.", [["🧱", 55, 45]]],
    ["Hall.", "Kings once held court.", [["👑", 55, 45]]],
    ["Art.", "Bright tiles catch the sun.", [["🎨", 55, 50]]],
    ["Garden.", "He sees cool water channels.", [["🌿", 45, 55], ["💧", 65, 55]]],
    ["Mosque.", "The great mosque is close.", [["🕌", 55, 45]]],
    ["Home.", "He draws what he saw.", [["📝", 45, 55], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("start", "recall", "s.fact", mc("Babur won the First Battle of Panipat in...", "1526", [["1857", "Much later."], ["1947", "Independence."]], o("Start.", "1526.")), mc("The ruler of an empire is an...", "emperor", [["engineer", "Builds."], ["editor", "No."]], o("Ruler.", "Emperor."))),
    Q("akbar", "recall", "a.fact", mc("Which emperor ruled from 1556 to 1605?", "Akbar", [["Humayun", "Earlier."], ["Aurangzeb", "Later."]], o("Long.", "Akbar.")), mc("Money paid to a government is called...", "tax", [["tip jar", "No."], ["toy", "No."]], o("Pay.", "Tax."))),
    Q("build", "recall", "b.fact", mc("The Taj Mahal is made mostly of...", "white marble", [["wood", "No."], ["glass", "No."]], o("White.", "Marble.")), mc("A place of prayer for Muslims is a...", "mosque", [["museum", "Displays."], ["market", "Shops."]], o("Pray.", "Mosque."))),
    Q("end", "recall", "e.fact", mc("The last Mughal emperor was removed in...", "1857", [["1526", "Start."], ["2000", "No."]], o("End.", "1857.")), mc("A slow weakening is called...", "decline", [["delight", "Joy."], ["decor", "Decoration."]], o("Weaker.", "Decline."))),
    Q("start", "recall", "s.fact2", mc("Babur was the founder of which family of rulers?", "the Mughals", [["the Tudors", "English."], ["the Romans", "European."]], o("Family.", "Mughals.")), mc("Which city was a key Mughal city in today's Pakistan?", "Lahore", [["Tokyo", "Japan."], ["Paris", "France."]], o("Fort.", "Lahore."))),
    Q("start", "reason", "r.why", mc("Why do historians study old coins?", "they give clues about rulers and dates", [["they can talk", "No."], ["they never change", "Not the point."]], o("Clue.", "Clues.")), mc("Why is a big empire hard to run?", "messages and officials must travel far", [["people do not eat", "No."], ["there are no roads ever", "No."]], o("Far.", "Distance."))),
    Q("akbar", "reason", "r.tol", mc("Why might tolerance help an empire?", "people feel included and less likely to rebel", [["it stops the rain", "No."], ["it removes all taxes", "No."]], o("Peace.", "Included.")), mc("Why keep tax records?", "to know who paid and plan spending", [["to make paper heavy", "No."], ["to hide money", "No."]], o("Plan.", "Plan."))),
    Q("build", "reason", "r.build", mc("Why do buildings tell us about rulers?", "they show wealth, skill and taste", [["they show the weather", "No."], ["they can walk", "No."]], o("Clue.", "Wealth.")), mc("Why are Mughal gardens laid out with water channels?", "for beauty and cooling", [["to park cars", "No."], ["to store grain", "No."]], o("Cool.", "Beauty."))),
    Q("end", "reason", "r.decl", mc("How did the East India Company gain power?", "through trade, armies and deals", [["by painting walls", "No."], ["by building gardens only", "No."]], o("Power.", "Trade and armies.")), mc("Why might weak rulers lead to trouble?", "local leaders take more control", [["the sun sets earlier", "No."], ["marble melts", "No."]], o("Control.", "Break away."))),
    Q("akbar", "reason", "r.source", mc("A story and a coin disagree. A historian should...", "compare several sources", [["pick the funniest", "No."], ["ignore both", "No."]], o("Check.", "Compare.")), mc("Who might record events at court?", "a court writer", [["a satellite", "Not then."], ["a robot", "Not then."]], o("Write.", "Writer."))),
    Q("end", "reason", "r.legacy", mc("Why is legacy important today?", "it shapes places, food and language", [["it changes the past", "No."], ["it stops time", "No."]], o("Today.", "Shapes.")), mc("What should visitors do at old monuments?", "care for them", [["scratch names on them", "No."], ["take stones home", "No."]], o("Protect.", "Care."))),
    Q("start", "reason", "s.pick", ms("Which belong to the Mughal story? Pick two.", ["Babur", "Akbar"], ["Henry VIII", "Julius Caesar"], o("Mughals.", "Two.")), ms("Which are sources about the past? Pick two.", ["old coins", "old writings"], ["tomorrow's news", "a new toy"], o("Old.", "Two."))),
    Q("build", "reason", "b.pick", ms("Which were built in Mughal times? Pick two.", ["Badshahi Mosque", "Taj Mahal"], ["Eiffel Tower", "Big Ben"], o("Mughal.", "Two.")), ms("Which are features of Mughal architecture? Pick two.", ["domes", "arches"], ["solar panels", "steel cables"], o("Old style.", "Two."))),
    Q("end", "reason", "e.pick", ms("Which helped bring the decline? Pick two.", ["wars over the throne", "outside powers"], ["white marble", "gardens"], o("Trouble.", "Two.")), ms("Which are part of the legacy? Pick two.", ["buildings", "poetry and food"], ["mobile phones", "rockets"], o("Old.", "Two."))),
    Q("start", "apply", "a.tf", tf("Babur came before Akbar.", true, o("Yes.", "Yes.")), tf("The Mughal Empire began after 1900.", false, o("1526.", "No."))),
    Q("akbar", "apply", "b.tf", tf("Akbar's court included people of different faiths.", true, o("Yes.", "Yes.")), tf("Akbar ruled for only a few days.", false, o("Nearly 50 years.", "No."))),
    Q("build", "apply", "c.tf", tf("Lahore Fort is linked with the Mughals.", true, o("Yes.", "Yes.")), tf("The Taj Mahal is in Lahore.", false, o("Agra.", "No."))),
    Q("start", "apply", "d.st", st("Type the founder of the Mughal Empire.", ["Babur"], o("B...", "Babur.")), st("Type the word for many lands under one ruler.", ["empire"], o("e...", "empire."))),
    Q("akbar", "apply", "e.st", st("Type the emperor known for tolerance.", ["Akbar"], o("A...", "Akbar.")), st("Type the word for money paid to government.", ["tax", "taxes"], o("t...", "tax."))),
    Q("end", "apply", "f.st", st("Type the word for what is left behind.", ["legacy"], o("leg...", "legacy.")), st("Type the year the last emperor was removed.", ["1857"], o("18..", "1857."))),
    Q("build", "apply", "g.fill", fill("Finish the fact.", "Shah {b1} built the Taj Mahal of white {b2}.", [["Jahan", "Sher", "Babur"], ["marble", "mud", "wood"]], o("Famous.", "Jahan marble.")), fill("Finish the Lahore line.", "The {b1} Mosque was built under {b2}.", [["Badshahi", "Blue", "Red"], ["Aurangzeb", "Babur", "Humayun"]], o("Lahore.", "Badshahi, Aurangzeb."))),
    Q("start", "apply", "h.fill", fill("Finish the start.", "Babur won at {b1} in {b2}.", [["Panipat", "Paris", "Perth"], ["1526", "2026", "1066"]], o("Start.", "Panipat 1526.")), fill("Finish the family line.", "A {b1} is rulers from one {b2}.", [["dynasty", "district", "diary"], ["family", "farm", "fort"]], o("Line.", "dynasty, family."))),
    Q("akbar", "apply", "i.match", mat("Match ruler to fact.", [["Babur", "founder"], ["Akbar", "tolerance"], ["Shah Jahan", "Taj Mahal"]], o("Rulers.", "Right pairs.")), mat("Match word to meaning.", [["empire", "many lands"], ["tax", "payment"], ["dynasty", "ruling family"]], o("Words.", "Right pairs."))),
    Q("build", "apply", "j.match", mat("Match building to city.", [["Taj Mahal", "Agra"], ["Badshahi Mosque", "Lahore"], ["Red Fort", "Delhi"]], o("Places.", "Right pairs.")), mat("Match feature to meaning.", [["dome", "rounded roof"], ["arch", "curved opening"], ["marble", "smooth stone"]], o("Build.", "Right pairs."))),
    Q("start", "apply", "k.order", ord("Order the rulers, earliest first.", ["Babur", "Akbar", "Shah Jahan"], o("Babur first.", "Right order.")), ord("Order these events.", ["1526 Panipat", "1605 Akbar dies", "1857 end"], o("Earliest first.", "Right order."))),
    Q("end", "apply", "l.order", ord("Order the story.", ["empire begins", "empire grows", "empire declines"], o("Start first.", "Right order.")), ord("Order the steps of study.", ["find sources", "compare them", "write conclusion"], o("Find first.", "Right order."))),
    Q("build", "apply", "m.hot", hot("Tap the mosque.", [["🕌", "mosque", 25, 50], ["⛺", "tent", 75, 50]], ["mosque"], { ...o("Dome.", "mosque."), labels: true }), hot("Tap the ruler's symbol.", [["👑", "crown", 25, 50], ["🧢", "cap", 75, 50]], ["crown"], { ...o("Ruler.", "crown."), labels: true })),
    Q("akbar", "apply", "n.hot", hot("Tap the record book.", [["📒", "ledger", 25, 50], ["🍭", "sweet", 75, 50]], ["ledger"], { ...o("Records.", "ledger."), labels: true }), hot("Tap a source about the past.", [["🪙", "old coin", 25, 50], ["📱", "new phone", 75, 50]], ["old coin"], { ...o("Old.", "coin."), labels: true })),
    Q("start", "apply", "o.slider", sld("Akbar ruled 1556 to 1605. Slide the years.", { min: 0, max: 60, step: 1 }, 49, 0, o("1605−1556.", "49.")), sld("From 1526 to 1556, slide the years.", { min: 0, max: 60, step: 1 }, 30, 0, o("1556−1526.", "30."))),
    Q("end", "apply", "p.slider", sld("From 1707 to 1857, slide the years.", { min: 0, max: 300, step: 10 }, 150, 0, o("1857−1707.", "150.")), sld("From 1526 to 1857 is about how many years? Slide.", { min: 0, max: 400, step: 10 }, 330, 0, o("About 331.", "330."))),
  ],
})];
