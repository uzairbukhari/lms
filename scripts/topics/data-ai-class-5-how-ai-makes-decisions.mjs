// Class 5 Data & AI topic 10: how AI makes decisions (AI4K12).
import { topic, P, Q, o, X, E, HANDS, GAME, CSTA, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const tree = {
  id: "tree", kind: "learn", title: "Decision trees",
  words: { "decision tree": "A diagram of yes or no questions leading to an answer.", condition: "A question that is true or false." },
  stops: [
    ["Yes or no", "A **decision tree** asks questions.", "Each **condition** leads down a branch.",
      [X("Choosing a pet", "home", ["Fly?", "Can it fly?", [["❓", 50, 25]]], ["Yes", "Yes leads to bird.", [["🐦", 25, 65]]], ["No", "No leads to another question.", [["🐠", 75, 65]]])],
      mc("A decision tree mainly uses...", "questions with yes or no", [["colouring", "No."], ["singing", "No."]], o("Questions.", "Yes/no."))],
    ["Following the path", "Start at the top and answer each question.", "The last box is the decision.",
      [P(1, "Branches split like paths.", "A branching tree.")],
      tf("A tree can lead to one final answer.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Questions branch", "Follow the answers", "Leaf is the decision"],
  mini: [
    mc("A question that is true or false is a...", "condition", [["colour", "No."], ["countdown", "No."]], o("Test.", "Condition.")),
    mc("Where do you start in a decision tree?", "at the top", [["at the end", "No."], ["anywhere", "No."]], o("Top.", "Top.")),
    tf("Each answer picks a branch.", true, o("Yes.", "Yes.")),
  ],
};

const rules = {
  id: "rules", kind: "try", title: "Rules and learning",
  words: { rule: "An instruction a system follows.", "training data": "Examples used to teach a system.", pattern: "Something that repeats or shows a link." },
  stops: [
    ["Two ways", "Some programs follow written **rule**s.", "Others learn **pattern**s from **training data**.",
      [X("Spam filter", "classroom", ["Rule", "If it says 'free prize', flag it.", [["📜", 30, 55]]], ["Learn", "Or learn from many examples.", [["📚", 70, 55]]]),
       HANDS("Play with a family member.", "Guess the rule", ["Cards with pictures", "Two boxes"], ["One person thinks of a rule.", "Sort cards one by one.", "Guess the rule.", "Test with new cards."])],
      mc("Learning from examples means...", "finding patterns in data", [["guessing at random", "No."], ["deleting files", "No."]], o("Patterns.", "Patterns."))],
    ["Confidence", "A system may say '90% sure'.", "That is not the same as certain.",
      [E("A dial.", "🎚️", "How sure.")],
      tf("An AI can be fairly sure and still wrong.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Rules or learning", "Data shapes it", "Sure is not certain"],
  mini: [
    mc("Examples used to teach are...", "training data", [["rain data", "No."], ["test tubes", "No."]], o("Teach.", "Training.")),
    mc("90% sure means...", "likely but not certain", [["always right", "No."], ["always wrong", "No."]], o("Likely.", "Not certain.")),
    tf("All programs learn from examples.", false, o("Some follow rules.", "No.")),
  ],
};

const bias = {
  id: "bias", kind: "play", title: "Unfair decisions",
  words: { bias: "Unfair leaning towards some results.", sample: "The group of examples collected." },
  stops: [
    ["Uneven data", "A poor **sample** can cause **bias**.", "If only tall people teach it, short people may be missed.",
      [X("Uneven voices", "town", ["Few", "Only some voices used.", [["🗣️", 30, 55]]], ["Miss", "Others are not understood.", [["❌", 70, 55]]]),
       GAME("Match the fairness ideas.", "memory_match", "Fair pairs", "Find the matching pairs.", ["⚖️", "📊", "👥", "🔍", "🤖", "✅"])],
      mc("What can cause bias?", "data that misses some groups", [["a bright screen", "No."], ["a long cable", "No."]], o("Data.", "Missing."))],
    ["Fix it", "Collect fairer data.", "Test the system on many groups.",
      [E("Many faces.", "👥", "Include all.")],
      tf("Testing on many groups can reveal bias.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Data can be unfair", "Include everyone", "Test widely"],
  mini: [
    mc("Unfair leaning is...", "bias", [["balance", "Fair."], ["beat", "No."]], o("Tilt.", "Bias.")),
    mc("How do you reduce bias?", "use more varied data", [["use less data", "Worse."], ["never test", "No."]], o("Variety.", "Varied.")),
    tf("Bias can come from people or data.", true, o("Yes.", "Yes.")),
  ],
};

const human = {
  id: "human", kind: "use", title: "People stay in charge",
  words: { "human check": "A person reviewing a computer's decision.", explain: "Say clearly why something happened." },
  stops: [
    ["Ask why", "Good systems can **explain** choices.", "Then people can question them.",
      [X("Library helper", "classroom", ["Suggest", "It suggests a book.", [["📚", 30, 55]]], ["Why", "Because you liked animal stories.", [["❓", 70, 55]]])],
      mc("Why should a system explain itself?", "so people can check it", [["so it can boast", "No."], ["so it runs slower", "No."]], o("Check.", "Check."))],
    ["Important choices", "For health or school, a **human check** matters.", "A person decides.",
      [P(2, "A doctor still makes the final choice.", "A doctor with a tablet."), E("A raised hand.", "✋", "People decide.")],
      tf("People should review important AI decisions.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Ask why", "Humans decide", "Stay responsible"],
  mini: [
    mc("A person reviewing a choice is a...", "human check", [["robot rest", "No."], ["data dump", "No."]], o("Person.", "Human check.")),
    mc("Who is responsible for a big decision?", "people", [["the computer alone", "No."], ["nobody", "No."]], o("Us.", "People.")),
    tf("A computer's answer should never be questioned.", false, o("Question it.", "No.")),
  ],
};

export const topics = [topic({
  slug: "data-ai-class-5-how-ai-makes-decisions", subject: "data-ai", cls: 5, topic: 10, title: "How AI Makes Decisions", unit: "Artificial Intelligence",
  summary: "Use decision trees, compare rules with learning, spot bias and keep people in charge.",
  objectives: ["Follow a decision tree", "Compare rules and learning", "Explain bias", "Say why people must check"],
  can: ["I can use a decision tree", "I can explain training data", "I can spot bias", "I can say who decides"],
  real: "Apps suggest videos, filter spam and help doctors, so checking matters.",
  std: [CSTA("2-AP-10", "Use flowcharts and pseudocode to address complex problems"), CSTA("2-IC-21", "Discuss issues of bias and accessibility in the design of existing technologies")],
  warm: [mc("Turning data into secret code is...", "encryption", [["decoration", "No."], ["erasing", "No."]], o("Last topic.", "Encryption.")), mc("Which is a yes/no question?", "Is it raining?", [["What is your name?", "Open."], ["Where are you?", "Open."]], o("Yes/no.", "Raining.")), tf("Computers follow instructions.", true, o("Yes.", "Yes."))],
  parts: [tree, rules, bias, human],
  oak: { programme: "computing-primary-year-5", units: ["flat-file-databases"], lessons: ["how-computers-make-decisions"], words: ["condition", "bias", "data"],
    mis: [["Children may think AI is always right", ["q7", "q13"]], ["Children may think computers have no bias", ["q9", "q16"]], ["Children may think decision trees are only for plants", ["q1", "q6"]]] },
  clip: { title: "Sara's fruit sorter", caption: "Sara builds a sorting tree.", backdrop: "kitchen", scenes: [
    ["Idea.", "Sara wants a fruit sorter.", [["👧", 30, 55, "Sara"], ["🍎", 65, 55]]],
    ["Ask.", "Is it round?", [["❓", 50, 40]]],
    ["Ask.", "Is it yellow?", [["❓", 60, 45]]],
    ["Banana.", "A banana fits the long path.", [["🍌", 55, 55]]],
    ["Oops.", "A yellow ball fools it.", [["⚽", 55, 55]]],
    ["Fix.", "She adds another question.", [["🔧", 55, 45]]],
    ["Check.", "Sara checks its answers.", [["✅", 45, 40], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("tree", "recall", "t.fact", mc("A branching diagram of yes/no questions is a...", "decision tree", [["family album", "No."], ["bar chart", "Data."]], o("Branches.", "Tree.")), mc("A true or false question in a program is a...", "condition", [["comment", "Note."], ["colour", "No."]], o("Test.", "Condition."))),
    Q("rules", "recall", "r.fact", mc("Examples that teach a system are...", "training data", [["training shoes", "No."], ["blank files", "No."]], o("Teach.", "Data.")), mc("A repeating link in data is a...", "pattern", [["puzzle box", "No."], ["pause", "No."]], o("Repeat.", "Pattern."))),
    Q("bias", "recall", "b.fact", mc("An unfair tilt in results is...", "bias", [["brightness", "No."], ["bytes", "No."]], o("Unfair.", "Bias.")), mc("A collected group of examples is a...", "sample", [["sandwich", "No."], ["sentence", "No."]], o("Collected.", "Sample."))),
    Q("human", "recall", "h.fact", mc("To say why something happened is to...", "explain", [["export", "No."], ["erase", "No."]], o("Why.", "Explain.")), mc("A person reviewing a result does a...", "human check", [["hard reset", "No."], ["heat test", "No."]], o("Person.", "Check."))),
    Q("tree", "recall", "t.fact2", mc("The last box in a tree shows the...", "decision", [["question only", "No."], ["start", "Top."]], o("Leaf.", "Decision.")), mc("Which comes first in a decision tree?", "the top question", [["the final answer", "Last."], ["the second branch", "Later."]], o("Root.", "Top."))),
    Q("tree", "reason", "r.path", mc("Tree: Can it fly? Yes: bird. No: fish. A sparrow is...", "bird", [["fish", "It can fly."], ["neither", "No."]], o("Fly.", "Bird.")), mc("Why might a penguin confuse this tree?", "it is a bird that cannot fly", [["penguins are fish", "No."], ["trees cannot read", "No."]], o("Bird, no fly.", "Penguin."))),
    Q("tree", "reason", "r.more", mc("How could you improve that tree?", "add more questions", [["remove all questions", "No."], ["make it shorter only", "No."]], o("More.", "More questions.")), mc("Why are clear questions important?", "vague ones give wrong paths", [["they are longer", "No."], ["they colour the boxes", "No."]], o("Clear.", "Wrong paths."))),
    Q("rules", "reason", "r.diff", mc("How is learning different from written rules?", "it finds patterns in examples", [["it needs no data", "No."], ["it cannot make mistakes", "No."]], o("Patterns.", "Examples.")), mc("A filter learned only from English emails. A Urdu email may be...", "judged badly", [["always perfect", "No."], ["ignored always", "No."]], o("Unseen.", "Badly."))),
    Q("rules", "reason", "r.sure", mc("A sorter is '99% sure' it is a cat. It is...", "very likely but could be wrong", [["certainly right", "No."], ["certainly wrong", "No."]], o("Likely.", "Could be.")), mc("Why test on new data?", "to see if it really learned the pattern", [["to waste data", "No."], ["to change colours", "No."]], o("Generalise.", "Real."))),
    Q("bias", "reason", "r.bias", mc("A face unlock works for some people only. Likely cause?", "training data lacked variety", [["screen is small", "No."], ["battery is full", "No."]], o("Data.", "Variety.")), mc("How can a team reduce bias?", "test with many different people", [["test with one friend", "No."], ["skip testing", "No."]], o("Many.", "Many people."))),
    Q("human", "reason", "r.why", mc("Why keep humans in charge of health choices?", "mistakes can hurt people", [["computers cannot switch on", "No."], ["doctors like buttons", "No."]], o("Harm.", "Risk.")), mc("A video app recommends strange videos. You should...", "choose what you watch and tell a grown-up", [["watch all of them", "No."], ["trust it completely", "No."]], o("Choose.", "Choose."))),
    Q("human", "reason", "h.pick", ms("Which decisions need a human check? Pick two.", ["medical advice", "school marks"], ["choosing a font colour", "picking a ringtone"], o("Important.", "Two.")), ms("Which help people trust a system? Pick two.", ["explanations", "testing"], ["secrets only", "no feedback"], o("Open.", "Two."))),
    Q("bias", "reason", "b.pick", ms("Which make data fairer? Pick two.", ["include many groups", "check for gaps"], ["only one group", "hide results"], o("All.", "Two.")), ms("Which can cause bias? Pick two.", ["uneven sample", "unfair labels"], ["a new charger", "a quiet room"], o("Data.", "Two."))),
    Q("tree", "reason", "t.pick", ms("Which are good tree questions? Pick two.", ["Is it alive?", "Does it have wings?"], ["Tell me everything.", "Think hard."], o("Yes/no.", "Two.")), ms("Which may be in a tree for weather? Pick two.", ["Is it raining?", "Is it very hot?"], ["Sing a song?", "Paint it?"], o("Yes/no.", "Two."))),
    Q("tree", "apply", "a.tf", tf("Decision trees can sort animals.", true, o("Yes.", "Yes.")), tf("A tree question should usually be open-ended.", false, o("Yes/no.", "No."))),
    Q("rules", "apply", "c.tf", tf("Some programs follow rules written by people.", true, o("Yes.", "Yes.")), tf("AI always understands like a person does.", false, o("Finds patterns.", "No."))),
    Q("bias", "apply", "d.tf", tf("Unbalanced data can lead to unfair results.", true, o("Yes.", "Yes.")), tf("A computer can never be unfair.", false, o("It can.", "No."))),
    Q("tree", "apply", "e.st", st("Type the word for a true/false test in a program.", ["condition"], o("con...", "condition.")), st("Type the word for a branching diagram: decision...", ["tree"], o("t...", "tree."))),
    Q("bias", "apply", "f.st", st("Type the word for unfair leaning.", ["bias"], o("b...", "bias.")), st("Type the word for a repeating link in data.", ["pattern"], o("pat...", "pattern."))),
    Q("human", "apply", "g.st", st("Type the word for say why.", ["explain"], o("exp...", "explain.")), st("Type who should decide important things: h...", ["humans", "people", "human"], o("hum...", "humans."))),
    Q("rules", "apply", "h.fill", fill("Finish the learning idea.", "A system learns {b1} from {b2} data.", [["patterns", "songs", "socks"], ["training", "sleeping", "raining"]], o("Learn.", "patterns, training.")), fill("Finish the certainty idea.", "90% sure is {b1}, not {b2}.", [["likely", "impossible", "never"], ["certain", "green", "small"]], o("Chance.", "likely, certain."))),
    Q("human", "apply", "i.fill", fill("Finish the safety rule.", "A {b1} should check a big {b2}.", [["person", "printer", "puddle"], ["decision", "drawing", "door"]], o("Human.", "person, decision.")), fill("Finish the fairness rule.", "Test with {b1} groups to find {b2}.", [["many", "one", "no"], ["bias", "batteries", "bananas"]], o("Fair.", "many, bias."))),
    Q("tree", "apply", "j.match", mat("Tree: match animal to leaf.", [["sparrow", "bird"], ["salmon", "fish"], ["frog", "amphibian"]], o("Path.", "Right pairs.")), mat("Match part to role.", [["top question", "start"], ["branch", "answer path"], ["leaf", "decision"]], o("Parts.", "Right pairs."))),
    Q("rules", "apply", "k.match", mat("Match term to meaning.", [["rule", "written instruction"], ["data", "examples"], ["pattern", "repeating link"]], o("Words.", "Right pairs.")), mat("Match problem to fix.", [["missing group", "add data"], ["no testing", "test widely"], ["no reason given", "ask to explain"]], o("Fix.", "Right pairs."))),
    Q("tree", "apply", "l.order", ord("Order using a tree.", ["read top question", "follow answer", "reach decision"], o("Top first.", "Right order.")), ord("Order building a learner.", ["collect data", "train", "test"], o("Data first.", "Right order."))),
    Q("bias", "apply", "m.order", ord("Order fixing bias.", ["notice unfairness", "add varied data", "test again"], o("Notice first.", "Right order.")), ord("Order by certainty, lowest first.", ["10% sure", "60% sure", "99% sure"], o("Small first.", "Right order."))),
    Q("human", "apply", "n.hot", hot("Tap who makes the final health choice.", [["🧑‍⚕️", "doctor", 25, 50], ["🤖", "computer", 75, 50]], ["doctor"], { ...o("Human.", "doctor."), labels: true }), hot("Tap the fairer data.", [["👥", "many people", 25, 50], ["👤", "one person", 75, 50]], ["many people"], { ...o("Variety.", "many."), labels: true })),
    Q("tree", "apply", "q.hot", hot("Tap the start of a decision tree.", [["❓", "first question", 25, 50], ["🏁", "final answer", 75, 50]], ["first question"], { ...o("Top.", "question."), labels: true }), hot("Tap the leaf, the decision.", [["🍃", "answer box", 25, 50], ["❔", "question box", 75, 50]], ["answer box"], { ...o("End.", "answer."), labels: true })),
    Q("rules", "apply", "o.slider", sld("A sorter got 18 of 20 right. Slide mistakes.", { min: 0, max: 20, step: 1 }, 2, 0, o("20−18.", "2.")), sld("It got 45 of 50 right. Slide mistakes.", { min: 0, max: 20, step: 1 }, 5, 0, o("50−45.", "5."))),
    Q("bias", "apply", "p.slider", sld("Group A: 80 examples, group B: 20. Slide the difference.", { min: 0, max: 100, step: 10 }, 60, 0, o("80−20.", "60.")), sld("Add 30 to B's 20. Slide B.", { min: 0, max: 100, step: 10 }, 50, 0, o("20+30.", "50."))),
  ],
})];
