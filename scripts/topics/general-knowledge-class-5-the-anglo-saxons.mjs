// Class 5 GK topic 3: the Anglo-Saxons (England Year 5 history).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, num, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const after = {
  id: "after", kind: "learn", title: "After the Romans",
  words: { Romans: "People from the Roman Empire who ruled much of Britain.", settle: "To go and live in a place.", century: "A hundred years.", CE: "Common Era, a way of counting years." },
  stops: [
    ["The Romans leave", "Around 410 CE Roman rule ended.",
      "Roman soldiers left Britain around 410. Towns changed and people had to defend themselves.",
      [P(1, "Old stone walls tell us about long ago.", "An old stone wall with a window."),
       X("Changing times", "town",
         ["Before", "Roman soldiers guard the towns.", [["🪖", 45, 55]]],
         ["After", "Soldiers leave and life changes.", [["🏚️", 55, 55]]])],
      mc("About when did Roman rule in Britain end?", "around 410 CE", [["around 1066", "That is much later."], ["around 2000", "That is modern."]], o("Early.", "410."))],
    ["New arrivals", "Groups crossed the sea to **settle**.",
      "Angles, Saxons, Jutes and others came from northern Europe. Historians call them Anglo-Saxons.",
      [HANDS("Trace a sea route on a map with a grown-up.", "Across the sea", ["A map", "String", "A grown-up"], ["Find northern Germany and Denmark.", "Lay string to eastern England.", "Talk about the journey."]), E("A boat crossing waves to a shore.", "⛵🌊🏝️", "Across the sea.")],
      tf("Only Angles and Saxons came to Britain.", false, o("Others too.", "No."))],
  ],
  sum: ["Roman rule ended about 410", "Many groups settled", "We call them Anglo-Saxons"],
  mini: [
    mc("Anglo-Saxons came from...", "northern Europe", [["South America", "No."], ["Australia", "No."]], o("Across the North Sea.", "North Europe.")),
    tf("Anglo-Saxon is a name historians use for several groups.", true, o("Yes.", "Yes.")),
    mc("A century is...", "100 years", [["10 years", "That is a decade."], ["1000 years", "That is a millennium."]], o("Cent.", "100.")),
  ],
};

const life = {
  id: "life", kind: "try", title: "Kingdoms and homes",
  words: { kingdom: "A land ruled by a king or queen.", thatch: "A roof of straw or reeds.", warrior: "A fighter." },
  stops: [
    ["Many kingdoms", "England was not one country then.",
      "There were several **kingdoms**, such as Mercia, Wessex and Northumbria. Each had its own ruler.",
      [X("Kingdoms", "map",
        ["Northumbria", "In the north.", [["👑", 45, 25, "Northumbria"]]],
        ["Mercia", "In the middle.", [["👑", 45, 55, "Mercia"]]],
        ["Wessex", "In the south-west.", [["👑", 30, 75, "Wessex"]]])],
      mc("Which was an Anglo-Saxon kingdom?", "Mercia", [["France", "Not one of them."], ["Egypt", "Far away."]], o("Middle England.", "Mercia."))],
    ["Daily life", "Families lived in timber homes with **thatch**.",
      "Many were farmers. They grew crops and kept animals. A fire warmed the hall.",
      [P(2, "Thatched cottages still stand in some villages.", "A cottage in an English village."),
       HANDS("Build a model hall from paper.", "Make a hall", ["Card", "Straw or paper strips", "Glue"], ["Fold card into walls.", "Add a roof of strips.", "Draw a fire inside."])],
      tf("Most Anglo-Saxons lived by farming.", true, o("Crops and animals.", "Yes."))],
  ],
  sum: ["Several kingdoms", "Timber homes with thatch", "Farming life"],
  mini: [
    mc("Who ruled a kingdom?", "a king or queen", [["a ship", "No."], ["a mayor only", "Kings."]], o("Ruler.", "King/queen.")),
    tf("All Anglo-Saxons lived in one united country from the start.", false, o("Many kingdoms.", "No.")),
    mc("Thatch is...", "a roof of straw or reeds", [["a metal", "No."], ["a coin", "No."]], o("Roof.", "Straw.")),
  ],
};

