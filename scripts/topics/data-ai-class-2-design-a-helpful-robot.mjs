// Class 2 Data & AI topic 12: design a helpful robot.
import { topic, P, Q, o, X, E, HANDS, GAME, NC, CSTA, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const need = {
  id: "need", kind: "learn", title: "Find a need",
  words: { design: "Plan how something will work.", user: "The person who will use it." },
  stops: [
    ["Who needs help?", "A good **design** starts with a person.", "Who is the **user**?",
      [X("Home", "home", ["Gran", "Gran cannot reach the shelf.", [["👵", 30, 55], ["📚", 70, 25]]], ["Help", "A robot could help.", [["🤖", 55, 55]]])],
      mc("Who is the user of a design?", "the person who will use it", [["the screw", "No."], ["the box", "No."]], o("Person.", "User."))],
    ["Ask first", "Ask what is hard for them.", "Then plan your robot.",
      [E("A question bubble.", "❓", "What is hard?")],
      tf("Asking the user helps you design well.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Find a user", "Ask them", "Then plan"],
  mini: [
    mc("Planning how something works is to...", "design", [["digest", "No."], ["dig", "No."]], o("Plan.", "Design.")),
    mc("The person who uses it is the...", "user", [["usher", "No."], ["uncle only", "No."]], o("Use.", "User.")),
    tf("A design should help someone.", true, o("Yes.", "Yes.")),
  ],
};

const parts = {
  id: "parts", kind: "try", title: "Robot parts",
  words: { sensor: "A part that notices things.", motor: "A part that makes things move." },
  stops: [
    ["Senses", "A **sensor** notices light or touch.", "A **motor** moves arms and wheels.",
      [X("Parts", "lab", ["Eye", "A sensor looks.", [["👁️", 30, 45]]], ["Wheel", "A motor turns the wheel.", [["🛞", 70, 65]]])],
      mc("Which part notices light?", "a sensor", [["a motor", "Moves."], ["a box", "Holds."]], o("Notice.", "Sensor."))],
    ["Build a model", "Make a model with boxes.", "Label each part.",
      [HANDS("Make with a grown-up.", "Cardboard robot", ["A small box", "Paper", "Crayons"], ["Draw your robot.", "Add a sensor.", "Add a motor.", "Say what it helps with."]), E("A toolbox.", "🧰", "Build.")],
      tf("A model helps us show an idea.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Sensors notice", "Motors move", "Models show ideas"],
  mini: [
    mc("The part that moves a robot is a...", "motor", [["mirror", "No."], ["map", "No."]], o("Move.", "Motor.")),
    mc("A part that notices touch is a...", "sensor", [["sticker", "No."], ["seed", "No."]], o("Notice.", "Sensor.")),
    tf("A sensor can notice things.", true, o("Yes.", "Yes.")),
  ],
};

const steps = {
  id: "steps", kind: "play", title: "Robot steps",
  words: { instruction: "A clear step to follow.", condition: "A rule that says 'if this'." },
  stops: [
    ["Clear steps", "Give one **instruction** at a time.", "Robots need exact words.",
      [X("Path", "home", ["Start", "Robot starts here.", [["🤖", 20, 65]]], ["Go", "Forward three steps.", [["➡️", 50, 65]]], ["End", "Pick up the cup.", [["🥤", 80, 65]]]),
       GAME("Match robot ideas.", "memory_match", "Robot pairs", "Find the matching pairs.", ["🤖", "👁️", "🛞", "📋", "🔋", "💡"])],
      mc("Which instruction is clear?", "move forward three steps", [["go over there-ish", "Vague."], ["do things", "Vague."]], o("Exact.", "Three steps."))],
    ["If then", "A **condition** helps it choose.", "If it rains, then close the window.",
      [E("A raindrop.", "🌧️", "If rain.")],
      tf("A robot can follow 'if then' rules.", true, o("Yes.", "Yes."))],
  ],
  sum: ["One step each", "Be exact", "If then"],
  mini: [
    mc("A clear step to follow is an...", "instruction", [["island", "No."], ["icicle", "No."]], o("Step.", "Instruction.")),
    mc("A rule that says 'if' is a...", "condition", [["collection", "No."], ["cupboard", "No."]], o("If.", "Condition.")),
    tf("Robots guess what we mean.", false, o("They need clear steps.", "No.")),
  ],
};

const safe = {
  id: "safe", kind: "use", title: "Safe and kind",
  words: { safety: "Keeping people from harm.", feedback: "What people say to help improve." },
  stops: [
    ["Safe", "A robot must think about **safety**.", "It should stop near people.",
      [X("Stop", "home", ["Near", "A child walks by.", [["🧒", 70, 60]]], ["Stop", "The robot waits.", [["🤖", 35, 60], ["✋", 50, 40]]])],
      mc("A safe robot near a child should...", "slow down or stop", [["speed up", "Unsafe."], ["hide", "No."]], o("Safe.", "Stop."))],
    ["Improve", "Ask for **feedback**.", "Then make it better.",
      [P(1, "Robots can be built to help people.", "A small toy robot."), P(2, "Engineers build and test their ideas.", "Hands building a robot."), E("A star.", "⭐", "Better.")],
      tf("Feedback helps improve a design.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Safety first", "Ask people", "Improve"],
  mini: [
    mc("Keeping people from harm is...", "safety", [["salad", "No."], ["sleep", "No."]], o("Safe.", "Safety.")),
    mc("Ideas from users to improve it are...", "feedback", [["fuel", "No."], ["flags", "No."]], o("Say.", "Feedback.")),
    tf("A robot should be kind and safe to use.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "data-ai-class-2-design-a-helpful-robot", subject: "data-ai", cls: 2, topic: 12, title: "Design a Helpful Robot", unit: "Design project",
  summary: "Find a user's need, plan robot parts and steps, think about safety and improve with feedback.",
  objectives: ["Find a need", "Plan parts", "Write instructions", "Improve safely"],
  can: ["I can find a user", "I can plan sensors and motors", "I can write clear steps", "I can use feedback"],
  real: "Robots help in hospitals, farms and homes.",
  std: [CSTA("1B-AP-11", "Decompose problems into smaller, manageable subproblems"), CSTA("1B-IC-19", "Brainstorm ways to improve accessibility and usability")],
  warm: [mc("Which is a clear instruction?", "turn left", [["go somewhere", "Vague."], ["be nice", "Not a step."]], o("Exact.", "Left.")), mc("A computer follows...", "instructions", [["wishes", "No."], ["dreams", "No."]], o("Steps.", "Instructions.")), tf("Robots are built by people.", true, o("Yes.", "Yes."))],
  parts: [need, parts, steps, safe],
  oak: { programme: "computing-primary-year-3", units: ["design-project"], lessons: ["designing-for-a-user"], words: ["design", "sensor", "instruction"],
    mis: [["Children may think robots think like people", ["q9", "q18"]], ["Children may give vague instructions", ["q8", "q16"]], ["Children may skip the user's needs", ["q6", "q12"]]] },
  clip: { title: "Bilal's robot helper", caption: "Bilal designs a robot for Dada.", backdrop: "home", scenes: [
    ["Dada.", "Dada's back hurts.", [["👴", 30, 55], ["👦", 65, 55, "Bilal"]]],
    ["Need.", "He cannot pick things up.", [["🧦", 55, 70]]],
    ["Plan.", "Bilal draws a robot.", [["📝", 55, 50]]],
    ["Parts.", "A sensor and a grabber arm.", [["👁️", 45, 40], ["🦾", 65, 55]]],
    ["Test.", "The model goes forward.", [["🤖", 55, 60]]],
    ["Better.", "Dada asks for a gentle grip.", [["👴", 40, 55], ["💬", 60, 35]]],
    ["Done.", "Bilal improves it!", [["⭐", 50, 40], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("need", "recall", "n.fact", mc("The person a design helps is the...", "user", [["motor", "Part."], ["wheel", "Part."]], o("Use.", "User.")), mc("Planning how it will work is...", "designing", [["destroying", "No."], ["sleeping", "No."]], o("Plan.", "Designing."))),
    Q("parts", "recall", "p.fact", mc("A part that notices things is a...", "sensor", [["battery", "Power."], ["label", "No."]], o("Notice.", "Sensor.")), mc("A part that turns wheels is a...", "motor", [["microphone", "Hears."], ["mirror", "No."]], o("Move.", "Motor."))),
    Q("steps", "recall", "s.fact", mc("A step a robot follows is an...", "instruction", [["illusion", "No."], ["insect", "No."]], o("Step.", "Instruction.")), mc("'If it is dark, turn on the light' is a...", "condition", [["colour", "No."], ["cable", "No."]], o("If.", "Condition."))),
    Q("safe", "recall", "a.fact", mc("Stopping harm is about...", "safety", [["speed", "No."], ["style only", "No."]], o("Safe.", "Safety.")), mc("What users tell us to make it better is...", "feedback", [["fiction", "No."], ["fruit", "No."]], o("Say.", "Feedback."))),
    Q("parts", "recall", "p.fact2", mc("What gives a robot power?", "a battery", [["a pillow", "No."], ["a crayon", "No."]], o("Power.", "Battery.")), mc("Which part could 'hear'?", "a microphone", [["a wheel", "Moves."], ["a lid", "No."]], o("Sound.", "Mic."))),
    Q("need", "reason", "r.user", mc("Why ask the user first?", "to solve their real problem", [["to skip planning", "No."], ["to make it bigger", "No."]], o("Real.", "Real.")), mc("Gran struggles to read small print. Best idea?", "a robot that reads aloud", [["a robot that runs fast", "Not the need."], ["a robot that paints walls", "No."]], o("Read.", "Aloud."))),
    Q("parts", "reason", "r.sense", mc("A robot must not bump walls. It needs a...", "distance sensor", [["louder speaker", "No."], ["bigger box", "No."]], o("Notice.", "Sensor.")), mc("Why add a motor?", "so parts can move", [["to see colours", "Sensor."], ["to store paper", "No."]], o("Move.", "Move."))),
    Q("steps", "reason", "r.clear", mc("Why be exact with robots?", "they cannot guess", [["they get bored", "No."], ["they read minds", "No."]], o("No guess.", "Exact.")), mc("The robot walked into the table. Best fix?", "add a clearer step or sensor", [["shout at it", "No."], ["paint it red", "No."]], o("Improve.", "Step."))),
    Q("steps", "reason", "r.think", mc("Do robots think like children?", "no, they follow rules people make", [["yes, exactly", "No."], ["yes, they feel hungry", "No."]], o("Rules.", "Rules.")), mc("Who decides what the robot does?", "the people who design it", [["the wall", "No."], ["nobody", "No."]], o("People.", "People."))),
    Q("safe", "reason", "r.safe", mc("Why should a robot stop near a baby?", "to keep the baby safe", [["to save paint", "No."], ["to look sleepy", "No."]], o("Safe.", "Safety.")), mc("Which design is kindest?", "soft grip and slow moves", [["sharp edges", "Unsafe."], ["very fast arm", "Unsafe."]], o("Gentle.", "Soft."))),
    Q("safe", "reason", "r.better", mc("Why test the model?", "to find what to improve", [["to stop all ideas", "No."], ["to hide it", "No."]], o("Find.", "Improve.")), mc("A user says it is too loud. You should...", "make it quieter", [["ignore them", "No."], ["make it louder", "No."]], o("Listen.", "Quieter."))),
    Q("need", "reason", "n.pick", ms("Which are good needs for a robot? Pick two.", ["reaching a high shelf", "reminding about medicine"], ["making rain", "stopping Monday"], o("Real.", "Two.")), ms("Which help you design well? Pick two.", ["ask the user", "draw a plan"], ["guess and hide", "skip testing"], o("Good.", "Two."))),
    Q("parts", "reason", "p.pick", ms("Which are sensors? Pick two.", ["light sensor", "touch sensor"], ["wheel", "battery"], o("Notice.", "Two.")), ms("Which make movement? Pick two.", ["motor turning wheels", "motor moving arm"], ["a paper label", "a sticker"], o("Move.", "Two."))),
    Q("steps", "reason", "s.pick", ms("Which are clear steps? Pick two.", ["go forward two steps", "turn right"], ["go over there somewhere", "do it nicely"], o("Exact.", "Two.")), ms("Which are 'if then' rules? Pick two.", ["If dark, turn light on.", "If full, stop pouring."], ["The sky is blue.", "I like robots."], o("If.", "Two."))),
    Q("need", "apply", "a.tf", tf("A robot idea should solve a problem.", true, o("Yes.", "Yes.")), tf("The user's opinion never matters.", false, o("It matters.", "No."))),
    Q("parts", "apply", "b.tf", tf("A motor helps a robot move.", true, o("Yes.", "Yes.")), tf("A battery notices light.", false, o("Power.", "No."))),
    Q("steps", "apply", "c.tf", tf("Steps should be in the right order.", true, o("Yes.", "Yes.")), tf("Vague words are best for robots.", false, o("Exact.", "No."))),
    Q("need", "apply", "d.st", st("Type the word for the person who uses it.", ["user"], o("us...", "user.")), st("Type the word for planning how it works.", ["design", "designing"], o("des...", "design."))),
    Q("parts", "apply", "e.st", st("Type the part that notices things.", ["sensor"], o("sen...", "sensor.")), st("Type the part that moves things.", ["motor"], o("mot...", "motor."))),
    Q("safe", "apply", "f.st", st("Type the word for keeping people from harm.", ["safety", "safe"], o("saf...", "safety.")), st("Type the word for comments that help improve.", ["feedback"], o("feed...", "feedback."))),
    Q("parts", "apply", "g.fill", fill("Finish the plan.", "A {b1} notices, a {b2} moves.", [["sensor", "sock", "spoon"], ["motor", "mango", "moon"]], o("Parts.", "sensor motor.")), fill("Finish the power fact.", "A {b1} gives {b2} to the robot.", [["battery", "balloon", "bell"], ["power", "pictures", "paint"]], o("Power.", "battery power."))),
    Q("steps", "apply", "h.fill", fill("Finish the rule.", "{b1} it is dark, {b2} turn on the light.", [["If", "Never", "Why"], ["then", "not", "no"]], o("If.", "If then.")), fill("Finish this step.", "Move {b1} two {b2}.", [["forward", "purple", "quiet"], ["steps", "socks", "songs"]], o("Step.", "forward steps."))),
    Q("steps", "apply", "i.match", mat("Match part to job.", [["sensor", "notices"], ["motor", "moves"], ["battery", "powers"]], o("Jobs.", "Right pairs.")), mat("Match rule to action.", [["if dark", "light on"], ["if hot", "fan on"], ["if near", "stop"]], o("If.", "Right pairs."))),
    Q("need", "apply", "j.match", mat("Match user to need.", [["Gran", "reads small print"], ["Ali", "reaches shelf"], ["Dad", "remembers keys"]], o("Needs.", "Right pairs.")), mat("Match word to meaning.", [["design", "plan"], ["user", "who uses"], ["safety", "no harm"]], o("Words.", "Right pairs."))),
    Q("steps", "apply", "k.order", ord("Order designing.", ["find a need", "draw a plan", "build a model"], o("Need first.", "Right order.")), ord("Order improving.", ["test it", "hear feedback", "change it"], o("Test first.", "Right order."))),
    Q("steps", "apply", "l.order", ord("Order fetching a cup.", ["move to table", "grab the cup", "bring it back"], o("Move first.", "Right order.")), ord("Order robot steps.", ["switch on", "move forward", "stop"], o("On first.", "Right order."))),
    Q("parts", "apply", "m.hot", hot("Tap the part that sees.", [["👁️", "sensor", 25, 50], ["🛞", "wheel", 75, 50]], ["sensor"], { ...o("See.", "sensor."), labels: true }), hot("Tap the power.", [["🔋", "battery", 25, 50], ["📄", "paper", 75, 50]], ["battery"], { ...o("Power.", "battery."), labels: true })),
    Q("safe", "apply", "n.hot", hot("Tap the safe robot.", [["🐢", "slow and gentle", 25, 50], ["⚡", "fast and sharp", 75, 50]], ["slow and gentle"], { ...o("Safe.", "slow."), labels: true }), hot("Tap who gives feedback.", [["👵", "user", 25, 50], ["🧱", "brick", 75, 50]], ["user"], { ...o("People.", "user."), labels: true })),
    Q("steps", "apply", "o.slider", sld("Forward 2 steps, then 3 more. Slide.", { min: 0, max: 10, step: 1 }, 5, 0, o("2+3.", "5.")), sld("4 steps, back 1. Slide where it is.", { min: 0, max: 10, step: 1 }, 3, 0, o("4−1.", "3."))),
    Q("parts", "apply", "p.slider", sld("Robot has 2 wheels and 2 arms. Slide parts.", { min: 0, max: 8, step: 1 }, 4, 0, o("2+2.", "4.")), sld("3 sensors, add 2 more. Slide.", { min: 0, max: 8, step: 1 }, 5, 0, o("3+2.", "5."))),
  ],
})];
