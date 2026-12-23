// Class 5 GK topic 2: Baghdad and the wider world in the early 9th century (England Year 5 history).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, num, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const world = {
  id: "world", kind: "learn", title: "A connected world",
  words: { region: "A large area of the world.", merchant: "A person who buys and sells goods.", caliph: "A Muslim ruler of a large state.", capital: "The city where a ruler governs.", Abbasid: "The family of caliphs who ruled from Baghdad." },
  stops: [
    ["The world around 800", "Baghdad was the **Abbasid** **capital**.",
      "The Abbasid caliphs founded Baghdad in 762 beside the River Tigris. Around the year 800 it was a huge, busy city.",
      [P(3, "A map with pins shows how far places can connect.", "A world map with pins."),
       X("Three regions", "map",
         ["Europe", "Kingdoms in Europe traded too.", [["🏰", 25, 45, "Europe"]]],
         ["Baghdad", "Baghdad sat between east and west.", [["🕌", 50, 55, "Baghdad"]]],
         ["Asia", "India and China lay to the east.", [["🏯", 78, 45, "Asia"]]])],
      mc("Which river was Baghdad built beside?", "the Tigris", [["the Thames", "That is in London."], ["the Amazon", "That is in South America."]], o("Iraq.", "Tigris."))],
    ["Regions were linked", "Regions were not **isolated**.",
      "Traders, travellers and letters moved between Europe, the Mediterranean and Asia. News and ideas moved too.",
      [E("A camel caravan and a ship carry goods.", "🐫🐫⛵", "Land and sea routes.")],
      tf("Europe, the Mediterranean and Asia had no contact with each other.", false, o("They traded.", "No."))],
  ],
  sum: ["Baghdad was the Abbasid capital", "It was founded in 762", "Regions were connected"],
  mini: [
    mc("Who founded Baghdad?", "the Abbasid caliphs", [["the Romans", "Rome was elsewhere."], ["the Vikings", "They came from the north."]], o("Ruling family.", "Abbasids.")),
    mc("A caliph was a...", "ruler", [["ship", "No."], ["river", "No."]], o("Leader.", "Ruler.")),
    tf("Ideas could travel with travellers.", true, o("Yes.", "Yes.")),
  ],
};
world.words.isolated = "Cut off from others.";

const east = {
  id: "east", kind: "try", title: "Roads to the east",
  words: { silk: "A smooth fabric first made in China.", spice: "A plant product that flavours food.", numeral: "A symbol for a number.", paper: "A thin sheet used for writing." },
  stops: [
    ["Goods from the east", "**Silk** and **spices** travelled far.",
      "Silk came from China. Spices came from India and beyond. Ships and camels carried them to Baghdad's markets.",
      [P(1, "Smooth white silk cloth.", "A piece of white silk."),
       X("Trade route", "desert",
         ["China", "Silk sets off west.", [["🧵", 20, 55, "silk"]]],
         ["India", "Spices join the trade.", [["🌶️", 50, 55, "spices"]]],
         ["Baghdad", "Goods reach the markets.", [["🕌", 80, 55]]])],
      mc("Where did silk first come from?", "China", [["Britain", "No."], ["Brazil", "No."]], o("Far east.", "China."))],
    ["Ideas from the east", "More than goods: **ideas** travelled.",
      "Indian numerals reached Baghdad and were later used in Europe. Paper making spread from China through Central Asia.",
      [HANDS("Make a route map with a grown-up.", "Idea map", ["Paper", "Pencil", "A grown-up"], ["Draw China, India and Baghdad.", "Draw arrows for goods.", "Add arrows for ideas."]), E("Arrows carry numbers and paper.", "🔢📄➡️", "Ideas move too.")],
      tf("Baghdad's links with the east were only about buying and selling.", false, o("Ideas too.", "No."))],
  ],
  sum: ["Silk and spices came from the east", "Paper and numerals spread", "Links were about ideas too"],
  mini: [
    mc("Paper making spread from...", "China", [["Spain only", "Spain got it later."], ["the Moon", "No."]], o("East.", "China.")),
    mc("Our number symbols came partly from...", "India, through Arab scholars", [["Iceland", "No."], ["Brazil", "No."]], o("East.", "India.")),
    tf("Spices can flavour food.", true, o("Yes.", "Yes.")),
  ],
};
east.words.ideas = "Thoughts and knowledge.";

