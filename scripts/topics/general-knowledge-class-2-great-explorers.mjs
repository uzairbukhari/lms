// Class 2 General Knowledge topic 9: great explorers.
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const who = {
  id: "who", kind: "learn", title: "What explorers do",
  words: { explorer: "Someone who travels to learn about new places.", journey: "A long trip." },
  stops: [
    ["Curious travellers", "An **explorer** travels to learn.", "They ask: what is over there?",
      [X("Setting off", "sea", ["Ship", "A ship leaves the harbour.", [["⛵", 45, 55]]], ["Map", "The explorer studies a map.", [["🗺️", 55, 45]]])],
      mc("Why do explorers travel?", "to learn about places", [["to sleep all day", "No."], ["to hide", "No."]], o("Curious.", "Learn."))],
    ["Tools", "Maps and compasses help on a **journey**.", "A compass points north.",
      [P(1, "A compass helps travellers find the way.", "A compass on a map.")],
      tf("A compass points north.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Explorers learn", "Maps show places", "Compass points north"],
  mini: [
    mc("A person who travels to learn is an...", "explorer", [["engineer", "Builds."], ["egg", "No."]], o("Travel.", "Explorer.")),
    mc("Which tool points north?", "a compass", [["a spoon", "No."], ["a kite", "No."]], o("Needle.", "Compass.")),
    tf("A journey is a long trip.", true, o("Yes.", "Yes.")),
  ],
};

const battuta = {
  id: "battuta", kind: "try", title: "Ibn Battuta",
  words: { "Ibn Battuta": "A traveller from Morocco, born in 1304.", pilgrimage: "A journey to a holy place." },
  stops: [
    ["From Morocco", "**Ibn Battuta** left home aged about 21.", "He set off on a **pilgrimage** to Makkah.",
      [X("Starting out", "desert", ["Home", "He started in Tangier.", [["🏠", 25, 55], ["🧳", 40, 60]]], ["Sand", "He crossed deserts with camels.", [["🐪", 55, 55], ["🏜️", 75, 45]]])],
      mc("Where did Ibn Battuta start?", "Morocco", [["Japan", "No."], ["Brazil", "No."]], o("Tangier.", "Morocco."))],
    ["Far and wide", "He travelled for almost 30 years.", "He visited India, China and more.",
      [HANDS("Make your own travel diary.", "Explorer diary", ["Paper", "Crayons"], ["Draw your home.", "Draw a place to visit.", "Draw how you travel.", "Write one thing you see."]), P(2, "Camels carried travellers across deserts.", "Camels in the desert.")],
      tf("Ibn Battuta travelled for many years.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Born in Morocco", "Visited many lands", "Wrote about them"],
  mini: [
    mc("Which holy city did he set off to?", "Makkah", [["London", "No."], ["Paris", "No."]], o("Pilgrimage.", "Makkah.")),
    mc("Roughly how long did he travel?", "about 30 years", [["3 days", "No."], ["a week", "No."]], o("Long.", "About 30.")),
    tf("Ibn Battuta was born in Morocco.", true, o("Yes.", "Yes.")),
  ],
};

const others = {
  id: "others", kind: "play", title: "More explorers",
  words: { "Zheng He": "A Chinese admiral who led great sea voyages.", voyage: "A long journey by sea or space." },
  stops: [
    ["Big fleet", "**Zheng He** led huge fleets.", "His ships sailed to India and Africa.",
      [X("Sea voyage", "sea", ["Fleet", "Many ships set sail.", [["⛵", 30, 55], ["⛵", 55, 60]]], ["Gifts", "They swapped goods in ports.", [["🎁", 60, 55], ["🏺", 75, 60]]]),
       GAME("Match the explorer pictures.", "memory_match", "Explorer pairs", "Find the matching pairs.", ["🧭", "🗺️", "⛵", "🐪", "🏔️", "🚀"])],
      mc("Zheng He travelled mostly by...", "sea", [["bicycle", "No."], ["train", "No."]], o("Ships.", "Sea."))],
    ["High and higher", "In 1953 two people reached Everest's top.", "Tenzing Norgay and Edmund Hillary made it.",
      [E("A snowy mountain.", "🏔️", "Everest.")],
      tf("Everest is the highest mountain above sea level.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Zheng He sailed", "Everest climbed 1953", "Teams help explorers"],
  mini: [
    mc("A long journey by sea is a...", "voyage", [["vase", "No."], ["village", "No."]], o("Sea.", "Voyage.")),
    mc("Who climbed Everest with Edmund Hillary?", "Tenzing Norgay", [["Ibn Battuta", "Earlier time."], ["Zheng He", "Sailor."]], o("Climber.", "Tenzing.")),
    tf("Everest is in the Himalayas.", true, o("Yes.", "Yes.")),
  ],
};

const space = {
  id: "space", kind: "use", title: "Explorers today",
  words: { astronaut: "A person who travels in space.", discover: "Find something new." },
  stops: [
    ["Into space", "An **astronaut** explores space.", "In 1969 people first walked on the Moon.",
      [X("To the Moon", "space", ["Launch", "A rocket lifts off.", [["🚀", 50, 65]]], ["Moon", "People walk on the Moon.", [["🌕", 65, 35], ["🧑‍🚀", 45, 65]]])],
      mc("When did people first walk on the Moon?", "1969", [["1304", "Ibn Battuta born."], ["2030", "Future."]], o("Year.", "1969."))],
    ["You can explore", "Look, ask, and write what you **discover**.", "Your garden can be your first expedition.",
      [P(3, "Exploring starts with looking carefully.", "Looking through a magnifying glass."), E("A magnifying glass.", "🔍", "Look closer.")],
      tf("You can be an explorer near home.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Astronauts explore", "Moon walk 1969", "Explore near home"],
  mini: [
    mc("A space traveller is an...", "astronaut", [["artist", "No."], ["athlete", "No."]], o("Space.", "Astronaut.")),
    mc("To discover means to...", "find something new", [["forget", "No."], ["sleep", "No."]], o("New.", "Find.")),
    tf("People walked on the Moon in 1969.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "general-knowledge-class-2-great-explorers", subject: "general-knowledge", cls: 2, topic: 9, title: "Great Explorers", unit: "People and places",
  summary: "Meet Ibn Battuta, Zheng He, Everest climbers and astronauts.",
  objectives: ["Say what explorers do", "Tell about Ibn Battuta", "Name other explorers", "Explore with care"],
  can: ["I can explain explorer", "I can tell Ibn Battuta's story", "I can name other explorers", "I can record what I see"],
  real: "Explorers helped people learn about faraway lands.",
  std: [NC("KS2-G1", "Locate the world's countries, using maps"), NC("KS2-H1", "Note connections and trends over time in history")],
  warm: [mc("Which shows where places are?", "a map", [["a spoon", "No."], ["a drum", "No."]], o("Places.", "Map.")), mc("Which is a continent?", "Africa", [["Lahore", "City."], ["Nile", "River."]], o("Big land.", "Africa.")), tf("Ships travel on water.", true, o("Yes.", "Yes."))],
  parts: [who, battuta, others, space],
  oak: { programme: "history-primary-year-3", units: ["explorers-past-and-present"], lessons: ["ibn-battuta"], words: ["explorer", "voyage", "discover"],
    mis: [["Children may think explorers only come from Europe", ["q2", "q9"]], ["Children may think the world is already fully explored", ["q13", "q21"]], ["Children may think explorers travelled alone", ["q8", "q19"]]] },
  clip: { title: "Fatima's explorer day", caption: "Fatima explores her garden.", backdrop: "town", scenes: [
    ["Morning.", "Fatima packs a notebook.", [["👧", 30, 55, "Fatima"], ["📓", 60, 60]]],
    ["Map.", "She draws a garden map.", [["🗺️", 55, 45]]],
    ["Compass.", "North is near the gate.", [["🧭", 55, 45]]],
    ["Find.", "She spots a trail of ants.", [["🐜", 55, 60]]],
    ["Note.", "She writes what she sees.", [["✏️", 55, 50]]],
    ["Share.", "She tells Abbu her story.", [["👨", 65, 55]]],
    ["Explorer.", "Today she is an explorer.", [["🌟", 50, 40], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("who", "recall", "w.fact", mc("Someone who travels to learn about places is an...", "explorer", [["editor", "Words."], ["electrician", "Wires."]], o("Travel.", "Explorer.")), mc("A long trip is a...", "journey", [["jigsaw", "No."], ["jacket", "No."]], o("Trip.", "Journey."))),
    Q("battuta", "recall", "b.fact", mc("Ibn Battuta came from...", "Morocco", [["Canada", "No."], ["Russia", "No."]], o("North Africa.", "Morocco.")), mc("A journey to a holy place is a...", "pilgrimage", [["picnic", "No."], ["parade", "No."]], o("Holy.", "Pilgrimage."))),
    Q("others", "recall", "o.fact", mc("Zheng He was an admiral from...", "China", [["Spain", "No."], ["Egypt", "No."]], o("East.", "China.")), mc("The highest mountain above sea level is...", "Everest", [["K9", "No."], ["a hill", "No."]], o("Himalaya.", "Everest."))),
    Q("space", "recall", "s.fact", mc("Who travels into space?", "an astronaut", [["a sailor", "Sea."], ["a farmer", "Fields."]], o("Rocket.", "Astronaut.")), mc("People first walked on the...", "Moon", [["Sun", "Too hot."], ["Mars", "Not yet."]], o("1969.", "Moon."))),
    Q("who", "recall", "w.fact2", mc("Which shows where places are?", "a world map", [["a recipe", "Cooking."], ["a song", "No."]], o("Places.", "Map.")), mc("A needle that points north is in a...", "compass", [["calendar", "Dates."], ["clock", "Time."]], o("North.", "Compass."))),
    Q("who", "reason", "r.why", mc("Why did explorers make maps?", "so others could find the places", [["to decorate walls only", "No."], ["to hide places", "No."]], o("Help.", "Find places.")), mc("Why carry food and water on journeys?", "people need them to stay alive", [["to feed the map", "No."], ["to weigh the ship only", "No."]], o("Life.", "Need."))),
    Q("battuta", "reason", "r.diary", mc("Why is Ibn Battuta's story useful today?", "it tells what places were like then", [["it predicts tomorrow", "No."], ["it sells maps", "No."]], o("Past.", "History.")), mc("Why did camels help in deserts?", "they can travel far with little water", [["they can fly", "No."], ["they are very small", "No."]], o("Desert.", "Little water."))),
    Q("others", "reason", "r.fleet", mc("Why did big fleets swap goods?", "to get things not found at home", [["to lose things", "No."], ["to sink ships", "No."]], o("Trade.", "New goods.")), mc("Why climb with a partner on Everest?", "to help each other stay safe", [["to talk about lunch only", "No."], ["to go slower for fun", "No."]], o("Safety.", "Help."))),
    Q("others", "reason", "r.first", mc("Why were long voyages hard?", "there were storms and no quick help", [["the sea is always calm", "No."], ["ships could fly", "No."]], o("Storms.", "Danger.")), mc("Which came first, Ibn Battuta or the Moon landing?", "Ibn Battuta", [["the Moon landing", "1969 is later."], ["same year", "No."]], o("1300s.", "Battuta."))),
    Q("space", "reason", "r.space", mc("Why do astronauts need suits on the Moon?", "there is no air to breathe", [["it rains a lot", "No."], ["to look tall", "No."]], o("Air.", "No air.")), mc("Why do explorers still matter?", "there is still much to learn", [["all is already known", "No."], ["maps are banned", "No."]], o("Curious.", "More to learn."))),
    Q("space", "reason", "r.care", mc("Why should explorers treat places with care?", "people and nature live there", [["so no one remembers", "No."], ["to keep it secret from animals", "No."]], o("Respect.", "Care.")), mc("A good explorer meeting new people should...", "be polite and learn from them", [["take what they like", "No."], ["ignore them", "No."]], o("Respect.", "Polite."))),
    Q("who", "reason", "w.pick", ms("Which help explorers? Pick two.", ["a map", "a compass"], ["a pillow", "a toy drum"], o("Tools.", "Two.")), ms("Which should a traveller record? Pick two.", ["sights seen", "places visited"], ["nothing at all", "blank pages"], o("Notes.", "Two."))),
    Q("battuta", "reason", "b.pick", ms("Which lands did Ibn Battuta visit? Pick two.", ["India", "China"], ["Antarctica", "Australia"], o("Asia.", "Two.")), ms("Which are true of Ibn Battuta? Pick two.", ["born in Morocco", "travelled for years"], ["walked on the Moon", "climbed Everest"], o("Story.", "Two."))),
    Q("others", "reason", "o.pick", ms("Which are explorers? Pick two.", ["Zheng He", "Tenzing Norgay"], ["Big Ben", "the Sun"], o("People.", "Two.")), ms("Which are ways to travel? Pick two.", ["ship", "camel"], ["sofa", "desk"], o("Move.", "Two."))),
    Q("who", "apply", "a.tf", tf("A map can help you find places.", true, o("Yes.", "Yes.")), tf("A compass points to the Sun.", false, o("North.", "No."))),
    Q("battuta", "apply", "b.tf", tf("Ibn Battuta visited many lands.", true, o("Yes.", "Yes.")), tf("Ibn Battuta lived after the Moon landing.", false, o("Much earlier.", "No."))),
    Q("space", "apply", "c.tf", tf("Astronauts travel to space.", true, o("Yes.", "Yes.")), tf("People walked on the Moon in 1304.", false, o("1969.", "No."))),
    Q("who", "apply", "d.st", st("Type the word for a person who explores.", ["explorer"], o("e...", "explorer.")), st("Type the tool that points north.", ["compass"], o("c...", "compass."))),
    Q("battuta", "apply", "e.st", st("Type the country Ibn Battuta came from.", ["Morocco"], o("M...", "Morocco.")), st("Type the holy city he travelled to first.", ["Makkah", "Mecca"], o("M...", "Makkah."))),
    Q("others", "apply", "f.st", st("Type the highest mountain.", ["Everest", "Mount Everest"], o("E...", "Everest.")), st("Type the word for a long sea journey.", ["voyage"], o("v...", "voyage."))),
    Q("battuta", "apply", "g.fill", fill("Finish the story.", "Ibn Battuta left {b1} on a {b2}.", [["Morocco", "Japan", "Peru"], ["pilgrimage", "picnic", "bus"]], o("Start.", "Morocco, pilgrimage.")), fill("Finish the journey fact.", "He crossed {b1} with {b2}.", [["deserts", "clouds", "ovens"], ["camels", "trains", "rockets"]], o("Sand.", "deserts, camels."))),
    Q("space", "apply", "h.fill", fill("Finish the Moon fact.", "In {b1}, people walked on the {b2}.", [["1969", "1304", "2030"], ["Moon", "Sun", "sea"]], o("Year.", "1969, Moon.")), fill("Finish the exploring fact.", "An explorer {b1} and {b2} what they see.", [["looks", "sleeps", "hides"], ["records", "eats", "forgets"]], o("Look.", "looks, records."))),
    Q("others", "apply", "i.match", mat("Match explorer to journey.", [["Ibn Battuta", "across deserts"], ["Zheng He", "by great fleet"], ["astronaut", "to space"]], o("Who.", "Right pairs.")), mat("Match the place.", [["Everest", "mountain"], ["Moon", "space"], ["Makkah", "holy city"]], o("Where.", "Right pairs."))),
    Q("who", "apply", "j.match", mat("Match word to meaning.", [["journey", "long trip"], ["voyage", "sea trip"], ["map", "shows places"]], o("Words.", "Right pairs.")), mat("Match the item to its use.", [["compass", "find north"], ["diary", "record sights"], ["ship", "cross seas"]], o("Use.", "Right pairs."))),
    Q("battuta", "apply", "k.order", ord("Order Ibn Battuta's story.", ["born in Morocco", "sets off", "travels far"], o("Born first.", "Right order.")), ord("Order by time, earliest first.", ["Ibn Battuta", "Everest climb", "Moon landing"], o("Oldest first.", "Right order."))),
    Q("others", "apply", "l.order", ord("Order an expedition.", ["plan", "travel", "report"], o("Plan first.", "Right order.")), ord("Order by height, lowest first.", ["sea level", "a hill", "Everest"], o("Low first.", "Right order."))),
    Q("who", "apply", "m.hot", hot("Tap the direction tool.", [["🧭", "compass", 25, 50], ["🥄", "spoon", 75, 50]], ["compass"], { ...o("North.", "compass."), labels: true }), hot("Tap the place finder.", [["🗺️", "map", 25, 50], ["🎈", "balloon", 75, 50]], ["map"], { ...o("Places.", "map."), labels: true })),
    Q("space", "apply", "n.hot", hot("Tap the space traveller.", [["🧑‍🚀", "astronaut", 25, 50], ["🧑‍🌾", "farmer", 75, 50]], ["astronaut"], { ...o("Space.", "astronaut."), labels: true }), hot("Tap what goes to space.", [["🚀", "rocket", 25, 50], ["⛵", "boat", 75, 50]], ["rocket"], { ...o("Up.", "rocket."), labels: true })),
    Q("others", "apply", "o.slider", sld("Slide the climbers who reached Everest together in 1953.", { min: 0, max: 6, step: 1 }, 2, 0, o("Pair.", "2.")), sld("A ship sails 5 days, then 4 more. Slide days.", { min: 0, max: 12, step: 1 }, 9, 0, o("5+4.", "9."))),
    Q("battuta", "apply", "p.slider", sld("He travelled about 30 years. Slide in tens.", { min: 0, max: 50, step: 10 }, 30, 0, o("Three tens.", "30.")), sld("A camel walks 20 km each day for 2 days. Slide km.", { min: 0, max: 60, step: 10 }, 40, 0, o("20+20.", "40."))),
  ],
})];
