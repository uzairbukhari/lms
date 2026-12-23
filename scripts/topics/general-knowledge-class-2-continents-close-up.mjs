// Class 2 GK topic 10: continents close up (England Year 3 geography).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const seven = {
  id: "seven", kind: "learn", title: "Seven continents",
  words: { continent: "A very big area of land.", ocean: "A very big area of salty water." },
  stops: [
    ["The big lands", "There are seven **continent**s.", "Asia is the biggest.",
      [X("Big lands", "map", ["Asia", "Asia is the largest.", [["🌏", 45, 45, "Asia"]]], ["Africa", "Africa is the second biggest.", [["🌍", 60, 55, "Africa"]]], ["Europe", "Europe is next to Asia.", [["🏰", 35, 30, "Europe"]]])],
      mc("Which is the biggest continent?", "Asia", [["Europe", "Much smaller."], ["Australia", "Much smaller."]], o("Huge.", "Asia."))],
    ["More lands", "Also: North America, South America.", "Then Australia and Antarctica.",
      [P(1, "A globe shows land and sea.", "A globe.")],
      tf("Antarctica is very cold.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Seven continents", "Asia is biggest", "Oceans lie between"],
  mini: [
    mc("A very big area of land is a...", "continent", [["country", "Smaller."], ["city", "Smaller."]], o("Big.", "Continent.")),
    mc("Pakistan is in...", "Asia", [["Africa", "No."], ["Europe", "No."]], o("Where.", "Asia.")),
    tf("There are seven continents.", true, o("Yes.", "Yes.")),
  ],
};

const asia = {
  id: "asia", kind: "try", title: "Asia and Africa",
  words: { mountain: "A very high piece of land.", desert: "A very dry land." },
  stops: [
    ["Asia", "Asia has the tallest **mountain**s.", "K2 and Everest are in Asia.",
      [P(2, "Great mountains stand in Asia.", "Snowy mountain peaks."), E("A mountain flag.", "🏔️", "High up.")],
      mc("Where are K2 and Everest?", "Asia", [["Europe", "No."], ["South America", "No."]], o("Tall.", "Asia."))],
    ["Africa", "Africa has the Sahara **desert** and the Nile.", "Elephants and giraffes live there.",
      [X("Africa", "desert", ["Sand", "The huge Sahara.", [["🏜️", 40, 60]]], ["River", "The long Nile.", [["🌊", 65, 65]]], ["Animal", "A tall giraffe.", [["🦒", 80, 45]]]),
       HANDS("Explore with a grown-up.", "Map hunt", ["A world map", "Stickers"], ["Find Asia and add a sticker.", "Find Africa and add one.", "Find where you live.", "Say your continent."])],
      tf("The Sahara is a very dry place.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Asia: tall mountains", "Africa: big desert", "Rivers and animals"],
  mini: [
    mc("A very dry land is a...", "desert", [["forest", "Wet trees."], ["lake", "Water."]], o("Dry.", "Desert.")),
    mc("The Nile is a...", "river", [["mountain", "No."], ["desert", "No."]], o("Water.", "River.")),
    tf("The Sahara is in Africa.", true, o("Yes.", "Yes.")),
  ],
};

const others = {
  id: "others", kind: "play", title: "Around the world",
  words: { rainforest: "A warm, wet forest with many plants.", "ice sheet": "A very thick layer of ice on land." },
  stops: [
    ["Americas", "South America has the Amazon **rainforest**.", "North America has Canada and the USA.",
      [X("Green giant", "forest", ["Trees", "Very thick green trees.", [["🌳", 35, 50], ["🌳", 60, 50]]], ["Birds", "Bright parrots live there.", [["🦜", 75, 30]]]),
       GAME("Match the world pictures.", "memory_match", "World pairs", "Find the matching pairs.", ["🌏", "🏔️", "🦒", "🦜", "🐧", "🦘"])],
      mc("Where is the Amazon rainforest?", "South America", [["Antarctica", "Icy."], ["Europe", "No."]], o("Wet.", "South America."))],
    ["South and ice", "Kangaroos live in Australia.", "An **ice sheet** covers Antarctica.",
      [P(3, "Penguins live near Antarctica's ice.", "Penguins on ice."), E("A kangaroo jumps.", "🦘", "Australia.")],
      tf("Penguins live near Antarctica.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Amazon rainforest", "Australia's animals", "Antarctica's ice"],
  mini: [
    mc("A warm, wet forest is a...", "rainforest", [["desert", "Dry."], ["ice sheet", "Frozen."]], o("Wet.", "Rainforest.")),
    mc("Where do kangaroos live in the wild?", "Australia", [["Europe", "No."], ["Antarctica", "No."]], o("Hop.", "Australia.")),
    tf("Antarctica is covered in ice.", true, o("Yes.", "Yes.")),
  ],
};

const compare = {
  id: "compare", kind: "use", title: "Compare and find",
  words: { compare: "Look at how things are the same or different.", equator: "An imaginary line around the middle of Earth." },
  stops: [
    ["Hot and cold", "The **equator** is hot. The poles are cold.", "**Compare** places near and far from it.",
      [X("Hot line", "map", ["Middle", "Near the middle it is warm.", [["☀️", 50, 50]]], ["Top", "Near the top it is cold.", [["❄️", 50, 15]]], ["Bottom", "The bottom is icy too.", [["🧊", 50, 85]]])],
      mc("Where is it usually hottest?", "near the equator", [["at the North Pole", "Cold."], ["in Antarctica", "Cold."]], o("Middle.", "Equator."))],
    ["My home", "You live in a continent and a country.", "Then a city or village.",
      [E("A home on a map.", "🏠", "You are here.")],
      tf("A country is inside a continent.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Hot near equator", "Cold near poles", "Continent, country, city"],
  mini: [
    mc("The imaginary middle line is the...", "equator", [["axis", "Spins through poles."], ["coast", "Edge."]], o("Middle.", "Equator.")),
    mc("To spot same and different is to...", "compare", [["collect", "No."], ["copy", "No."]], o("Look.", "Compare.")),
    tf("The poles are warm.", false, o("Cold.", "No.")),
  ],
};

export const topics = [topic({
  slug: "general-knowledge-class-2-continents-close-up", subject: "general-knowledge", cls: 2, topic: 10, title: "Continents Close Up", unit: "Our world",
  summary: "Name the seven continents, discover famous places and animals, and compare hot and cold places.",
  objectives: ["Name seven continents", "Know key features", "Find animals by continent", "Compare hot and cold"],
  can: ["I can name the continents", "I can say what Asia has", "I can find animals", "I can compare places"],
  real: "Food, animals and stories come from places all over the world.",
  std: [NC("3G1", "Locate the world's countries, using maps to focus on continents"), NC("3G3", "Describe key aspects of physical geography")],
  warm: [mc("A very big area of salty water is an...", "ocean", [["island", "Land."], ["oasis", "Desert water."]], o("Sea.", "Ocean.")), mc("A flat picture of the world is a...", "map", [["mop", "No."], ["mat", "No."]], o("Picture.", "Map.")), tf("Water covers more of Earth than land.", true, o("Yes.", "Yes."))],
  parts: [seven, asia, others, compare],
  oak: { programme: "geography-primary-year-3", units: ["continents-and-oceans"], lessons: ["the-seven-continents"], words: ["continent", "ocean", "equator"],
    mis: [["Children may think continents are countries", ["q1", "q6"]], ["Children may think Antarctica is in the north", ["q9", "q17"]], ["Children may think all of Africa is desert", ["q8", "q23"]]] },
  clip: { title: "Ayesha's world trip", caption: "Ayesha travels the continents.", backdrop: "map", scenes: [
    ["Pack.", "Ayesha packs a bag.", [["👧", 30, 55, "Ayesha"], ["🎒", 60, 60]]],
    ["Asia.", "First she sees mountains.", [["🏔️", 50, 45]]],
    ["Africa.", "Next, giraffes wave.", [["🦒", 50, 50]]],
    ["Amazon.", "Parrots chatter in trees.", [["🦜", 55, 40], ["🌳", 70, 55]]],
    ["Australia.", "A kangaroo hops past.", [["🦘", 50, 55]]],
    ["Ice.", "Penguins waddle on ice.", [["🐧", 40, 60], ["🐧", 60, 60]]],
    ["Home.", "Ayesha is glad to be home.", [["🏠", 50, 55], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("seven", "recall", "s.fact", mc("A huge area of land is called a...", "continent", [["village", "Tiny."], ["street", "Tiny."]], o("Huge.", "Continent.")), mc("How many continents are there?", "seven", [["five", "Count again."], ["ten", "Too many."]], o("7.", "Seven."))),
    Q("asia", "recall", "a.fact", mc("A very high piece of land is a...", "mountain", [["valley", "Low."], ["beach", "Flat."]], o("High.", "Mountain.")), mc("The Sahara is a...", "desert", [["river", "No."], ["ocean", "No."]], o("Dry.", "Desert."))),
    Q("others", "recall", "o.fact", mc("Which continent has the Amazon?", "South America", [["Asia", "No."], ["Africa", "No."]], o("Where.", "S. America.")), mc("Which continent is mostly ice?", "Antarctica", [["Asia", "No."], ["Europe", "No."]], o("South.", "Antarctica."))),
    Q("compare", "recall", "c.fact", mc("The middle line round Earth is the...", "equator", [["pole", "Top or bottom."], ["border", "Country edge."]], o("Middle.", "Equator.")), mc("To compare places means to...", "look for same and different", [["count the stars", "No."], ["draw a fish", "No."]], o("Look.", "Compare."))),
    Q("seven", "recall", "s.fact2", mc("Which continent is England in?", "Europe", [["Asia", "No."], ["Africa", "No."]], o("Where.", "Europe.")), mc("Which continent is Pakistan part of?", "Asia", [["Europe", "No."], ["Australia", "No."]], o("Home.", "Asia."))),
    Q("seven", "reason", "r.diff", mc("How is a country different from a continent?", "a continent holds many countries", [["a country holds many continents", "Other way."], ["they are the same", "No."]], o("Inside.", "Many countries.")), mc("Why is a globe useful?", "it shows the round Earth", [["it grows food", "No."], ["it makes rain", "No."]], o("Round.", "Round."))),
    Q("asia", "reason", "r.des", mc("Why is a desert hard to live in?", "there is little water", [["there is too much rain", "No."], ["it is made of ice", "Not Sahara."]], o("Dry.", "Water.")), mc("Why do towns grow near the Nile?", "they need the water", [["it is salty", "No."], ["it is frozen", "No."]], o("Water.", "Water."))),
    Q("others", "reason", "r.forest", mc("Why is a rainforest full of plants?", "it is warm and wet", [["it is cold and dry", "No."], ["it has no sun", "No."]], o("Warm, wet.", "Grow.")), mc("Why do penguins have thick feathers?", "to stay warm on the ice", [["to swim in sand", "No."], ["to fly high", "Penguins do not fly."]], o("Cold.", "Warm."))),
    Q("compare", "reason", "r.heat", mc("Why are the poles so cold?", "the sun's rays arrive at a slant", [["there is no sun at all", "Not all year."], ["they are under water", "No."]], o("Slant.", "Slanted.")), mc("A place near the equator likely has...", "warm weather", [["thick ice all year", "No."], ["no rain ever", "No."]], o("Middle.", "Warm."))),
    Q("seven", "reason", "r.ocean", mc("Why can a boat go from Asia to Australia?", "sea lies between them", [["a road joins them", "No."], ["they are one country", "No."]], o("Water.", "Sea.")), mc("Which would you cross from Africa to South America?", "the Atlantic Ocean", [["a small pond", "No."], ["a desert", "No."]], o("Big water.", "Atlantic."))),
    Q("asia", "reason", "r.where", mc("A child sees snow on very high peaks. Likely from...", "the Himalaya and Karakoram", [["the Sahara", "Sandy."], ["the Amazon", "Forest."]], o("Snow.", "Mountains.")), mc("Which would help you plan a trip to Africa?", "a map", [["a spoon", "No."], ["a drum", "No."]], o("Map.", "Map."))),
    Q("seven", "reason", "s.pick", ms("Which are continents? Pick two.", ["Africa", "Europe"], ["Lahore", "Nile"], o("Big land.", "Two.")), ms("Which are oceans? Pick two.", ["Atlantic", "Pacific"], ["Sahara", "Amazon"], o("Water.", "Two."))),
    Q("others", "reason", "o.pick", ms("Which animals live on land in the right place? Pick two.", ["kangaroo in Australia", "giraffe in Africa"], ["penguin in the Sahara", "camel in Antarctica"], o("Match.", "Two.")), ms("Which are wet places? Pick two.", ["rainforest", "river"], ["desert", "sand dune"], o("Water.", "Two."))),
    Q("asia", "reason", "a.pick", ms("Which are in Asia? Pick two.", ["Pakistan", "Himalaya"], ["Sahara", "Amazon"], o("Asia.", "Two.")), ms("Which are in Africa? Pick two.", ["the Nile", "the Sahara"], ["K2", "Canada"], o("Africa.", "Two."))),
    Q("seven", "apply", "a.tf", tf("Asia is bigger than Europe.", true, o("Yes.", "Yes.")), tf("Australia is the largest continent.", false, o("Asia is.", "No."))),
    Q("others", "apply", "b.tf", tf("Antarctica is at the bottom of the globe.", true, o("Yes.", "Yes.")), tf("The Amazon rainforest is in Antarctica.", false, o("South America.", "No."))),
    Q("compare", "apply", "c.tf", tf("The equator goes around the middle.", true, o("Yes.", "Yes.")), tf("The North Pole is very hot.", false, o("Cold.", "No."))),
    Q("seven", "apply", "d.st", st("Type the biggest continent.", ["Asia"], o("A...", "Asia.")), st("Type the word for a huge area of salty water.", ["ocean"], o("o...", "ocean."))),
    Q("asia", "apply", "e.st", st("Type the word for very dry land.", ["desert"], o("d...", "desert.")), st("Type the name of the long river in Africa.", ["Nile", "the Nile"], o("N...", "Nile."))),
    Q("others", "apply", "f.st", st("Type the icy continent.", ["Antarctica"], o("A...", "Antarctica.")), st("Type the continent with kangaroos.", ["Australia", "Oceania"], o("Au...", "Australia."))),
    Q("compare", "apply", "g.fill", fill("Finish the fact.", "It is {b1} near the equator and {b2} near the poles.", [["hot", "purple", "quiet"], ["cold", "loud", "soft"]], o("Temperature.", "hot, cold.")), fill("Finish the line.", "Pakistan is a {b1} in {b2}.", [["country", "continent", "planet"], ["Asia", "Africa", "Europe"]], o("Place.", "country, Asia."))),
    Q("asia", "apply", "h.fill", fill("Finish the Africa line.", "The {b1} is a huge {b2}.", [["Sahara", "Nile", "K2"], ["desert", "ocean", "forest"]], o("Dry.", "Sahara desert.")), fill("Finish the Asia line.", "K2 is a very tall {b1} in {b2}.", [["mountain", "river", "desert"], ["Asia", "Africa", "Europe"]], o("High.", "mountain Asia."))),
    Q("seven", "apply", "i.match", mat("Match continent to feature.", [["Asia", "tallest peaks"], ["Africa", "Sahara"], ["Antarctica", "ice"]], o("Where.", "Right pairs.")), mat("Match word to meaning.", [["continent", "big land"], ["ocean", "big sea"], ["map", "flat picture"]], o("Words.", "Right pairs."))),
    Q("others", "apply", "j.match", mat("Match animal to home.", [["penguin", "ice"], ["giraffe", "African grassland"], ["parrot", "rainforest"]], o("Homes.", "Right pairs.")), mat("Match continent to animal.", [["Australia", "kangaroo"], ["Africa", "elephant"], ["Antarctica", "penguin"]], o("Homes.", "Right pairs."))),
    Q("seven", "apply", "k.order", ord("Order from biggest to smallest.", ["continent", "country", "city"], o("Big first.", "Right order.")), ord("Order finding a place on a globe.", ["find continent", "find country", "find city"], o("Big first.", "Right order."))),
    Q("compare", "apply", "l.order", ord("Order from coldest to hottest.", ["Antarctica", "England", "near the equator"], o("Ice first.", "Right order.")), ord("Order a trip from home.", ["leave home", "cross the sea", "reach Africa"], o("Start at home.", "Right order."))),
    Q("seven", "apply", "m.hot", hot("Tap the globe.", [["🌍", "globe", 25, 50], ["⚽", "football", 75, 50]], ["globe"], { ...o("Earth.", "globe."), labels: true }), hot("Tap the ocean.", [["🌊", "ocean", 25, 50], ["🏔️", "mountain", 75, 50]], ["ocean"], { ...o("Water.", "ocean."), labels: true })),
    Q("others", "apply", "n.hot", hot("Tap the animal of Australia.", [["🦘", "kangaroo", 25, 50], ["🐘", "elephant", 75, 50]], ["kangaroo"], { ...o("Hops.", "kangaroo."), labels: true }), hot("Tap the icy animal.", [["🐧", "penguin", 25, 50], ["🦒", "giraffe", 75, 50]], ["penguin"], { ...o("Ice.", "penguin."), labels: true })),
    Q("seven", "apply", "o.slider", sld("Slide the number of continents.", { min: 0, max: 12, step: 1 }, 7, 0, o("Seven.", "7.")), sld("You know 4 continents. How many more to know seven?", { min: 0, max: 10, step: 1 }, 3, 0, o("7−4.", "3."))),
    Q("compare", "apply", "p.slider", sld("A trip visits 2 continents, then 3 more. Slide.", { min: 0, max: 7, step: 1 }, 5, 0, o("2+3.", "5.")), sld("The map has 7 continents. You coloured 6. Slide the rest.", { min: 0, max: 7, step: 1 }, 1, 0, o("7−6.", "1."))),
  ],
})];