const wisdom = {
  id: "wisdom", kind: "play", title: "House of Wisdom",
  words: { scholar: "A person who studies deeply.", translate: "To change words into another language.", library: "A place with many books.", astronomy: "The study of stars and planets." },
  stops: [
    ["A place of learning", "Scholars **translated** many books.",
      "In Baghdad's House of Wisdom, scholars translated books from Greek, Persian and Indian into Arabic. They studied medicine, maths and stars.",
      [X("Books in, ideas out", "classroom",
        ["Collect", "Books arrive from many lands.", [["📚", 30, 55, "books"]]],
        ["Translate", "Scholars translate them.", [["✍️", 50, 55, "translate"]]],
        ["Share", "Ideas are shared and improved.", [["💡", 70, 55, "share"]]])],
      mc("What did scholars do with books from other lands?", "translated and studied them", [["burned them", "No."], ["hid them all", "They shared knowledge."]], o("Words.", "Translated."))],
    ["People of many faiths", "Scholars were from many faiths and places.",
      "Muslim, Christian and Jewish scholars, among others, worked and learned in Baghdad. Knowledge was shared.",
      [GAME("Match pairs of learning tools.", "memory_match", "Scholar pairs", "Find the matching pairs.", ["📚", "✍️", "🔭", "🔢", "🩺", "🧭"])],
      tf("Only Muslim scholars worked in the House of Wisdom.", false, o("Many faiths.", "No."))],
  ],
  sum: ["Books were translated", "Scholars came from many faiths", "Maths, medicine and astronomy grew"],
  mini: [
    mc("The House of Wisdom was a place for...", "learning and translating", [["racing camels", "No."], ["selling only silk", "No."]], o("Books.", "Learning.")),
    mc("Astronomy is the study of...", "stars and planets", [["animals", "That is zoology."], ["rocks", "That is geology."]], o("Sky.", "Stars.")),
    tf("Translating helps ideas reach new people.", true, o("Language.", "Yes.")),
  ],
};
wisdom.words.faith = "A religion.";

const cordoba = {
  id: "cordoba", kind: "use", title: "Baghdad and Córdoba",
  words: { Córdoba: "A great city in Muslim Spain.", Umayyad: "The family who ruled Córdoba.", compare: "To look for what is the same and different.", mosque: "A place of worship for Muslims." },
  stops: [
    ["Two great cities", "**Córdoba** was in the west.",
      "Córdoba in Spain was ruled by the Umayyads. It had a famous mosque with striped arches and many books.",
      [P(2, "Striped arches inside the great mosque of Córdoba.", "Red and white striped arches."),
       X("East and west", "town",
        ["Baghdad", "Capital in the east.", [["🕌", 25, 55, "Baghdad"]]],
        ["Córdoba", "Capital in the west.", [["🏛️", 75, 55, "Córdoba"]]])],
      mc("Where is Córdoba?", "Spain", [["China", "No."], ["Egypt", "No."]], o("Europe.", "Spain."))],
    ["Same and different", "They were alike, but not **identical**.",
      "Both were Muslim cities with learning. They had different rulers and different places.",
      [E("Two cities with some shared and some different features.", "⚖️", "Compare.")],
      tf("Baghdad and Córdoba were exactly the same.", false, o("Different rulers.", "No."))],
  ],
  sum: ["Córdoba was in Spain", "Both cities valued learning", "They had different rulers"],
  mini: [
    mc("Who ruled Córdoba?", "the Umayyads", [["the Vikings", "No."], ["the Romans", "Much earlier."]], o("A family.", "Umayyads.")),
    tf("Both cities had places of learning.", true, o("Yes.", "Yes.")),
    mc("Which is different between the two cities?", "their rulers", [["that people lived there", "Both had."], ["that books existed", "Both had."]], o("Leaders.", "Rulers.")),
  ],
};
cordoba.words.identical = "Exactly the same.";

