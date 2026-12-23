// Class 2 Science topic 12: fair tests (working scientifically).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const ask = {
  id: "ask", kind: "learn", title: "Ask a question",
  words: { scientist: "Someone who finds things out.", predict: "Say what you think will happen." },
  stops: [
    ["Wonder", "A **scientist** asks questions.", "Which ball bounces highest?",
      [X("Wonder", "classroom", ["Ball", "A tennis ball.", [["🎾", 30, 55]]], ["Ball", "A football.", [["⚽", 70, 55]]])],
      mc("What does a scientist do first?", "ask a question", [["guess the price", "No."], ["go to sleep", "No."]], o("Wonder.", "Ask."))],
    ["Guess first", "**Predict** before you test.", "'I think the tennis ball wins.'",
      [E("A thinking face.", "🤔", "My guess.")],
      tf("A prediction is a sensible guess.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Ask", "Predict", "Then test"],
  mini: [
    mc("Saying what you think will happen is to...", "predict", [["paint", "No."], ["print", "No."]], o("Guess.", "Predict.")),
    mc("A person who finds things out is a...", "scientist", [["singer", "No."], ["sailor", "No."]], o("Finds out.", "Scientist.")),
    tf("Guesses can be wrong.", true, o("Yes.", "Yes.")),
  ],
};

const fair = {
  id: "fair", kind: "try", title: "Make it fair",
  words: { "fair test": "Change one thing, keep the rest the same.", change: "Make something different." },
  stops: [
    ["One change", "In a **fair test**, change only one thing.", "Keep everything else the same.",
      [X("Drop", "home", ["Same", "Same height.", [["📏", 25, 50]]], ["Change", "Different balls.", [["🎾", 55, 50], ["⚽", 75, 50]]])],
      mc("In a fair test you change...", "only one thing", [["everything", "Not fair."], ["nothing", "Then nothing to test."]], o("One.", "One."))],
    ["Same height", "Drop balls from the same height.", "Same floor too.",
      [HANDS("Test with a grown-up.", "Bounce test", ["Two balls", "A tape measure"], ["Hold both at one metre.", "Drop one at a time.", "Watch the bounce.", "Write the height."]), E("A ball.", "🏀", "Drop.")],
      tf("Dropping from different heights is unfair.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Change one thing", "Keep others same", "Then compare"],
  mini: [
    mc("Changing just one thing makes a...", "fair test", [["funny test", "No."], ["fast test", "No."]], o("Fair.", "Fair test.")),
    mc("Which should stay the same?", "the drop height", [["the balls", "That changes."], ["your hat", "No matter."]], o("Same.", "Height.")),
    tf("A fair test lets us compare.", true, o("Yes.", "Yes.")),
  ],
};

const record = {
  id: "record", kind: "play", title: "Record results",
  words: { measure: "Find how big, long or heavy.", table: "Rows and columns for results." },
  stops: [
    ["Measure", "**Measure** the bounce in centimetres.", "Do it three times.",
      [X("Ruler", "classroom", ["Low", "A low bounce.", [["🎾", 30, 70]]], ["High", "A high bounce.", [["⚽", 70, 30]]]),
       GAME("Match science words.", "memory_match", "Science pairs", "Find the matching pairs.", ["🤔", "📏", "📝", "🎾", "⚽", "🔍"])],
      mc("Why test three times?", "to check the result", [["to get tired", "No."], ["to lose balls", "No."]], o("Check.", "Check."))],
    ["A table", "Put results in a **table**.", "It is easy to read.",
      [P(1, "Scientists write down what they see.", "A notebook and pencil.")],
      tf("A table helps us keep results neat.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Measure", "Repeat", "Use a table"],
  mini: [
    mc("Rows and columns of results make a...", "table", [["tablet", "Device."], ["tent", "No."]], o("Boxes.", "Table.")),
    mc("To find how high is to...", "measure", [["mix", "No."], ["march", "No."]], o("Size.", "Measure.")),
    tf("Writing results helps us remember.", true, o("Yes.", "Yes.")),
  ],
};

const tell = {
  id: "tell", kind: "use", title: "What did we learn?",
  words: { result: "What happened in the test.", conclusion: "What we decide from the results." },
  stops: [
    ["Read results", "Look at your **result**s.", "Which was highest?",
      [X("Chart", "classroom", ["Tall", "Tall bar: eighty.", [["📊", 35, 50, "80"]]], ["Short", "Short bar: forty.", [["📊", 65, 60, "40"]]])],
      mc("Bounces: A 80 cm, B 40 cm. Highest?", "A", [["B", "Smaller."], ["neither", "No."]], o("80 is more.", "A."))],
    ["Decide", "A **conclusion** says what you found.", "Was your prediction right?",
      [P(2, "A magnifying glass helps us look closely.", "A magnifying glass."), P(3, "Plants can be tested too.", "Young plants in pots."), E("A tick.", "✅", "Found out.")],
      tf("It is fine if your guess was wrong.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Read results", "Decide", "Check your guess"],
  mini: [
    mc("What happened in the test is the...", "result", [["recipe", "No."], ["riddle", "No."]], o("Happened.", "Result.")),
    mc("What you decide from results is a...", "conclusion", [["collection", "No."], ["costume", "No."]], o("Decide.", "Conclusion.")),
    tf("Results help us decide.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "science-class-2-be-a-scientist-fair-tests", subject: "science", cls: 2, topic: 12, title: "Be a Scientist: Fair Tests", unit: "Working scientifically",
  summary: "Ask a question, predict, run a fair test, record results and decide what you found.",
  objectives: ["Ask and predict", "Keep a test fair", "Measure and record", "Make a conclusion"],
  can: ["I can ask a question", "I can make a fair test", "I can record results", "I can explain what I found"],
  real: "Cooks, doctors and builders test ideas too.",
  std: [NC("3WS1", "Ask relevant questions and use scientific enquiries to answer them"), NC("3WS2", "Set up simple practical enquiries, comparative and fair tests")],
  warm: [mc("Which tool measures length?", "ruler", [["spoon", "No."], ["clock", "Time."]], o("Long.", "Ruler.")), mc("Which is a living thing?", "a seed", [["a stone", "No."], ["a cup", "No."]], o("Grows.", "Seed.")), tf("Scientists look carefully.", true, o("Yes.", "Yes."))],
  parts: [ask, fair, record, tell],
  oak: { programme: "science-primary-year-3", units: ["working-scientifically"], lessons: ["planning-a-fair-test"], words: ["predict", "fair test", "measure"],
    mis: [["Children may change many things at once", ["q6", "q9"]], ["Children may think a wrong guess means failure", ["q12", "q18"]], ["Children may test only once", ["q8", "q14"]]] },
  clip: { title: "Sana's paper planes", caption: "Sana tests which plane flies farthest.", backdrop: "farm", scenes: [
    ["Ask.", "Sana asks which plane flies farthest.", [["👧", 30, 55, "Sana"], ["✈️", 65, 35]]],
    ["Guess.", "She guesses the thin one.", [["💭", 55, 35]]],
    ["Fair.", "Same paper, same throw.", [["📄", 55, 55]]],
    ["Change.", "Only the fold changes.", [["✂️", 55, 55]]],
    ["Measure.", "She measures each flight.", [["📏", 55, 55]]],
    ["Table.", "She writes numbers down.", [["📝", 55, 55]]],
    ["Found.", "The wide plane wins!", [["🏆", 55, 45]]],
  ] },
  quiz: [
    Q("ask", "recall", "a.fact", mc("A sensible guess before testing is a...", "prediction", [["picture", "No."], ["present", "No."]], o("Guess.", "Prediction.")), mc("Who asks questions about the world?", "a scientist", [["a sleeper", "No."], ["a statue", "No."]], o("Finds out.", "Scientist."))),
    Q("fair", "recall", "f.fact", mc("A test where one thing changes is a...", "fair test", [["free test", "No."], ["first test", "No."]], o("Fair.", "Fair test.")), mc("In a fair test, other things stay...", "the same", [["different", "Unfair."], ["hidden", "No."]], o("Same.", "Same."))),
    Q("record", "recall", "r.fact", mc("Where can we write results neatly?", "a table", [["a tree", "No."], ["a towel", "No."]], o("Rows.", "Table.")), mc("Finding how long something is means to...", "measure", [["mix", "No."], ["melt", "No."]], o("Size.", "Measure."))),
    Q("tell", "recall", "t.fact", mc("What happens in a test is the...", "result", [["ruler", "Tool."], ["reason only", "No."]], o("Happened.", "Result.")), mc("What we decide at the end is a...", "conclusion", [["question", "Start."], ["prediction", "Start."]], o("Decide.", "Conclusion."))),
    Q("ask", "recall", "a.fact2", mc("Which is a science question?", "Does warm water melt ice faster?", [["Is blue the best colour?", "Opinion."], ["Who is my friend?", "Not tested."]], o("Test it.", "Melt.")), mc("After a question comes a...", "prediction", [["goodbye", "No."], ["bedtime", "No."]], o("Guess.", "Prediction."))),
    Q("fair", "reason", "r.one", mc("Why change only one thing?", "so we know what caused the difference", [["so it is boring", "No."], ["so it takes longer", "No."]], o("Cause.", "Cause.")), mc("Ben drops one ball high and one low. Problem?", "height changed too", [["balls are round", "Fine."], ["floor is flat", "Fine."]], o("Two changes.", "Height."))),
    Q("fair", "reason", "r.same", mc("Testing which paper soaks most water. Keep the same...", "amount of water", [["colour of your shirt", "No matter."], ["day of week", "No matter."]], o("Same.", "Water.")), mc("Which plant test is fair?", "same soil, only light changes", [["different soil and light", "Two changes."], ["different pots, soil, light", "Unfair."]], o("One.", "Light."))),
    Q("record", "reason", "r.repeat", mc("Why repeat a test?", "one try may be a fluke", [["to use more paper only", "No."], ["to change the question", "No."]], o("Fluke.", "Check.")), mc("Three bounces: 40, 41, 40. This shows...", "the result is steady", [["the ball broke", "No."], ["a different question", "No."]], o("Close.", "Steady."))),
    Q("record", "reason", "r.table", mc("Why use a table?", "to compare results easily", [["to eat on", "No."], ["to hide numbers", "No."]], o("Compare.", "Compare.")), mc("Which should be in a results table?", "what you tested and the number", [["a joke", "No."], ["your lunch", "No."]], o("Data.", "Both."))),
    Q("tell", "reason", "r.conc", mc("Guess: ball A wins. Result: B wins. So...", "the guess was wrong, and that is fine", [["change the result", "No."], ["hide it", "No."]], o("Honest.", "Fine.")), mc("Why be honest about results?", "so others can trust them", [["to win a race", "No."], ["to draw better", "No."]], o("Trust.", "Trust."))),
    Q("tell", "reason", "r.next", mc("What might you do after a surprising result?", "test again", [["throw it away", "No."], ["stop science", "No."]], o("Check.", "Again.")), mc("Why ask a new question at the end?", "to learn more", [["to end learning", "No."], ["to lose notes", "No."]], o("More.", "Learn."))),
    Q("ask", "reason", "a.pick", ms("Which can be tested? Pick two.", ["Which paper is strongest?", "Does sun melt ice?"], ["Is red pretty?", "Is Tuesday nice?"], o("Test.", "Two.")), ms("Which are predictions? Pick two.", ["I think ice will melt.", "I guess the big ball wins."], ["The ball is red.", "I drew a cat."], o("Guess.", "Two."))),
    Q("fair", "reason", "f.pick", ms("Which make a bounce test fair? Pick two.", ["same height", "same floor"], ["different height", "different floor"], o("Same.", "Two.")), ms("Which can you change in a ball test? Pick two.", ["type of ball", "size of ball"], ["height and floor together", "everything"], o("One at a time.", "Two."))),
    Q("record", "reason", "c.pick", ms("Which help record? Pick two.", ["a table", "a drawing"], ["forgetting", "shouting"], o("Keep.", "Two.")), ms("Which are units for length? Pick two.", ["cm", "m"], ["kg", "litre"], o("Length.", "Two."))),
    Q("ask", "apply", "a.tf", tf("A question starts a test.", true, o("Yes.", "Yes.")), tf("A prediction must always be right.", false, o("It may be wrong.", "No."))),
    Q("fair", "apply", "b.tf", tf("A fair test changes one thing.", true, o("Yes.", "Yes.")), tf("You should change three things at once.", false, o("One.", "No."))),
    Q("tell", "apply", "c.tf", tf("A conclusion uses the results.", true, o("Yes.", "Yes.")), tf("You should invent results.", false, o("Honest.", "No."))),
    Q("ask", "apply", "d.st", st("Type the word for a sensible guess.", ["prediction", "predict"], o("pred...", "prediction.")), st("Type who finds things out.", ["scientist"], o("sci...", "scientist."))),
    Q("record", "apply", "e.st", st("Type the word for finding size.", ["measure", "measuring"], o("m...", "measure.")), st("Type the word for rows and columns.", ["table"], o("t...", "table."))),
    Q("tell", "apply", "f.st", st("Type the word for what happened.", ["result", "results"], o("res...", "result.")), st("Type the word for what you decide.", ["conclusion"], o("con...", "conclusion."))),
    Q("fair", "apply", "g.fill", fill("Finish the rule.", "Change {b1} thing and keep the rest the {b2}.", [["one", "ten", "no"], ["same", "sharp", "soft"]], o("Fair.", "one same.")), fill("Finish this test.", "Drop balls from the {b1} {b2}.", [["same", "new", "hot"], ["height", "hat", "house"]], o("Fair.", "same height."))),
    Q("record", "apply", "h.fill", fill("Finish the steps.", "{b1} it, then {b2} it down.", [["Measure", "Melt", "Mix"], ["write", "wash", "wave"]], o("Record.", "Measure write.")), fill("Finish the check.", "Test {b1} times to {b2} the result.", [["three", "zero", "one"], ["check", "change", "chew"]], o("Repeat.", "three check."))),
    Q("ask", "apply", "i.match", mat("Match word to meaning.", [["question", "what you wonder"], ["prediction", "your guess"], ["result", "what happened"]], o("Steps.", "Right pairs.")), mat("Match tool to use.", [["ruler", "length"], ["clock", "time"], ["jug", "liquid"]], o("Tools.", "Right pairs."))),
    Q("fair", "apply", "j.match", mat("Match test to what changes.", [["bounce test", "the ball"], ["melt test", "the warmth"], ["plant test", "the light"]], o("Change.", "Right pairs.")), mat("Match test to what stays.", [["ramp test", "same car"], ["soak test", "same water"], ["sink test", "same tank"]], o("Same.", "Right pairs."))),
    Q("record", "apply", "k.order", ord("Order a test.", ["ask", "test", "decide"], o("Ask first.", "Right order.")), ord("Order by bounce height, lowest first.", ["20 cm", "45 cm", "90 cm"], o("Small first.", "Right order."))),
    Q("tell", "apply", "l.order", ord("Order what a scientist does.", ["predict", "measure", "conclude"], o("Guess first.", "Right order.")), ord("Order recording.", ["do test", "read ruler", "write number"], o("Test first.", "Right order."))),
    Q("record", "apply", "m.hot", hot("Tap what measures length.", [["📏", "ruler", 25, 50], ["🎈", "balloon", 75, 50]], ["ruler"], { ...o("Length.", "ruler."), labels: true }), hot("Tap what measures time.", [["⏱️", "stopwatch", 25, 50], ["🍎", "apple", 75, 50]], ["stopwatch"], { ...o("Time.", "stopwatch."), labels: true })),
    Q("fair", "apply", "n.hot", hot("Tap the fair pair.", [["🎾", "same height drop", 25, 50], ["🎢", "different height drop", 75, 50]], ["same height drop"], { ...o("Fair.", "same."), labels: true }), hot("Tap where to write.", [["📝", "notebook", 25, 50], ["🥄", "spoon", 75, 50]], ["notebook"], { ...o("Write.", "notebook."), labels: true })),
    Q("tell", "apply", "o.slider", sld("Bounces of 30, 40 and 50 cm. Slide the highest.", { min: 0, max: 60, step: 10 }, 50, 0, o("Biggest.", "50.")), sld("Ball A 70, ball B 45. Slide the gap.", { min: 0, max: 50, step: 5 }, 25, 0, o("70−45.", "25."))),
    Q("record", "apply", "p.slider", sld("Test 3 balls, 3 times each. Slide drops.", { min: 0, max: 12, step: 1 }, 9, 0, o("3×3.", "9.")), sld("Three results: 8, 8, 8. Slide the usual one.", { min: 0, max: 12, step: 1 }, 8, 0, o("Same.", "8."))),
  ],
})];