const belief = {
  id: "belief", kind: "play", title: "Beliefs and change",
  words: { pagan: "A word for older religions in Europe before people became Christian.", monastery: "A place where monks live and pray.", convert: "To change to a new faith." },
  stops: [
    ["A change of faith", "Many people changed their **faith** over time.",
      "At first many followed older beliefs. Later many became Christians, and monasteries grew. Change took many years.",
      [X("Slowly", "forest",
        ["Early", "Older beliefs.", [["🌳", 45, 55]]],
        ["Later", "Churches and monasteries appear.", [["⛪", 55, 55]]]),
       GAME("Match the pairs from long ago.", "memory_match", "Saxon pairs", "Find the matching pairs.", ["👑", "⛵", "🌾", "📜", "⛪", "🛡️"])],
      tf("Changing beliefs happened overnight.", false, o("Slow.", "No."))],
    ["Books by hand", "Monks wrote **books** by hand.",
      "They copied and decorated pages. Each book took a long time to make.",
      [E("A hand writing with a feather quill.", "🪶📜", "Written by hand.")],
      mc("Before printing, books were made by...", "copying by hand", [["a printer machine", "Not yet."], ["a phone", "No."]], o("Hand.", "Copying."))],
  ],
  sum: ["Beliefs changed slowly", "Monasteries were centres of learning", "Books were copied by hand"],
  mini: [
    mc("Where did monks live?", "a monastery", [["a factory", "No."], ["a ship", "No."]], o("Pray.", "Monastery.")),
    tf("Monks copied books by hand.", true, o("Yes.", "Yes.")),
    mc("To convert means to...", "change to a new faith", [["build a boat", "No."], ["sell a cow", "No."]], o("Change.", "New faith.")),
  ],
};

const evidence = {
  id: "evidence", kind: "use", title: "How do we know?",
  words: { evidence: "Clues that help us find out what happened.", archaeologist: "Someone who studies the past through things dug up.", source: "Something that tells us about the past." },
  stops: [
    ["Digging up clues", "**Archaeologists** find **evidence**.",
      "Pots, tools, jewellery and post holes in the soil are clues. A famous ship burial was found at Sutton Hoo.",
      [P(3, "Fields can hide old remains under the soil.", "Green English fields."),
       X("Clue by clue", "lab",
         ["Find", "A broken pot.", [["🏺", 35, 55]]],
         ["Think", "What was it used for?", [["🤔", 55, 55]]],
         ["Learn", "Now we know a bit more.", [["📒", 75, 55]]])],
      mc("Who studies the past by digging?", "archaeologists", [["astronauts", "Space."], ["chefs", "Food."]], o("Dig.", "Archaeologists."))],
    ["Judge carefully", "One clue does not tell everything.",
      "A rich grave tells us about rich people, not everyone. Good historians use many **sources**.",
      [E("Scales weighing different clues.", "⚖️🏺📜", "Weigh the clues.")],
      tf("One object can tell us everything about a whole time.", false, o("Use many.", "No."))],
  ],
  sum: ["Evidence comes from objects and writing", "Archaeologists dig", "Use many sources"],
  mini: [
    mc("Which is evidence?", "a pot found in the soil", [["a guess", "Not evidence."], ["a dream", "No."]], o("Real object.", "Pot.")),
    tf("Sutton Hoo had an important burial.", true, o("Yes.", "Yes.")),
    mc("Why use many sources?", "to get a fuller picture", [["to confuse", "No."], ["to avoid learning", "No."]], o("More.", "Fuller picture.")),
  ],
};
life.words.kingdoms = "Lands each with a ruler.";
belief.words.faith = "A religion.";
belief.words.books = "Pages bound together.";
evidence.words.sources = "Things that tell us about the past.";
evidence.words.archaeologists = "People who study the past through things dug up.";