export const topics = [topic({
  slug: "general-knowledge-class-5-baghdad-and-the-wider-world", subject: "general-knowledge", cls: 5, topic: 2, title: "Baghdad and the Wider World", unit: "History: early Islamic civilisation",
  summary: "How Baghdad linked Europe, the Mediterranean and Asia through trade and ideas, and how it compared with Córdoba.",
  objectives: ["Place Baghdad in the world around 800", "Describe trade with the east", "Explain the House of Wisdom", "Compare Baghdad and Córdoba"],
  can: ["I can show how regions were linked", "I can name goods and ideas that travelled", "I can explain translation", "I can compare two cities"],
  real: "Our numbers, many words and much science travelled through cities like Baghdad.",
  std: [NC("KS2 history", "A non-European society that provides contrasts with British history: early Islamic civilisation, including a study of Baghdad c. AD 900")],
  warm: [mc("Baghdad was built beside which river?", "Tigris", [["Nile", "Nile is in Egypt."], ["Thames", "London."]], o("Iraq.", "Tigris.")), mc("Baghdad was in the shape of a...", "circle", [["square", "Its plan was round."], ["star", "No."]], o("Round city.", "Circle.")), tf("Baghdad was founded in the 700s.", true, o("762.", "Yes."))],
  parts: [world, east, wisdom, cordoba],
  oak: { programme: "history-primary-year-5", units: ["early-islamic-civilisation-what-connected-baghdad-to-the-wider-world"], lessons: ["europe-the-mediterranean-and-asia-in-the-early-9th-century-world", "baghdads-connections-to-the-east", "baghdad-and-the-spread-of-ideas", "baghdad-and-cordoba"], words: ["caliph", "trade", "scholar", "translate"],
    mis: [["Children may think regions were isolated from each other", ["q6", "q21"]], ["Children may think links were only about trade, not ideas", ["q9", "q24"]], ["Children may think only Muslims studied there, or that Baghdad and Córdoba were identical", ["q27", "q30"]]] },
  clip: { title: "Idris follows a book", caption: "A book travels from China to Spain.", backdrop: "desert", scenes: [
    ["A boy.", "In Baghdad, Idris loves to read.", [["👦", 40, 55, "Idris"], ["📖", 65, 55]]],
    ["Paper.", "His book is made of paper, an idea from China.", [["📄", 50, 55, "paper"]]],
    ["Numbers.", "Inside are number symbols from India.", [["🔢", 50, 55, "123"]]],
    ["Scholars.", "Scholars of many faiths translate and discuss.", [["🧔", 30, 55], ["🧓", 55, 55], ["👩‍🏫", 75, 55]]],
    ["A journey.", "A traveller takes a copy west by camel.", [["🐫", 45, 60]]],
    ["Ships.", "Then it crosses the sea.", [["⛵", 55, 55]]],
    ["Córdoba.", "In Spain, a girl opens the same book.", [["👧", 40, 55], ["📖", 62, 55]]],
  ] },
  quiz: [
    Q("world", "recall", "w.found", mc("Baghdad was founded by the...", "Abbasid caliphs", [["Umayyads of Spain", "They ruled Córdoba."], ["Vikings", "No."]], o("Family.", "Abbasids.")), mc("In which century was Baghdad founded?", "the 8th century", [["the 12th century", "Later."], ["the 1st century", "Earlier."]], o("762.", "8th."))),
    Q("world", "recall", "w.word", st("Type the word for a Muslim ruler of a large state.", ["caliph", "a caliph"], o("Starts with c.", "Caliph.")), st("Type the word for a city where a ruler governs.", ["capital", "a capital"], o("Starts with cap.", "Capital."))),
    Q("east", "recall", "e.word", st("Type the word for a smooth fabric from China.", ["silk"], o("4 letters.", "Silk.")), st("Type the word for a thin sheet for writing.", ["paper"], o("5 letters.", "Paper."))),
    Q("wisdom", "recall", "h.word", st("Type the word for changing words into another language.", ["translate", "translation", "translating"], o("Starts with trans.", "Translate.")), st("Type the word for the study of stars and planets.", ["astronomy"], o("Starts with astro.", "Astronomy."))),
    Q("cordoba", "recall", "c.word", st("Type the name of the family that ruled Córdoba.", ["umayyads", "umayyad", "the umayyads"], o("Starts with U.", "Umayyads.")), st("Type the word for a Muslim place of worship.", ["mosque", "a mosque"], o("Starts with m.", "Mosque."))),
    Q("world", "apply", "w.num", num("Baghdad was founded in 762. What year is 38 years later?", 800, o("Add.", "800.")), num("How many years from 762 to 800?", 38, o("Subtract.", "38."))),
    Q("wisdom", "apply", "h.num", num("A scholar translates 12 pages a day. How many in 5 days?", 60, o("12 times 5.", "60.")), num("A library has 4 shelves of 25 books. How many books?", 100, o("4 times 25.", "100."))),
    Q("east", "apply", "e.fill", fill("Complete the trade sentence.", "{b1} came from China and {b2} from India.", [["Silk", "Snow", "Coal"], ["spices", "penguins", "ice"]], o("Goods.", "Silk, spices.")), fill("Fill the idea sentence.", "{b1} making and number {b2} travelled west.", [["Paper", "Rain", "Glass"], ["symbols", "stones", "clouds"]], o("Ideas.", "Paper, symbols."))),
    Q("wisdom", "apply", "h.fill", fill("Complete the learning sentence.", "Scholars {b1} books into {b2}.", [["translated", "burned", "lost"], ["Arabic", "music", "paint"]], o("Language.", "Translated, Arabic.")), fill("Fill in the facts.", "They studied {b1} and {b2}.", [["maths", "football", "cartoons"], ["medicine", "video games", "cars"]], o("Old subjects.", "Maths, medicine."))),
    Q("world", "apply", "w.match", mat("Match the city to its place.", [["Baghdad", "beside the Tigris"], ["Córdoba", "in Spain"], ["London", "in England"]], o("Map.", "Right pairs.")), mat("Match the word to its meaning.", [["merchant", "buys and sells"], ["caliph", "ruler"], ["scholar", "studies"]], o("Glossary.", "Right pairs."))),
    Q("east", "apply", "e.match", mat("Match the item with its source.", [["silk", "China"], ["spices", "India"], ["paper", "China first"]], o("East.", "Right pairs.")), mat("Match the carrier to the route.", [["camel", "desert"], ["ship", "sea"], ["pen", "writing"]], o("Think.", "Right pairs."))),
    Q("world", "apply", "w.order", ord("Order these events.", ["Baghdad is founded", "Around 800 it is very busy", "Ideas spread westward"], o("Founding first.", "762, 800, later.")), ord("Order a book's journey.", ["Written in the east", "Translated in Baghdad", "Read in the west"], o("East to west.", "Write, translate, read."))),
    Q("east", "apply", "e.order", ord("Order silk's journey west.", ["China", "Central Asia", "Baghdad"], o("Far to near.", "China, Central Asia, Baghdad.")), ord("Order how knowledge grows.", ["Collect books", "Translate them", "Add new ideas"], o("Collect first.", "Collect, translate, add."))),
    Q("world", "apply", "w.hot", hot("Tap the city beside the Tigris.", [["🕌", "Baghdad", 50, 50], ["🏰", "London", 25, 40], ["🏯", "Beijing", 80, 45]], ["Baghdad"], { ...o("Iraq.", "Baghdad."), labels: true }), hot("Tap the city in Spain.", [["🕌", "Baghdad", 70, 50], ["🏛️", "Córdoba", 25, 55], ["🏯", "Beijing", 85, 40]], ["Córdoba"], { ...o("West.", "Córdoba."), labels: true })),
    Q("wisdom", "apply", "h.hot", hot("Tap the tool used to study stars.", [["🔭", "telescope", 25, 50], ["🍳", "pan", 50, 50], ["🪣", "bucket", 75, 50]], ["telescope"], { ...o("Sky.", "Telescope."), labels: true }), hot("Tap what scholars translated.", [["📚", "books", 25, 50], ["🍉", "fruit", 50, 50], ["⚽", "ball", 75, 50]], ["books"], { ...o("Reading.", "Books."), labels: true })),
    Q("world", "apply", "w.slider", sld("Slide to the year Baghdad was founded.", { min: 600, max: 900, step: 2 }, 762, 0, o("762.", "762.")), sld("Slide to the year about 38 years after 762.", { min: 600, max: 900, step: 10 }, 800, 0, o("Around 800.", "800."))),
    Q("cordoba", "apply", "c.slider", sld("Slide to show how many capital cities we compare here.", { min: 0, max: 6 }, 2, 0, o("Baghdad and Córdoba.", "2.")), sld("Slide to show how many centuries ago 800 was, roughly, from 2000.", { min: 0, max: 20 }, 12, 0, o("2000 minus 800 is 1200.", "12."))),
    Q("world", "recall", "w.tf", tf("Baghdad was a busy city around 800.", true, o("Yes.", "Yes.")), tf("Baghdad was built in Britain.", false, o("Iraq.", "No."))),
    Q("cordoba", "apply", "c.pick", ms("Which were true of both cities? Pick two.", ["they valued learning", "they had mosques"], ["they had trains", "they shared one ruler"], o("Shared.", "Both.")), ms("Which describe Córdoba? Pick two.", ["in Spain", "ruled by Umayyads"], ["beside the Tigris", "founded by Abbasids"], o("West.", "Spain and Umayyads."))),
    Q("east", "apply", "e.pick", ms("Which travelled along the routes? Pick two.", ["silk", "ideas"], ["skyscrapers", "lorries"], o("Old trade.", "Silk and ideas.")), ms("Which were studied in Baghdad? Pick two.", ["maths", "astronomy"], ["computer games", "space rockets"], o("Old subjects.", "Maths and stars."))),
    Q("world", "reason", "r.linked", mc("Why can we say regions were not isolated?", "Goods, people and ideas moved between them", [["Nobody left home", "Many travelled."], ["Seas were walls", "Ships crossed them."]], o("Movement.", "Exchange.")), mc("A coin from far away is found in Europe. What might it tell us?", "There were links through trade or travel", [["Coins fly", "No."], ["It was made by ants", "No."]], o("Travel.", "Links."))),
    Q("world", "reason", "r.place", mc("Why was Baghdad's place useful?", "It sat where river and land routes met", [["It was on the Moon", "No."], ["No one could reach it", "Many could."]], o("Routes.", "Meeting point.")), mc("Why does a river help a city?", "Water, food and transport", [["It blocks all trade", "It carries boats."], ["It makes silk", "No."]], o("River.", "Useful."))),
    Q("east", "reason", "r.ideas", mc("Why did ideas travel with merchants?", "People talk and share as they trade", [["Ideas are kept in boxes only", "No."], ["Merchants cannot speak", "They can."]], o("Talk.", "Share.")), mc("Why was paper important?", "It made copying and sharing books easier", [["It was used to build walls", "No."], ["It tastes nice", "No."]], o("Books.", "Sharing."))),
    Q("wisdom", "reason", "r.translate", mc("Why translate books into Arabic?", "So more scholars could read and use them", [["To hide them", "No."], ["To make them shorter only", "No."]], o("Read.", "Access.")), mc("How did scholars add to old knowledge?", "They studied, tested and improved ideas", [["They never changed anything", "They did."], ["They threw them away", "No."]], o("Build on.", "Improve."))),
    Q("wisdom", "reason", "r.faiths", mc("Why is it good that scholars of many faiths worked together?", "They shared languages and knowledge", [["It stopped learning", "No."], ["Only one could talk", "No."]], o("Together.", "Share.")), mc("A Christian scholar translating Greek in Baghdad shows...", "people of different faiths helped learning", [["only Muslims could read", "No."], ["Greek was banned", "No."]], o("Many.", "Many faiths."))),
    Q("cordoba", "reason", "r.different", mc("Why do historians say the cities were not identical?", "They had different rulers and places", [["They had no buildings", "Both had."], ["One was imaginary", "Both were real."]], o("Differences.", "Rulers.")), mc("How can two places be similar and different?", "They share some things and differ in others", [["They must be exactly the same", "No."], ["Similar means identical", "No."]], o("Compare.", "Both."))),
    Q("cordoba", "reason", "r.west", mc("Why might ideas reach Europe through Córdoba?", "It was in Europe and linked to the Muslim world", [["It was on an empty island", "No."], ["It had no books", "It had many."]], o("Bridge.", "Link.")), mc("What could a visitor to Córdoba learn?", "Knowledge gathered from many places", [["Nothing at all", "No."], ["Only cooking", "No."]], o("Books.", "Learning."))),
    Q("east", "reason", "r.more", mc("Which shows Baghdad's links were more than trade?", "Indian numbers and Chinese paper making arrived", [["Silk was sold", "That is trade."], ["A market opened", "That is trade."]], o("Ideas.", "Numbers and paper.")), mc("Why do we still meet Baghdad's legacy today?", "Ideas it helped pass on are still used", [["Its markets still sell to us", "Not directly."], ["Its boats sail our rivers", "No."]], o("Legacy.", "Ideas."))),
    Q("cordoba", "apply", "c.tf", tf("Córdoba had a famous mosque with arches.", true, o("Striped arches.", "Yes.")), tf("Córdoba was in India.", false, o("Spain.", "No."))),
    Q("east", "apply", "e.tf", tf("Indian numerals reached Baghdad.", true, o("From the east.", "Yes.")), tf("Silk was first made in Spain.", false, o("Far east.", "China."))),
  ],
})];
