// Class 2 Data & AI topic 11: debugging (CSTA 1B).
import { topic, P, Q, o, X, E, HANDS, GAME, CSTA, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const bugs = {
  id: "bugs", kind: "learn", title: "What is a bug?",
  words: { bug: "A mistake that stops a program working.", debug: "Find and fix a mistake." },
  stops: [
    ["Something is wrong", "A **bug** is a mistake.", "The robot goes the wrong way.",
      [X("Oops", "classroom", ["Plan", "Go to the star.", [["🤖", 20, 60], ["⭐", 80, 60]]], ["Oops", "It bumps the wall.", [["🧱", 55, 60]]])],
      mc("What is a bug in a program?", "a mistake", [["a green insect", "Not here."], ["a new screen", "No."]], o("Mistake.", "Bug."))],
    ["Fix it", "To **debug** means find and fix.", "Detectives look for clues.",
      [E("A magnifying glass.", "🔍", "Look.")],
      tf("Debug means find and fix mistakes.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Bugs are mistakes", "Debug to fix", "Look for clues"],
  mini: [
    mc("Finding and fixing mistakes is to...", "debug", [["delete", "Erase."], ["design", "Plan."]], o("Fix.", "Debug.")),
    mc("A program that goes wrong has a...", "bug", [["bag", "No."], ["bell", "No."]], o("Mistake.", "Bug.")),
    tf("Everyone makes mistakes when coding.", true, o("Yes.", "Yes.")),
  ],
};

const steps = {
  id: "steps", kind: "try", title: "Test step by step",
  words: { test: "Try it to see what happens.", step: "One instruction." },
  stops: [
    ["Run it", "**Test** your steps.", "Watch what happens.",
      [X("Test run", "home", ["Step", "Forward two.", [["🤖", 25, 55], ["➡️", 45, 55]]], ["Step", "Turn left.", [["↪️", 70, 55]]])],
      mc("Why do we test a program?", "to see if it works", [["to make it louder", "No."], ["to hide it", "No."]], o("Check.", "Works."))],
    ["One at a time", "Check one **step** at a time.", "Find where it goes wrong.",
      [HANDS("Play robot with a grown-up.", "Debug the walk", ["Arrow cards", "A small space"], ["One person is the robot.", "Lay arrow cards.", "Follow exactly.", "Fix the wrong card."]), E("A footprint.", "👣", "One step.")],
      tf("Checking one step at a time helps find bugs.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Test it", "Go step by step", "Find the wrong one"],
  mini: [
    mc("Trying something to see if it works is to...", "test", [["taste", "No."], ["tear", "No."]], o("Try.", "Test.")),
    mc("One instruction is a...", "step", [["stop", "No."], ["stamp", "No."]], o("One.", "Step.")),
    tf("It is best to change everything at once.", false, o("One at a time.", "No.")),
  ],
};

const kinds = {
  id: "kinds", kind: "play", title: "Kinds of bug",
  words: { order: "Which comes first, second and next.", missing: "Not there." },
  stops: [
    ["Wrong order", "Socks after shoes is the wrong **order**.", "Computers need the right order.",
      [X("Silly", "home", ["Shoes", "Shoes first?", [["👟", 35, 55]]], ["Socks", "Socks should be first.", [["🧦", 65, 55]]]),
       GAME("Match the bug pictures.", "memory_match", "Bug pairs", "Find the matching pairs.", ["🤖", "🔍", "🧦", "👟", "⭐", "🧱"])],
      mc("Which order is right?", "socks, then shoes", [["shoes, then socks", "Backwards."], ["hat, then feet", "Odd."]], o("First.", "Socks."))],
    ["Missing or extra", "A **missing** step also breaks things.", "So does an extra one.",
      [E("A puzzle piece.", "🧩", "Missing?")],
      tf("A missing step can be a bug.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Order matters", "Missing steps", "Extra steps"],
  mini: [
    mc("Which comes first, second, third is the...", "order", [["odour", "Smell."], ["oven", "No."]], o("First.", "Order.")),
    mc("A step that is not there is...", "missing", [["messy", "No."], ["magic", "No."]], o("Gone.", "Missing.")),
    tf("Extra steps can cause problems.", true, o("Yes.", "Yes.")),
  ],
};

const keep = {
  id: "keep", kind: "use", title: "Never give up",
  words: { patient: "Calm and willing to keep trying.", improve: "Make better." },
  stops: [
    ["Stay calm", "Good coders are **patient**.", "A bug is a chance to learn.",
      [X("Try again", "farm", ["Try", "First try fails.", [["😕", 30, 55]]], ["Think", "Think and change.", [["💭", 55, 45]]], ["Win", "It works!", [["🎉", 80, 55]]])],
      mc("If your program fails, you should...", "look and try again", [["throw it away", "No."], ["shout", "No."]], o("Calm.", "Retry."))],
    ["Make it better", "Then **improve** it.", "Ask a friend to check too.",
      [P(1, "Coding together helps us find mistakes.", "Two people looking at a laptop."), P(2, "A toy robot follows our instructions.", "A toy robot."), E("Two friends.", "🤝", "Team.")],
      tf("A friend can spot a mistake you missed.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Stay patient", "Try again", "Ask for help"],
  mini: [
    mc("Calm and keeps trying is...", "patient", [["pointy", "No."], ["quick only", "No."]], o("Calm.", "Patient.")),
    mc("To make better is to...", "improve", [["ignore", "No."], ["empty", "No."]], o("Better.", "Improve.")),
    tf("Mistakes help us learn.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "data-ai-class-2-debugging-detective", subject: "data-ai", cls: 2, topic: 11, title: "Debugging Detective", unit: "Algorithms and programs",
  summary: "Find, test and fix mistakes in simple instructions like a detective.",
  objectives: ["Know what a bug is", "Test step by step", "Spot order and missing bugs", "Keep trying"],
  can: ["I can find a bug", "I can test steps", "I can fix order", "I can stay patient"],
  real: "Games and apps are fixed by people who debug.",
  std: [CSTA("1B-AP-15", "Test and debug a program or algorithm to ensure it runs as intended"), CSTA("1A-AP-14", "Debug errors in an algorithm or program that includes sequences and simple loops")],
  warm: [mc("A list of steps is an...", "algorithm", [["animal", "No."], ["alphabet", "No."]], o("Steps.", "Algorithm.")), mc("Which comes first when washing hands?", "wet your hands", [["dry them", "Last."], ["put towel away", "Last."]], o("Start.", "Wet.")), tf("Computers follow steps exactly.", true, o("Yes.", "Yes."))],
  parts: [bugs, steps, kinds, keep],
  oak: { programme: "computing-primary-year-3", units: ["debugging"], lessons: ["finding-and-fixing-bugs"], words: ["debug", "test", "algorithm"],
    mis: [["Children may think bugs mean the computer is broken", ["q1", "q6"]], ["Children may change many steps at once", ["q9", "q16"]], ["Children may give up after one failure", ["q15", "q19"]]] },
  clip: { title: "Bo the robot gets lost", caption: "Help Bo find the star.", backdrop: "classroom", scenes: [
    ["Start.", "Bo wants the star.", [["🤖", 20, 60, "Bo"], ["⭐", 80, 55]]],
    ["Go.", "Bo moves forward.", [["➡️", 50, 60]]],
    ["Bump.", "Oh no, a wall!", [["🧱", 55, 55]]],
    ["Look.", "Sana checks each step.", [["👧", 40, 55, "Sana"], ["🔍", 60, 45]]],
    ["Bug.", "Turn left should be right.", [["↪️", 55, 45]]],
    ["Fix.", "She swaps one card.", [["🔧", 55, 55]]],
    ["Win.", "Bo reaches the star!", [["🤖", 50, 55], ["⭐", 70, 45]]],
  ] },
  quiz: [
    Q("bugs", "recall", "b.fact", mc("A mistake in a program is a...", "bug", [["button", "No."], ["box", "No."]], o("Mistake.", "Bug.")), mc("To find and fix a mistake is to...", "debug", [["draw", "No."], ["dance", "No."]], o("Fix.", "Debug."))),
    Q("steps", "recall", "s.fact", mc("Trying a program to see what happens is a...", "test", [["tent", "No."], ["tale", "No."]], o("Try.", "Test.")), mc("One instruction in a list is a...", "step", [["sport", "No."], ["spoon", "No."]], o("One.", "Step."))),
    Q("kinds", "recall", "k.fact", mc("Which is first, then next, is the...", "order", [["colour", "No."], ["sound", "No."]], o("First.", "Order.")), mc("A step left out is...", "missing", [["extra", "Added."], ["correct", "No."]], o("Gone.", "Missing."))),
    Q("keep", "recall", "p.fact", mc("Someone who keeps calmly trying is...", "patient", [["angry", "No."], ["lazy", "No."]], o("Calm.", "Patient.")), mc("Making a program better is to...", "improve it", [["break it", "No."], ["hide it", "No."]], o("Better.", "Improve."))),
    Q("bugs", "recall", "b.fact2", mc("Which tool word describes a detective hunting bugs?", "look for clues", [["close your eyes", "No."], ["skip the code", "No."]], o("Clues.", "Look.")), mc("The robot turned the wrong way. That is a...", "bug", [["prize", "No."], ["sticker", "No."]], o("Mistake.", "Bug."))),
    Q("bugs", "reason", "r.why", mc("Why do bugs happen?", "a step was wrong or unclear", [["computers are tired", "No."], ["screens are dirty", "No."]], o("Steps.", "Wrong step.")), mc("Why can't the computer guess what you meant?", "it follows steps exactly", [["it has ears", "No."], ["it is asleep", "No."]], o("Exact.", "Exact."))),
    Q("steps", "reason", "r.test", mc("Why test after changing one step?", "to see if that change helped", [["to waste time", "No."], ["to make noise", "No."]], o("See.", "Helped.")), mc("Which helps find where it breaks?", "run one step, then look", [["run it very fast", "Hard to see."], ["do nothing", "No."]], o("Slow.", "One step."))),
    Q("steps", "reason", "r.one", mc("Why change one thing at a time?", "so you know what fixed it", [["so it takes longer", "No."], ["to use more cards", "No."]], o("Know.", "Know.")), mc("You changed three cards and it works. Problem?", "you do not know which fixed it", [["it is too good", "No."], ["cards get tired", "No."]], o("Unsure.", "Which?"))),
    Q("kinds", "reason", "r.order", mc("Making toast: eat, then toast, then butter. What is wrong?", "the order", [["the bread is blue", "No."], ["nothing", "No."]], o("Order.", "Order.")), mc("Which order makes sense to brush teeth?", "paste, brush, rinse", [["rinse, paste, brush", "Mixed up."], ["brush, rinse, paste", "No."]], o("Paste first.", "Order."))),
    Q("kinds", "reason", "r.miss", mc("The robot never picks up the ball. Likely bug?", "a missing pick-up step", [["too many stars", "No."], ["a new floor", "No."]], o("Gone.", "Missing.")), mc("The robot picks up twice. Likely bug?", "an extra step", [["a missing wall", "No."], ["a new room", "No."]], o("More.", "Extra."))),
    Q("keep", "reason", "r.keep", mc("Why is failing sometimes useful?", "it shows what to fix", [["it is fun to fail forever", "No."], ["it ends the work", "No."]], o("Shows.", "Fix.")), mc("Why ask a friend to check?", "they may spot what you missed", [["to do all your work", "No."], ["to hide bugs", "No."]], o("Fresh eyes.", "Spot."))),
    Q("bugs", "reason", "b.pick", ms("Which are bugs? Pick two.", ["turning the wrong way", "a missing step"], ["a correct step", "a working game"], o("Mistakes.", "Two.")), ms("What helps debug? Pick two.", ["testing", "looking closely"], ["shouting", "closing eyes"], o("Fix.", "Two."))),
    Q("kinds", "reason", "k.pick", ms("Which are order bugs? Pick two.", ["shoes before socks", "eat before cooking"], ["socks before shoes", "wash then dry"], o("Order.", "Two.")), ms("Which can be a bug? Pick two.", ["a missing card", "an extra card"], ["a tidy desk", "a quiet room"], o("Cards.", "Two."))),
    Q("keep", "reason", "p.pick", ms("How should a good coder behave? Pick two.", ["patient", "keep trying"], ["give up at once", "blame others"], o("Calm.", "Two.")), ms("Who can help you debug? Pick two.", ["a friend", "a teacher"], ["a pillow", "a shoe"], o("Help.", "Two."))),
    Q("bugs", "apply", "a.tf", tf("A bug can make a game act strangely.", true, o("Yes.", "Yes.")), tf("A bug is always a living insect.", false, o("Mistake.", "No."))),
    Q("steps", "apply", "c.tf", tf("Testing shows whether steps work.", true, o("Yes.", "Yes.")), tf("You never need to test.", false, o("Always test.", "No."))),
    Q("kinds", "apply", "d.tf", tf("The order of steps can matter.", true, o("Yes.", "Yes.")), tf("Missing steps never cause trouble.", false, o("They do.", "No."))),
    Q("bugs", "apply", "e.st", st("Type the word for a mistake in a program.", ["bug"], o("b...", "bug.")), st("Type the word for find and fix.", ["debug", "debugging"], o("de...", "debug."))),
    Q("steps", "apply", "f.st", st("Type the word for trying it out.", ["test", "testing"], o("t...", "test.")), st("Type the word for one instruction.", ["step"], o("s...", "step."))),
    Q("keep", "apply", "g.st", st("Type the word for calm and keeps trying.", ["patient"], o("pat...", "patient.")), st("Type the word for make better.", ["improve"], o("imp...", "improve."))),
    Q("steps", "apply", "h.fill", fill("Finish the rule.", "{b1} one step, then {b2}.", [["Test", "Toss", "Tie"], ["look", "sleep", "sing"]], o("Check.", "Test look.")), fill("Finish this.", "Change {b1} thing at a {b2}.", [["one", "ten", "no"], ["time", "tree", "toy"]], o("One.", "one time."))),
    Q("kinds", "apply", "i.fill", fill("Finish the bug name.", "The steps are in the wrong {b1}, or one is {b2}.", [["order", "oven", "owl"], ["missing", "merry", "misty"]], o("Kinds.", "order missing.")), fill("Finish the plan.", "First {b1}, then {b2} it.", [["find", "fry", "fold"], ["fix", "fill", "fan"]], o("Debug.", "find fix."))),
    Q("bugs", "apply", "j.match", mat("Match word to meaning.", [["bug", "mistake"], ["debug", "fix it"], ["test", "try it"]], o("Words.", "Right pairs.")), mat("Match bug to fix.", [["wrong turn", "change arrow"], ["missing step", "add a card"], ["extra step", "take one out"]], o("Fix.", "Right pairs."))),
    Q("keep", "apply", "k.match", mat("Match feeling to action.", [["stuck", "ask for help"], ["confused", "test one step"], ["proud", "share it"]], o("Act.", "Right pairs.")), mat("Match habit to reason.", [["test often", "find early"], ["one change", "know cause"], ["friend check", "fresh eyes"]], o("Why.", "Right pairs."))),
    Q("steps", "apply", "l.order", ord("Order debugging.", ["find the bug", "fix one step", "test again"], o("Find first.", "Right order.")), ord("Order writing a program.", ["plan", "write steps", "run it"], o("Plan first.", "Right order."))),
    Q("kinds", "apply", "m.order", ord("Order making cereal.", ["take a bowl", "pour cereal", "add milk"], o("Bowl first.", "Right order.")), ord("Order planting a seed.", ["dig a hole", "drop the seed", "water it"], o("Dig first.", "Right order."))),
    Q("bugs", "apply", "n.hot", hot("Tap the detective tool.", [["🔍", "magnifier", 25, 50], ["🎈", "balloon", 75, 50]], ["magnifier"], { ...o("Look.", "magnifier."), labels: true }), hot("Tap the bug-maker picture.", [["↪️", "wrong turn", 25, 50], ["✅", "right step", 75, 50]], ["wrong turn"], { ...o("Mistake.", "turn."), labels: true })),
    Q("kinds", "apply", "q.hot", hot("Tap what goes on first.", [["🧦", "socks", 25, 50], ["👟", "shoes", 75, 50]], ["socks"], { ...o("First.", "socks."), labels: true }), hot("Tap the missing piece picture.", [["🧩", "puzzle piece", 25, 50], ["🍌", "banana", 75, 50]], ["puzzle piece"], { ...o("Gap.", "piece."), labels: true })),
    Q("keep", "apply", "o.slider", sld("Tried 3 times, then 2 more. Slide tries.", { min: 0, max: 10, step: 1 }, 5, 0, o("3+2.", "5.")), sld("5 steps, 1 is wrong. Slide correct steps.", { min: 0, max: 6, step: 1 }, 4, 0, o("5−1.", "4."))),
    Q("steps", "apply", "p.slider", sld("Robot goes forward 2, then 3. Slide squares.", { min: 0, max: 8, step: 1 }, 5, 0, o("2+3.", "5.")), sld("It should move 6 but moves 4. Slide missing.", { min: 0, max: 6, step: 1 }, 2, 0, o("6−4.", "2."))),
  ],
})];
