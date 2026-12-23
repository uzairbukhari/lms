// Class 5 General Knowledge topic 9: sustainability (England Year 5 geography).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const idea = {
  id: "idea", kind: "learn", title: "What sustainable means",
  words: { sustainable: "Meeting needs today without harming the future.", resource: "Something useful from nature or people." },
  stops: [
    ["Today and tomorrow", "**Sustainable** means caring for now and later.", "We use things without using them all up.",
      [X("Two generations", "meadow", ["Now", "We need food and water.", [["🍎", 35, 55], ["💧", 55, 55]]], ["Later", "Grandchildren will need them too.", [["👶", 65, 55], ["🌳", 80, 55]]])],
      mc("What does sustainable mean?", "meeting needs without harming the future", [["using everything fast", "No."], ["never using anything", "No."]], o("Balance.", "Balance."))],
    ["Resources", "Water, soil and forests are **resource**s.", "Some refill, some do not.",
      [P(1, "Forests give timber, shade and homes for animals.", "A green forest.")],
      tf("Forests are a natural resource.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Care for tomorrow", "Use with sense", "Resources matter"],
  mini: [
    mc("Which is a natural resource?", "water", [["a phone call", "No."], ["a birthday", "No."]], o("Nature.", "Water.")),
    mc("Sustainability thinks about...", "people now and in the future", [["only today", "No."], ["only one person", "No."]], o("Future.", "Both.")),
    tf("A sustainable choice can protect nature.", true, o("Yes.", "Yes.")),
  ],
};

const waste = {
  id: "waste", kind: "try", title: "Reduce, reuse, recycle",
  words: { reduce: "Use less.", reuse: "Use again.", recycle: "Turn old material into new things." },
  stops: [
    ["In order", "**Reduce** first, then **reuse**.", "**Recycle** what cannot be reused.",
      [X("The three Rs", "home", ["Less", "Buy only what you need.", [["🛒", 40, 55]]], ["Again", "Fill your bottle again.", [["🍶", 50, 55]]], ["New", "Glass can become new glass.", [["♻️", 60, 55]]]),
       HANDS("Do a waste check at home.", "Waste detective", ["Paper", "Pencil", "Gloves"], ["Look at today's rubbish with a grown-up.", "Sort into reuse, recycle, bin.", "Count each group.", "Pick one thing to reduce."])],
      mc("Which should come first?", "reduce", [["recycle", "Last of the three."], ["throw away", "No."]], o("Less.", "Reduce."))],
    ["Food waste", "Save leftovers and serve small portions.", "Wasted food wastes water and work.",
      [E("A plate with leftovers.", "🍲", "Save it.")],
      tf("Wasting food wastes the water used to grow it.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Use less first", "Use again", "Recycle last"],
  mini: [
    mc("Using a jar again is...", "reusing", [["reducing", "Using less."], ["recycling", "Making new."]], o("Again.", "Reuse.")),
    mc("Turning cans into new metal is...", "recycling", [["reusing", "Same item."], ["wasting", "No."]], o("New.", "Recycle.")),
    tf("Reducing means buying and using less.", true, o("Yes.", "Yes.")),
  ],
};

const water = {
  id: "water", kind: "play", title: "Water and land",
  words: { drought: "A long time with very little rain.", conserve: "Save and protect." },
  stops: [
    ["Precious water", "Droughts make water scarce.", "We can **conserve** it: turn off the tap.",
      [X("Saving drops", "town", ["Run", "A running tap wastes water.", [["🚰", 40, 55], ["💧", 55, 70]]], ["Stop", "Turn it off while brushing.", [["🪥", 60, 55], ["✅", 75, 40]]]),
       GAME("Match eco actions.", "memory_match", "Eco pairs", "Find the matching pairs.", ["💧", "♻️", "🚲", "🌳", "💡", "🛍️"])],
      mc("Which saves water?", "turning off the tap while brushing", [["leaving it running", "No."], ["washing one spoon under full flow", "No."]], o("Off.", "Off."))],
    ["Care for soil", "Trees hold soil with their roots.", "Planting them can stop it washing away.",
      [P(3, "Every drop from a tap counts.", "Water from a tap."), E("A tree with roots.", "🌳", "Holds soil.")],
      tf("Tree roots help hold soil.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Save water", "Plant trees", "Protect soil"],
  mini: [
    mc("A long time with little rain is a...", "drought", [["flood", "Too much water."], ["breeze", "Wind."]], o("Dry.", "Drought.")),
    mc("Which action conserves water?", "fixing a dripping tap", [["ignoring a leak", "No."], ["long showers", "No."]], o("Save.", "Fix.")),
    tf("Trees can help protect soil.", true, o("Yes.", "Yes.")),
  ],
};

const act = {
  id: "act", kind: "use", title: "Acting together",
  words: { community: "People who live or work together.", goal: "Something you aim to achieve." },
  stops: [
    ["Global goals", "Countries agreed 17 **goal**s.", "They include clean water and caring for life.",
      [X("One world", "space", ["Earth", "All countries share one planet.", [["🌍", 50, 50]]], ["Team", "Goals guide people to act.", [["🤝", 50, 55]]])],
      mc("How many Sustainable Development Goals are there?", "17", [["3", "No."], ["100", "No."]], o("UN.", "17."))],
    ["Your part", "A **community** can clean, plant and share.", "Small actions add up.",
      [P(2, "Volunteers can clean up together.", "People cleaning a beach."), E("Helping hands.", "🙌", "Together.")],
      tf("Small actions can add up.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Seventeen goals", "Work together", "Every action counts"],
  mini: [
    mc("People who live or work together form a...", "community", [["calendar", "No."], ["compass", "No."]], o("Group.", "Community.")),
    mc("A goal is...", "something we aim for", [["something we avoid", "No."], ["a kind of cup", "No."]], o("Aim.", "Aim.")),
    tf("One person can make no difference.", false, o("Actions add up.", "No.")),
  ],
};

export const topics = [topic({
  slug: "general-knowledge-class-5-a-sustainable-world", subject: "general-knowledge", cls: 5, topic: 9, title: "A Sustainable World", unit: "Geography",
  summary: "Understand sustainability, waste, water, soil and the global goals.",
  objectives: ["Explain sustainability", "Apply reduce, reuse, recycle", "Conserve water and soil", "Act with others"],
  can: ["I can explain sustainable", "I can use the three Rs", "I can save water", "I can plan an action"],
  real: "Choices at home affect rivers, forests and future children.",
  std: [NC("KS2-G3", "Describe and understand key aspects of human geography, including the distribution of natural resources including energy, food, minerals and water")],
  warm: [mc("Which is renewable energy?", "wind", [["coal", "Runs out."], ["oil", "Runs out."]], o("Last topic.", "Wind.")), mc("Which gives us timber?", "trees", [["rocks", "No."], ["sand", "No."]], o("Forest.", "Trees.")), tf("Rainfall refills rivers.", true, o("Yes.", "Yes."))],
  parts: [idea, waste, water, act],
  oak: { programme: "geography-primary-year-5", units: ["sustainability"], lessons: ["the-three-rs", "conserving-water"], words: ["sustainable", "resource", "recycle"],
    mis: [["Children may think recycling is the best first step", ["q8", "q9"]], ["Children may think water is unlimited", ["q14", "q22"]], ["Children may think only governments can help", ["q13", "q25"]]] },
  clip: { title: "Mohib's plan", caption: "Mohib helps his street waste less.", backdrop: "town", scenes: [
    ["Problem.", "Mohib sees bins overflowing.", [["👦", 30, 55, "Mohib"], ["🗑️", 65, 60]]],
    ["Check.", "He sorts the rubbish.", [["♻️", 55, 55]]],
    ["Reuse.", "Jars become pencil pots.", [["🫙", 50, 55]]],
    ["Water.", "He fixes a dripping tap.", [["🚰", 50, 55]]],
    ["Friends.", "Neighbours join the effort.", [["👨‍👩‍👧", 55, 55]]],
    ["Plant.", "They plant young trees.", [["🌳", 55, 55]]],
    ["Proud.", "The street looks cleaner.", [["✨", 45, 40], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("idea", "recall", "i.fact", mc("Meeting today's needs without harming tomorrow is...", "sustainable", [["wasteful", "No."], ["careless", "No."]], o("Future.", "Sustainable.")), mc("Something useful from nature, like water, is a...", "resource", [["remainder", "No."], ["receipt", "No."]], o("Useful.", "Resource."))),
    Q("waste", "recall", "w.fact", mc("Turning old material into new things is...", "recycling", [["reducing", "Use less."], ["reusing", "Use again."]], o("New.", "Recycling.")), mc("Using something again is...", "reusing", [["removing", "No."], ["refusing", "Say no."]], o("Again.", "Reusing."))),
    Q("water", "recall", "a.fact", mc("A long dry period is a...", "drought", [["drizzle", "Light rain."], ["dune", "Sand hill."]], o("Dry.", "Drought.")), mc("To save and protect is to...", "conserve", [["consume", "Use up."], ["cancel", "No."]], o("Save.", "Conserve."))),
    Q("act", "recall", "c.fact", mc("An aim we work towards is a...", "goal", [["gate", "No."], ["gift", "No."]], o("Aim.", "Goal.")), mc("A group who live or work near each other is a...", "community", [["collection", "Things."], ["committee", "Small group."]], o("Neighbours.", "Community."))),
    Q("waste", "recall", "w.fact2", mc("Which of the three Rs means use less?", "reduce", [["reuse", "Again."], ["recycle", "Make new."]], o("Less.", "Reduce.")), mc("Which can usually be recycled?", "a clean glass bottle", [["a greasy napkin", "No."], ["a banana skin", "Compost."]], o("Glass.", "Bottle."))),
    Q("idea", "reason", "r.future", mc("Why think about future children?", "they will need resources too", [["they cannot drink water", "No."], ["they will not exist", "No."]], o("Later.", "Need them.")), mc("A forest is cut and not replanted. What is likely?", "fewer trees for the future", [["more trees", "No."], ["nothing ever changes", "No."]], o("Gone.", "Fewer."))),
    Q("waste", "reason", "r.first", mc("Why is reducing better than recycling?", "less is made and thrown away", [["recycling is banned", "No."], ["it is louder", "No."]], o("Source.", "Less waste.")), mc("Why reuse a bag instead of a new one?", "it saves materials and energy", [["new bags are alive", "No."], ["it makes more rubbish", "No."]], o("Save.", "Saves."))),
    Q("waste", "reason", "r.food", mc("Why is wasted food wasted water?", "water was used to grow it", [["food is made of glass", "No."], ["water has no role", "No."]], o("Grow.", "Water.")), mc("Which lunchbox choice reduces waste?", "a reusable box", [["many single wrappers", "No."], ["a new bag each day", "No."]], o("Reuse.", "Box."))),
    Q("water", "reason", "r.drought", mc("Why save water in a drought?", "there is less to go around", [["taps make rain", "No."], ["rivers overflow", "No."]], o("Less.", "Limited.")), mc("Why fix a small drip?", "drops add up over days", [["a drip waters clouds", "No."], ["it makes noise only", "No."]], o("Add up.", "Adds up."))),
    Q("water", "reason", "r.soil", mc("Why can bare slopes lose soil?", "rain washes it away without roots", [["soil flies on sunny days", "No."], ["trees push it away", "No."]], o("Roots.", "No roots.")), mc("What could stop soil washing away?", "planting trees and grass", [["cutting all plants", "Worse."], ["paving every field", "No."]], o("Roots.", "Plant."))),
    Q("act", "reason", "r.goals", mc("Why do countries share goals?", "problems cross borders", [["to compete only", "No."], ["to copy flags", "No."]], o("Shared.", "Cross borders.")), mc("Why does a community effort work well?", "many small actions add up", [["only one does work", "No."], ["it stops everything", "No."]], o("Together.", "Add up."))),
    Q("idea", "reason", "i.pick", ms("Which are renewable? Pick two.", ["sunlight", "wind"], ["coal", "oil"], o("Refills.", "Two.")), ms("Which are natural resources? Pick two.", ["soil", "water"], ["a text message", "a birthday"], o("Nature.", "Two."))),
    Q("waste", "reason", "w.pick", ms("Which are reusing? Pick two.", ["refill a bottle", "use a jar for pencils"], ["throw away a jar", "buy a new bottle"], o("Again.", "Two.")), ms("Which reduce waste? Pick two.", ["buy only what is needed", "carry a cloth bag"], ["take extra bags", "print everything"], o("Less.", "Two."))),
    Q("water", "reason", "a.pick", ms("Which conserve water? Pick two.", ["shorter showers", "fix leaks"], ["leave taps on", "wash a car daily"], o("Save.", "Two.")), ms("Which protect soil? Pick two.", ["planting trees", "keeping grass cover"], ["removing all plants", "over-grazing"], o("Roots.", "Two."))),
    Q("idea", "apply", "a.tf", tf("A sustainable choice thinks about the future.", true, o("Yes.", "Yes.")), tf("All resources are unlimited.", false, o("Some run out.", "No."))),
    Q("waste", "apply", "b.tf", tf("Reusing means using something again.", true, o("Yes.", "Yes.")), tf("Recycling is the first of the three Rs.", false, o("Reduce first.", "No."))),
    Q("act", "apply", "c.tf", tf("There are 17 global goals.", true, o("Yes.", "Yes.")), tf("Only scientists can care for the planet.", false, o("Everyone.", "No."))),
    Q("idea", "apply", "d.st", st("Type the word for meeting needs without harming the future.", ["sustainable", "sustainability"], o("sus...", "sustainable.")), st("Type the word for something useful from nature.", ["resource"], o("res...", "resource."))),
    Q("waste", "apply", "e.st", st("Type the R that means use less.", ["reduce"], o("r...", "reduce.")), st("Type the R that turns old into new.", ["recycle"], o("r...", "recycle."))),
    Q("water", "apply", "f.st", st("Type the word for a long dry time.", ["drought"], o("d...", "drought.")), st("Type the word for saving and protecting.", ["conserve"], o("c...", "conserve."))),
    Q("waste", "apply", "g.fill", fill("Finish the order.", "First {b1}, then {b2}, then recycle.", [["reduce", "waste", "buy"], ["reuse", "bin", "burn"]], o("Rs.", "reduce, reuse.")), fill("Finish the fact.", "Wasting food also wastes {b1} and {b2}.", [["water", "paint", "music"], ["work", "noise", "laughs"]], o("Grown.", "water, work."))),
    Q("water", "apply", "h.fill", fill("Finish the soil fact.", "Tree {b1} hold the {b2}.", [["roots", "leaves", "birds"], ["soil", "sky", "sea"]], o("Under.", "roots, soil.")), fill("Finish the drought fact.", "A drought means very little {b1}, so we {b2} water.", [["rain", "sand", "noise"], ["save", "waste", "paint"]], o("Dry.", "rain, save."))),
    Q("idea", "apply", "i.match", mat("Match resource to source.", [["timber", "forest"], ["fish", "sea"], ["crops", "farmland"]], o("From.", "Right pairs.")), mat("Match word to meaning.", [["reduce", "use less"], ["reuse", "use again"], ["recycle", "make new"]], o("Rs.", "Right pairs."))),
    Q("act", "apply", "j.match", mat("Match action to benefit.", [["cycle to school", "cleaner air"], ["fix a leak", "saves water"], ["plant trees", "holds soil"]], o("Effect.", "Right pairs.")), mat("Match problem to fix.", [["overflowing bin", "sort waste"], ["dry garden", "water at dusk"], ["litter", "clean up"]], o("Fix.", "Right pairs."))),
    Q("waste", "apply", "k.order", ord("Order the three Rs.", ["reduce", "reuse", "recycle"], o("Less first.", "Right order.")), ord("Order a recycling trip.", ["sort", "collect", "make new"], o("Sort first.", "Right order."))),
    Q("act", "apply", "l.order", ord("Order a community project.", ["spot a problem", "plan", "act"], o("Notice first.", "Right order.")), ord("Order by waste, least first.", ["reuse a cup", "one paper cup", "ten paper cups"], o("Reuse first.", "Right order."))),
    Q("waste", "apply", "m.hot", hot("Tap the recycling symbol.", [["♻️", "recycle", 25, 50], ["🚫", "stop", 75, 50]], ["recycle"], { ...o("Arrows.", "recycle."), labels: true }), hot("Tap the reusable item.", [["🫙", "jar", 25, 50], ["🧻", "used tissue", 75, 50]], ["jar"], { ...o("Again.", "jar."), labels: true })),
    Q("water", "apply", "n.hot", hot("Tap what holds soil.", [["🌳", "tree", 25, 50], ["🪨", "pebble", 75, 50]], ["tree"], { ...o("Roots.", "tree."), labels: true }), hot("Tap where water is wasted.", [["🚰", "running tap", 25, 50], ["🧴", "closed bottle", 75, 50]], ["running tap"], { ...o("Flow.", "tap."), labels: true })),
    Q("water", "apply", "o.slider", sld("A tap drips 3 cups a day. Slide cups in 4 days.", { min: 0, max: 20, step: 1 }, 12, 0, o("3×4.", "12.")), sld("A shower uses 10 litres a minute. Slide litres for 5 minutes.", { min: 0, max: 100, step: 10 }, 50, 0, o("10×5.", "50."))),
    Q("act", "apply", "p.slider", sld("Slide the number of global goals.", { min: 0, max: 30, step: 1 }, 17, 0, o("UN.", "17.")), sld("6 friends plant 2 trees each. Slide trees.", { min: 0, max: 20, step: 1 }, 12, 0, o("6×2.", "12."))),
  ],
})];
