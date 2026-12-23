// Class 5 Data & AI topic 12: AI for good final project.
import { topic, P, Q, o, X, E, HANDS, GAME, NC, CSTA, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const problem = {
  id: "problem", kind: "learn", title: "Choose a good problem",
  words: { impact: "The difference something makes.", stakeholder: "Anyone affected by a project." },
  stops: [
    ["Real problem", "Pick a problem that matters.", "Think about its **impact**.",
      [X("Ideas", "town", ["Water", "Leaking pipes waste water.", [["🚰", 30, 55]]], ["Litter", "Rubbish fills parks.", [["🗑️", 70, 55]]])],
      mc("The difference a project makes is its...", "impact", [["impulse", "No."], ["input only", "No."]], o("Change.", "Impact."))],
    ["Who is affected?", "A **stakeholder** is affected.", "Ask what they need.",
      [E("People.", "👨‍👩‍👧", "Who?")],
      tf("Neighbours can be stakeholders in a park project.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Choose a real problem", "Think about impact", "Find stakeholders"],
  mini: [
    mc("Anyone affected by a project is a...", "stakeholder", [["screenshot", "No."], ["spreadsheet", "No."]], o("Affected.", "Stakeholder.")),
    mc("A good first project is...", "small and clear", [["solve everything at once", "Too big."], ["no purpose", "No."]], o("Small.", "Clear.")),
    tf("AI can help with some problems, not all.", true, o("Yes.", "Yes.")),
  ],
};

const data = {
  id: "data", kind: "try", title: "Plan the data",
  words: { "training data": "Examples an AI learns from.", bias: "Unfair lean in data or results.", privacy: "Keeping personal details safe." },
  stops: [
    ["Good examples", "AI learns from **training data**.", "Missing kinds make **bias**.",
      [X("Photos", "lab", ["Many", "Many kinds of litter.", [["🥤", 25, 50], ["📰", 50, 50], ["🍌", 75, 50]]], ["Few", "Only one kind: unfair.", [["🥤", 50, 50]]])],
      mc("Training only on red apples may make the AI...", "miss green apples", [["learn every fruit", "No."], ["speak French", "No."]], o("Missing.", "Green."))],
    ["Protect people", "Respect **privacy**.", "Do not photograph faces without permission.",
      [HANDS("Plan with a grown-up.", "Sorting plan", ["Paper", "Household items"], ["Choose two kinds of rubbish.", "Collect ten examples each.", "Sort them into piles.", "Write what would confuse a computer."]), E("A lock.", "🔒", "Private.")],
      tf("Ask permission before using people's photos.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Many kinds of examples", "Check for bias", "Protect privacy"],
  mini: [
    mc("Examples an AI learns from are...", "training data", [["holiday plans", "No."], ["receipts only", "No."]], o("Learn.", "Training data.")),
    mc("An unfair lean is called...", "bias", [["byte", "Memory."], ["bonus", "No."]], o("Lean.", "Bias.")),
    tf("More varied examples can help fairness.", true, o("Yes.", "Yes.")),
  ],
};

const test = {
  id: "test", kind: "play", title: "Test and check",
  words: { accuracy: "How often the answers are right.", "human check": "A person reviews the result." },
  stops: [
    ["Score it", "**Accuracy** is correct over total.", "18 right out of 20 is 90%.",
      [X("Scores", "classroom", ["Right", "Eighteen correct.", [["✅", 35, 55, "18"]]], ["Wrong", "Two wrong.", [["❌", 70, 55, "2"]]]),
       GAME("Match AI words.", "memory_match", "AI pairs", "Find the matching pairs.", ["🤖", "📊", "⚖️", "🔒", "🧑", "✅"])],
      mc("8 right out of 10 is...", "80%", [["8%", "Not of ten."], ["18%", "Added."]], o("Out of 100.", "80."))],
    ["Humans decide", "A **human check** matters.", "AI can be wrong and sound sure.",
      [E("A magnifier.", "🔎", "Check.")],
      tf("A confident AI answer can still be wrong.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Measure accuracy", "Test new examples", "A person checks"],
  mini: [
    mc("How often answers are right is...", "accuracy", [["altitude", "Height."], ["agility", "Movement."]], o("Right.", "Accuracy.")),
    mc("Test with examples the AI has...", "not seen before", [["seen many times", "Too easy."], ["drawn itself", "No."]], o("New.", "New.")),
    tf("People should review important AI results.", true, o("Yes.", "Yes.")),
  ],
};

const present = {
  id: "present", kind: "use", title: "Present your idea",
  words: { pitch: "A short talk selling an idea.", limitation: "Something a project cannot do well." },
  stops: [
    ["Tell the story", "A **pitch** says the problem, idea and impact.", "Keep it short.",
      [X("Slides", "classroom", ["Problem", "Litter in the park.", [["🗑️", 25, 50]]], ["Idea", "A sorting helper.", [["🤖", 50, 50]]], ["Good", "A cleaner park.", [["🌳", 75, 50]]])],
      mc("A short talk that explains an idea is a...", "pitch", [["pattern", "No."], ["pixel", "Dot."]], o("Talk.", "Pitch."))],
    ["Be honest", "Say one **limitation**.", "Explain how you keep it fair.",
      [P(1, "Planning together helps a project grow.", "Children working on a project."), P(2, "Solar panels are one example of technology helping people.", "Solar panels."), E("A badge.", "🏅", "Done.")],
      tf("Honest limits build trust.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Problem, idea, impact", "Show limits", "Be honest"],
  mini: [
    mc("Something it cannot do well is a...", "limitation", [["landmark", "Place."], ["lantern", "Light."]], o("Limit.", "Limitation.")),
    mc("A pitch should include the...", "problem and idea", [["only a colour", "No."], ["your lunch", "No."]], o("Both.", "Problem.")),
    tf("A good project helps people or nature.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "data-ai-class-5-ai-for-good-final-project", subject: "data-ai", cls: 5, topic: 12, title: "AI for Good: Final Project", unit: "AI project",
  summary: "Choose a real problem, plan fair data, test for accuracy and present an honest pitch.",
  objectives: ["Choose a worthwhile problem", "Plan fair, private data", "Test with accuracy", "Present and reflect"],
  can: ["I can choose a problem", "I can plan data fairly", "I can check accuracy", "I can pitch my idea"],
  real: "AI helps spot crop disease and sort recycling.",
  std: [CSTA("1B-IC-18", "Discuss computing technologies that have changed the world"), CSTA("1B-DA-06", "Organise and present collected data visually")],
  warm: [mc("Which is personal information?", "a home address", [["the colour blue", "No."], ["a triangle", "No."]], o("Private.", "Address.")), mc("Data used to teach a computer is...", "examples", [["excuses", "No."], ["echoes", "No."]], o("Learn.", "Examples.")), tf("AI is made by people.", true, o("Yes.", "Yes."))],
  parts: [problem, data, test, present],
  oak: { programme: "computing-primary-year-5", units: ["data-and-ai-project"], lessons: ["planning-an-ai-project"], words: ["training data", "bias", "accuracy"],
    mis: [["Children may think AI is always right", ["q9", "q17"]], ["Children may think more of the same data removes bias", ["q7", "q13"]], ["Children may forget privacy", ["q8", "q18"]]] },
  clip: { title: "Maryam's clean park", caption: "Maryam plans an AI litter helper.", backdrop: "town", scenes: [
    ["Park.", "Maryam sees litter in the park.", [["👧", 25, 55, "Maryam"], ["🗑️", 65, 60]]],
    ["Idea.", "An AI could help sort it.", [["💡", 55, 35]]],
    ["Data.", "She collects many kinds of examples.", [["📷", 55, 50]]],
    ["Fair.", "Cans, paper, peel and more.", [["🥫", 30, 55], ["📰", 55, 55], ["🍌", 80, 55]]],
    ["Test.", "New items are tried.", [["✅", 55, 45]]],
    ["Check.", "A person checks mistakes.", [["🧑", 40, 55], ["🔎", 65, 45]]],
    ["Pitch.", "Her class loves the idea.", [["👏", 45, 45], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("problem", "recall", "p.fact", mc("Who is affected by a project?", "stakeholders", [["sensors", "Parts."], ["pixels", "Dots."]], o("Affected.", "Stakeholders.")), mc("The change a project makes is called...", "impact", [["iteration only", "Repeat."], ["icon", "Picture."]], o("Change.", "Impact."))),
    Q("data", "recall", "d.fact", mc("An AI learns from...", "training data", [["wishes", "No."], ["weather only", "No."]], o("Examples.", "Data.")), mc("Keeping personal details safe is...", "privacy", [["publicity", "Showing."], ["pricing", "No."]], o("Safe.", "Privacy."))),
    Q("test", "recall", "t.fact", mc("Correct answers divided by all answers gives...", "accuracy", [["area", "Space."], ["angle", "Turn."]], o("Right.", "Accuracy.")), mc("A person checking AI results is a...", "human check", [["power cut", "No."], ["hard reset", "No."]], o("Person.", "Check."))),
    Q("present", "recall", "s.fact", mc("A short talk about your idea is a...", "pitch", [["patch", "Fix."], ["prompt only", "Request."]], o("Talk.", "Pitch.")), mc("Something your project does badly is a...", "limitation", [["licence", "Permit."], ["layout", "Design."]], o("Limit.", "Limitation."))),
    Q("data", "recall", "d.fact2", mc("An unfair lean in results is...", "bias", [["buffer", "Memory."], ["binary", "0 and 1."]], o("Lean.", "Bias.")), mc("Before using a friend's photo you need...", "permission", [["a password of theirs", "Never."], ["a bigger screen", "No."]], o("Ask.", "Permission."))),
    Q("problem", "reason", "r.small", mc("Why start small?", "you can test and improve it", [["so nobody notices", "No."], ["big ideas are banned", "No."]], o("Test.", "Test.")), mc("Which problem suits an AI helper best?", "sorting pictures of litter", [["making someone kind", "Not data."], ["changing the date", "No."]], o("Patterns.", "Pictures."))),
    Q("data", "reason", "r.bias", mc("1,000 photos of white cats only. The AI...", "may miss black cats", [["knows all cats", "No."], ["is perfectly fair", "No."]], o("Missing.", "Black.")), mc("How to reduce bias?", "add varied examples", [["copy the same photo", "No new kinds."], ["remove all tests", "No."]], o("Variety.", "Varied."))),
    Q("data", "reason", "r.priv", mc("Why not collect names with litter photos?", "they are not needed and are private", [["names weigh too much", "No."], ["AI hates names", "No."]], o("Need.", "Private.")), mc("The safest plan is to...", "collect only what you need", [["collect everything", "Risky."], ["post it online", "No."]], o("Less.", "Need only."))),
    Q("test", "reason", "r.test", mc("Why test with new examples?", "to see if it really learned", [["to copy the answers", "No."], ["to slow the AI", "No."]], o("Learned.", "Learned.")), mc("AI gets 100% on training pictures only. So...", "test on new ones too", [["it is perfect", "Not proven."], ["delete the data", "No."]], o("New.", "Test."))),
    Q("test", "reason", "r.acc", mc("15 right of 20, or 16 of 20: which is better?", "16 of 20", [["15 of 20", "Less."], ["they are equal", "No."]], o("More.", "16.")), mc("45 right out of 50 is...", "90%", [["45%", "Not out of 100."], ["95%", "No."]], o("×2.", "90."))),
    Q("present", "reason", "r.honest", mc("Why share limitations?", "so people know when to check", [["to hide the idea", "No."], ["to make it expensive", "No."]], o("Trust.", "Check.")), mc("AI says a plant is healthy, a farmer is unsure. Best?", "ask an expert to check", [["believe the AI always", "No."], ["ignore the plant", "No."]], o("Check.", "Expert."))),
    Q("problem", "reason", "p.pick", ms("Which are stakeholders for a park helper? Pick two.", ["park visitors", "cleaners"], ["a cloud", "a number"], o("People.", "Two.")), ms("Which are good AI-for-good ideas? Pick two.", ["spot crop disease from photos", "sort recycling"], ["trick people with fake news", "spy on neighbours"], o("Good.", "Two."))),
    Q("data", "reason", "d.pick", ms("Which make data fairer? Pick two.", ["many kinds of examples", "examples from different places"], ["one kind only", "ignore mistakes"], o("Varied.", "Two.")), ms("Which protect privacy? Pick two.", ["ask permission", "remove names"], ["share addresses", "post faces"], o("Safe.", "Two."))),
    Q("test", "reason", "t.pick", ms("Which help testing? Pick two.", ["new examples", "counting right and wrong"], ["guessing the score", "testing nothing"], o("Measure.", "Two.")), ms("When should a person check? Pick two.", ["health advice", "a choice that affects someone"], ["choosing a font colour", "naming a folder"], o("Important.", "Two."))),
    Q("problem", "apply", "a.tf", tf("A project should help people or nature.", true, o("Yes.", "Yes.")), tf("Every problem needs AI.", false, o("Not always.", "No."))),
    Q("data", "apply", "b.tf", tf("Data can contain bias.", true, o("Yes.", "Yes.")), tf("Photos of faces need no permission.", false, o("Ask.", "No."))),
    Q("test", "apply", "c.tf", tf("Accuracy can be written as a percentage.", true, o("Yes.", "Yes.")), tf("AI never makes mistakes.", false, o("It can.", "No."))),
    Q("data", "apply", "d.st", st("Type the word for unfair lean in data.", ["bias"], o("b...", "bias.")), st("Type the word for keeping details safe.", ["privacy"], o("priv...", "privacy."))),
    Q("test", "apply", "e.st", st("Type the word for how often it is right.", ["accuracy"], o("acc...", "accuracy.")), st("Type the percentage: 9 right of 10.", ["90", "90%"], o("9×10.", "90."))),
    Q("present", "apply", "f.st", st("Type the word for a short idea talk.", ["pitch"], o("pi...", "pitch.")), st("Type the word for something it does badly.", ["limitation"], o("lim...", "limitation."))),
    Q("data", "apply", "g.fill", fill("Finish the plan.", "Use {b1} examples to reduce {b2}.", [["varied", "identical", "zero"], ["bias", "battery", "buttons"]], o("Fair.", "varied bias.")), fill("Finish the privacy rule.", "Ask {b1} and keep names {b2}.", [["permission", "nobody", "later"], ["private", "public", "printed"]], o("Safe.", "permission private."))),
    Q("test", "apply", "h.fill", fill("Finish the score.", "20 right out of 25 is {b1}% so {b2} are wrong.", [["80", "20", "25"], ["5", "20", "25"]], o("×4.", "80, 5.")), fill("Finish the check.", "Test with {b1} examples and have a {b2} review.", [["new", "old", "copied"], ["person", "plant", "pixel"]], o("Check.", "new person."))),
    Q("data", "apply", "i.match", mat("Match term to meaning.", [["bias", "unfair lean"], ["privacy", "details safe"], ["accuracy", "how often right"]], o("Words.", "Right pairs.")), mat("Match risk to fix.", [["one kind of photo", "add variety"], ["names collected", "remove them"], ["wrong results", "human check"]], o("Fixes.", "Right pairs."))),
    Q("present", "apply", "j.match", mat("Match pitch part.", [["problem", "park litter"], ["idea", "sorting helper"], ["impact", "cleaner park"]], o("Parts.", "Right pairs.")), mat("Match stakeholder to need.", [["cleaner", "less heavy work"], ["child", "safe place to play"], ["council", "lower cost"]], o("Needs.", "Right pairs."))),
    Q("problem", "apply", "k.order", ord("Order the project.", ["choose problem", "collect data", "test it"], o("Problem first.", "Right order.")), ord("Order a pitch.", ["problem", "idea", "impact"], o("Problem first.", "Right order."))),
    Q("test", "apply", "l.order", ord("Order by accuracy, lowest first.", ["60%", "75%", "95%"], o("Small first.", "Right order.")), ord("Order checking.", ["AI suggests", "person checks", "decision made"], o("AI first.", "Right order."))),
    Q("data", "apply", "m.hot", hot("Tap what protects privacy.", [["🔒", "lock", 25, 50], ["📣", "shout it", 75, 50]], ["lock"], { ...o("Safe.", "lock."), labels: true }), hot("Tap the fairer data.", [["🌈", "many kinds", 25, 50], ["1️⃣", "one kind", 75, 50]], ["many kinds"], { ...o("Varied.", "many."), labels: true })),
    Q("present", "apply", "n.hot", hot("Tap who should check results.", [["🧑", "a person", 25, 50], ["🧱", "a wall", 75, 50]], ["a person"], { ...o("Human.", "person."), labels: true }), hot("Tap the pitch tool.", [["🎤", "talk", 25, 50], ["🧦", "sock", 75, 50]], ["talk"], { ...o("Talk.", "talk."), labels: true })),
    Q("test", "apply", "o.slider", sld("7 right of 10. Slide the percentage.", { min: 0, max: 100, step: 10 }, 70, 0, o("7×10.", "70.")), sld("19 right of 20. Slide percentage.", { min: 0, max: 100, step: 5 }, 95, 0, o("19×5.", "95."))),
    Q("data", "apply", "p.slider", sld("10 cans, 10 papers, 10 peels. Slide total.", { min: 0, max: 50, step: 5 }, 30, 0, o("3×10.", "30.")), sld("2 kinds, 25 each. Slide examples.", { min: 0, max: 100, step: 10 }, 50, 0, o("2×25.", "50."))),
  ],
})];