export const topics = [topic({
  slug: "general-knowledge-class-5-the-anglo-saxons", subject: "general-knowledge", cls: 5, topic: 3, title: "The Anglo-Saxons", unit: "History: Britain after the Romans",
  summary: "Find out who settled in Britain after the Romans, how they lived, how faith changed and how we know.",
  objectives: ["Explain the end of Roman rule", "Describe kingdoms and homes", "Describe how faith changed", "Use evidence"],
  can: ["I can say who settled", "I can describe daily life", "I can explain change over time", "I can judge a source"],
  real: "Many English town names, like those ending in -ham or -ton, come from Anglo-Saxon words.",
  std: [NC("KS2 history", "Britain's settlement by Anglo-Saxons and Scots")],
  warm: [mc("Baghdad was built beside which river?", "Tigris", [["Thames", "London."], ["Nile", "Egypt."]], o("Iraq.", "Tigris.")), mc("Who ruled Córdoba?", "the Umayyads", [["the Vikings", "No."], ["the Romans", "Earlier."]], o("Last topic.", "Umayyads.")), tf("Sources help us learn about the past.", true, o("Yes.", "Yes."))],
  parts: [after, life, belief, evidence],
  oak: { programme: "history-primary-year-5", units: ["britains-settlement-by-anglo-saxons-what-changed-after-the-romans-left"], lessons: ["britain-at-the-end-of-roman-rule", "the-anglo-saxons-come-to-britain", "anglo-saxon-kingdoms", "the-conversion-of-the-british-isles", "how-britain-changed-after-the-romans"], words: ["settle", "kingdom", "monastery", "evidence"],
    mis: [["Children may think only Angles and Saxons came", ["q2", "q21"]], ["Children may think there was one united England", ["q9", "q23"]], ["Children may think beliefs changed all at once", ["q17", "q27"]]] },
  clip: { title: "Ali digs up the past", caption: "Ali learns about clues in the ground.", backdrop: "farm", scenes: [
    ["A dig.", "Ali helps at a pretend dig at school.", [["👦", 25, 55, "Ali"], ["🪏", 60, 60]]],
    ["A pot.", "He finds pieces of a pot.", [["🏺", 50, 60]]],
    ["Brush.", "He cleans them gently with a brush.", [["🖌️", 55, 50]]],
    ["Think.", "Who used it? Maybe a family cooking.", [["🍲", 55, 55]]],
    ["More clues.", "A post hole shows where a house stood.", [["🪵", 45, 60], ["🛖", 70, 55]]],
    ["Careful.", "One pot cannot tell the whole story.", [["⚖️", 50, 50]]],
    ["Report.", "Ali writes what he found.", [["📒", 45, 55], ["✏️", 65, 55]]],
  ] },
  quiz: [
    Q("after", "recall", "a.date", num("Roman rule ended around the year...", 410, o("Early 400s.", "410.")), num("How many years from 410 to 610?", 200, o("Subtract.", "200."))),
    Q("after", "recall", "a.who", mc("Which groups settled after the Romans?", "Angles, Saxons and Jutes", [["Aztecs and Mayans", "They lived in the Americas."], ["Egyptians only", "No."]], o("North Europe.", "Angles, Saxons, Jutes.")), mc("Anglo-Saxons is a name for...", "several groups who settled in Britain", [["one family only", "Many groups."], ["a Roman army", "No."]], o("Historians.", "Groups."))),
    Q("after", "recall", "a.word", st("Type the word for 100 years.", ["century", "a century"], o("Starts with cent.", "Century.")), st("Type the word for going to live somewhere new.", ["settle", "settling"], o("Starts with sett.", "Settle."))),
    Q("life", "recall", "l.word", st("Type the word for a land ruled by a king or queen.", ["kingdom", "a kingdom"], o("King.", "Kingdom.")), st("Type the word for a roof of straw.", ["thatch"], o("Starts with th.", "Thatch."))),
    Q("belief", "recall", "b.word", st("Type the word for a place where monks live.", ["monastery", "a monastery"], o("Starts with mon.", "Monastery.")), st("Type the word for changing to a new faith.", ["convert", "conversion"], o("Starts with con.", "Convert."))),
    Q("evidence", "recall", "e.word", st("Type the word for clues about the past.", ["evidence"], o("Starts with evi.", "Evidence.")), st("Type the word for someone who digs to study the past.", ["archaeologist", "an archaeologist"], o("Starts with arch.", "Archaeologist."))),
    Q("life", "apply", "l.match", mat("Match the kingdom to its place.", [["Northumbria", "north"], ["Mercia", "middle"], ["Wessex", "south-west"]], o("Map.", "Right pairs.")), mat("Match the word to meaning.", [["thatch", "straw roof"], ["warrior", "fighter"], ["hall", "big room"]], o("Glossary.", "Right pairs."))),
    Q("evidence", "apply", "e.match", mat("Match the clue to what it may show.", [["pot", "cooking"], ["coin", "trade"], ["post hole", "building"]], o("Think.", "Right pairs.")), mat("Match the source to type.", [["pot", "object"], ["letter", "writing"], ["grave", "burial site"]], o("Kinds.", "Right pairs."))),
    Q("life", "apply", "l.hot", hot("Tap an Anglo-Saxon kingdom.", [["👑", "Mercia", 30, 50], ["🗼", "France", 60, 50], ["🏜️", "Egypt", 85, 50]], ["Mercia"], { ...o("In England.", "Mercia."), labels: true }), hot("Tap the kingdom in the south-west.", [["👑", "Wessex", 30, 60], ["👑", "Northumbria", 70, 30]], ["Wessex"], { ...o("South-west.", "Wessex."), labels: true })),
    Q("belief", "apply", "b.hot", hot("Tap where monks lived.", [["⛪", "monastery", 25, 50], ["🏭", "factory", 50, 50], ["🚢", "ship", 75, 50]], ["monastery"], { ...o("Pray.", "Monastery."), labels: true }), hot("Tap what monks used to write.", [["🪶", "quill", 25, 50], ["⌨️", "keyboard", 50, 50], ["📱", "phone", 75, 50]], ["quill"], { ...o("Feather.", "Quill."), labels: true })),
    Q("after", "apply", "a.order", ord("Order the events.", ["Romans leave Britain", "Groups settle", "Kingdoms grow"], o("Romans first.", "Leave, settle, grow.")), ord("Order by time, oldest first.", ["410 CE", "600 CE", "800 CE"], o("Smallest number.", "410, 600, 800."))),
    Q("belief", "apply", "b.order", ord("Order the change in faith.", ["Older beliefs common", "Some begin to convert", "Monasteries grow"], o("Start early.", "Old, change, grow.")), ord("Order making a hand-made book.", ["Prepare pages", "Copy the words", "Decorate"], o("Pages first.", "Prepare, copy, decorate."))),
    Q("evidence", "apply", "e.order", ord("Order an archaeologist's work.", ["Dig carefully", "Clean the find", "Think what it shows"], o("Dig first.", "Dig, clean, think.")), ord("Order how to judge a clue.", ["Look closely", "Compare sources", "Decide carefully"], o("Look first.", "Look, compare, decide."))),
    Q("after", "apply", "a.slider", sld("Slide to the year Roman rule ended.", { min: 300, max: 600, step: 10 }, 410, 0, o("410.", "410.")), sld("Slide to the year 200 years after 410.", { min: 300, max: 800, step: 10 }, 610, 0, o("410 + 200.", "610."))),
    Q("evidence", "apply", "e.slider", sld("Slide to show how many kinds of clue: pot, coin, post hole.", { min: 0, max: 6 }, 3, 0, o("Three.", "3.")), sld("Slide to show how many sources are better than one: at least...", { min: 0, max: 6 }, 2, 1, o("More than one.", "2."))),
    Q("life", "apply", "l.num", num("Northumbria, Mercia and Wessex: how many kingdoms named?", 3, o("Count.", "3.")), num("A hall holds 6 families of 4. How many people?", 24, o("6 x 4.", "24."))),
    Q("after", "apply", "a.fill", fill("Complete the sentence.", "Roman rule ended about {b1} and new groups came to {b2}.", [["410", "1066", "2000"], ["settle", "leave", "sleep"]], o("Early.", "410, settle.")), fill("Fill in.", "Angles and {b1} came from {b2} Europe.", [["Saxons", "Romans", "Incas"], ["northern", "southern", "western"]], o("North.", "Saxons, northern."))),
    Q("belief", "apply", "b.fill", fill("Complete.", "Monks lived in {b1} and copied {b2}.", [["monasteries", "factories", "ships"], ["books", "cars", "phones"]], o("Pray and write.", "Monasteries, books.")), fill("Choose the words.", "Faith changed {b1} over many {b2}.", [["slowly", "overnight", "never"], ["years", "minutes", "seconds"]], o("Gradual.", "Slowly, years."))),
    Q("belief", "apply", "b.tf", tf("Some Anglo-Saxons became Christians.", true, o("Yes.", "Yes.")), tf("Monks used printing machines.", false, o("By hand.", "No."))),
    Q("evidence", "apply", "e.pick", ms("Which are evidence? Pick two.", ["a pot", "a coin"], ["a guess", "a wish"], o("Real things.", "Pot, coin.")), ms("Which help judge the past? Pick two.", ["compare sources", "think carefully"], ["use one guess", "ignore clues"], o("Good habits.", "Both."))),
    Q("after", "reason", "r.name", mc("Why is 'Anglo-Saxon' not exactly right for every person who came?", "Other groups such as Jutes came too", [["Saxons never came", "They did."], ["Angles were Romans", "No."]], o("More groups.", "Jutes.")), mc("Why did life change when the Romans left?", "There was no Roman army or rule to protect towns", [["The sun stopped", "No."], ["Ships were banned", "No."]], o("Rule.", "No protection."))),
    Q("after", "reason", "r.sea", mc("Why might people have come across the sea?", "To find land to farm and live on", [["To visit museums", "No."], ["To drive cars", "No."]], o("Land.", "Farm and live.")), mc("Why was a boat important?", "Britain is an island", [["Boats cook food", "No."], ["Roads crossed the sea", "No."]], o("Water.", "Island."))),
    Q("life", "reason", "r.kingdoms", mc("Why is it wrong to say there was one England at first?", "There were several kingdoms with their own rulers", [["No one lived there", "People did."], ["They all spoke Latin", "Not the reason."]], o("Rulers.", "Several.")), mc("Why did kingdoms sometimes compete?", "Rulers wanted more land and power", [["They had one king", "No."], ["They could not farm", "No."]], o("Power.", "Land."))),
    Q("life", "reason", "r.farm", mc("Why did families keep animals?", "For food, wool and help on the farm", [["Animals wrote books", "No."], ["Animals built ships", "No."]], o("Use.", "Food and work.")), mc("Why use thatch?", "It was easy to find and kept rain out", [["It glowed", "No."], ["It was metal", "No."]], o("Local.", "Straw."))),
    Q("belief", "reason", "r.faith", mc("Why do we say faith changed gradually?", "Different people changed at different times", [["Everyone switched in one day", "No."], ["Nothing changed", "It did."]], o("Time.", "Different times.")), mc("Why were monasteries important?", "They kept learning and books", [["They sold boats", "No."], ["They made phones", "No."]], o("Learning.", "Books."))),
    Q("belief", "reason", "r.books", mc("Why were hand-written books precious?", "Each took a long time to make", [["They were free", "Costly."], ["They were made of glass", "No."]], o("Time.", "Slow to make.")), mc("Why can books help historians?", "They record what people thought and did", [["They are magic", "No."], ["They replace all digging", "Both help."]], o("Record.", "Writing."))),
    Q("evidence", "reason", "r.grave", mc("Why might a rich grave mislead?", "It shows the rich, not everyone", [["Graves are fake", "No."], ["Rich people had no things", "No."]], o("Whose life?", "Only some.")), mc("A gold buckle is found. What can we say?", "Someone had skill and wealth", [["Everyone wore gold", "Too big a claim."], ["Nobody farmed", "No."]], o("Careful.", "Skill and wealth."))),
    Q("evidence", "reason", "r.sources", mc("Why use both objects and writing?", "They tell us different things", [["Writing is always false", "No."], ["Objects talk", "No."]], o("Together.", "Fuller.")), mc("Why do historians sometimes disagree?", "Clues can be read in more than one way", [["They guess without clues", "No."], ["There are no clues", "There are."]], o("Meaning.", "Interpretation."))),
    Q("after", "apply", "a.tf", tf("Britain had Roman roads and towns before the Anglo-Saxons.", true, o("Yes.", "Yes.")), tf("Anglo-Saxons arrived before the Romans left in 2000.", false, o("No.", "No."))),
    Q("life", "apply", "l.pick", ms("Which were kingdoms? Pick two.", ["Mercia", "Wessex"], ["Rome", "Cairo"], o("In England.", "Mercia, Wessex.")), ms("Which did farm families do? Pick two.", ["grow crops", "keep animals"], ["drive trains", "use phones"], o("Old farm.", "Crops, animals."))),
  ],
})];
