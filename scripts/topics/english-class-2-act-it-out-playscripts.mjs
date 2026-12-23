// Class 2 English topic 12: playscripts (England Year 3).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const look = {
  id: "look", kind: "learn", title: "What is a playscript?",
  words: { playscript: "A story written to be acted.", actor: "A person who plays a part." },
  stops: [
    ["To act", "A **playscript** is for acting.", "Each **actor** says lines.",
      [X("Stage", "town", ["Stage", "A stage with curtains.", [["🎭", 50, 40]]], ["Actors", "Two actors talk.", [["👧", 30, 65], ["👦", 70, 65]]])],
      mc("What is a playscript written for?", "acting", [["eating", "No."], ["counting money", "No."]], o("Act.", "Acting."))],
    ["Names first", "The name comes first, then a colon.", "SARA: Hello!",
      [E("A speech bubble.", "💬", "Who speaks?")],
      tf("In a playscript the speaker's name comes before the words.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Scripts are acted", "Name then words", "No speech marks"],
  mini: [
    mc("A person who plays a part is an...", "actor", [["author", "Writes."], ["artist", "Draws."]], o("Acts.", "Actor.")),
    mc("A story written to be acted is a...", "playscript", [["postcard", "No."], ["poster", "No."]], o("Play.", "Playscript.")),
    tf("Playscripts use speech marks around every line.", false, o("They use names.", "No.")),
  ],
};

const parts = {
  id: "parts", kind: "try", title: "Stage directions",
  words: { "stage direction": "Tells actors what to do, often in brackets.", character: "Someone in the story." },
  stops: [
    ["Do this", "A **stage direction** tells actions.", "(She waves.)",
      [X("Wave", "home", ["Line", "Hello, says Sara.", [["👧", 35, 55], ["💬", 50, 35, "Hello!"]]], ["Action", "She waves.", [["👋", 70, 45]]])],
      mc("Where do stage directions often go?", "in brackets", [["in capital letters only", "No."], ["at the back of the book", "No."]], o("( ).", "Brackets."))],
    ["Characters", "A **character** list shows who is in the play.", "It comes at the start.",
      [HANDS("Act with a grown-up.", "Mini play", ["Paper", "Hats"], ["Pick two characters.", "Write four lines.", "Add one action in brackets.", "Perform it together."]), E("A mask.", "🎭", "Play.")],
      tf("A character list shows who is in the play.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Actions in brackets", "List the characters", "Read it out"],
  mini: [
    mc("Words telling actors what to do are a...", "stage direction", [["street sign", "No."], ["story title", "No."]], o("Do.", "Direction.")),
    mc("Someone in a story is a...", "character", [["chapter", "Part."], ["cover", "Outside."]], o("Who.", "Character.")),
    tf("Stage directions are spoken aloud by actors.", false, o("They are acted.", "No.")),
  ],
};

const voice = {
  id: "voice", kind: "play", title: "Voices and faces",
  words: { expression: "Showing feelings with voice and face.", narrator: "Someone who tells parts of the story." },
  stops: [
    ["Show feelings", "Use **expression**.", "A happy voice or a sad voice.",
      [X("Feelings", "classroom", ["Happy", "A happy face.", [["😄", 30, 50]]], ["Sad", "A sad face.", [["😢", 70, 50]]]),
       GAME("Match the feelings.", "memory_match", "Feeling pairs", "Find the matching pairs.", ["😄", "😢", "😠", "😮", "🎭", "👋"])],
      mc("Which shows feeling?", "a sad voice", [["a flat mumble", "No feeling."], ["silence only", "No."]], o("Voice.", "Sad."))],
    ["Story teller", "A **narrator** tells what happens.", "'Night fell on the village.'",
      [E("A moon.", "🌙", "Night.")],
      tf("A narrator can set the scene.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Voice and face", "Speak clearly", "Narrator helps"],
  mini: [
    mc("Showing feelings with voice and face is...", "expression", [["explosion", "No."], ["exercise", "No."]], o("Feeling.", "Expression.")),
    mc("Someone who tells the story is the...", "narrator", [["navigator", "No."], ["nurse", "No."]], o("Tells.", "Narrator.")),
    tf("Actors should speak so people can hear.", true, o("Yes.", "Yes.")),
  ],
};

const write = {
  id: "write", kind: "use", title: "Write your scene",
  words: { scene: "One part of a play.", rehearse: "Practise before performing." },
  stops: [
    ["A scene", "Choose a place for your **scene**.", "Give it two characters.",
      [X("Market", "town", ["Place", "A busy market.", [["🏪", 45, 50]]], ["People", "A seller and a child.", [["🧑‍🌾", 25, 65], ["👧", 75, 65]]])],
      mc("What is a scene?", "one part of a play", [["a type of shoe", "No."], ["a long river", "No."]], o("Part.", "Part."))],
    ["Practise", "**Rehearse** before you perform.", "Listen to your partner.",
      [P(1, "Actors practise together on a stage.", "A stage with curtains."), P(2, "Masks help show a character.", "Theatre masks."), E("Claps.", "👏", "Well done.")],
      tf("Practising helps you remember your lines.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Pick a place", "Write lines", "Rehearse"],
  mini: [
    mc("To practise before performing is to...", "rehearse", [["rest", "No."], ["rush", "No."]], o("Practise.", "Rehearse.")),
    mc("One part of a play is a...", "scene", [["seed", "No."], ["scale", "No."]], o("Part.", "Scene.")),
    tf("A good scene can have two characters.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "english-class-2-act-it-out-playscripts", subject: "english", cls: 2, topic: 12, title: "Act It Out: Playscripts", unit: "Drama and writing",
  summary: "Read, write and perform a short playscript with names, stage directions and expression.",
  objectives: ["Know playscript layout", "Use stage directions", "Read with expression", "Write a scene"],
  can: ["I can lay out a script", "I can add actions", "I can use expression", "I can perform"],
  real: "Plays, films and puppet shows start as scripts.",
  std: [NC("3R4", "Prepare poems and play scripts to read aloud and perform, showing understanding"), NC("3W2", "Discuss writing similar to that which they are planning")],
  warm: [mc("A polite start to a letter is...", "Dear Gran", [["Love, Sam", "End."], ["The end", "No."]], o("Start.", "Dear.")), mc("Which word is a feeling?", "happy", [["table", "Thing."], ["quickly", "How."]], o("Feel.", "Happy.")), tf("We can act out stories.", true, o("Yes.", "Yes."))],
  parts: [look, parts, voice, write],
  oak: { programme: "english-primary-year-3", units: ["reading-and-performing-scripts"], lessons: ["reading-a-playscript"], words: ["playscript", "stage direction", "narrator"],
    mis: [["Children may read stage directions aloud", ["q6", "q13"]], ["Children may use speech marks in scripts", ["q7", "q16"]], ["Children may forget the speaker's name", ["q9", "q19"]]] },
  clip: { title: "Ayesha's puppet play", caption: "Ayesha writes a puppet show.", backdrop: "home", scenes: [
    ["Idea.", "Ayesha wants a puppet play.", [["👧", 30, 55, "Ayesha"], ["🧸", 65, 60]]],
    ["Who.", "Characters: a cat and a fox.", [["🐈", 40, 55], ["🦊", 65, 55]]],
    ["Lines.", "She writes names and words.", [["📝", 55, 55]]],
    ["Do.", "She adds (The fox hides).", [["🦊", 55, 55]]],
    ["Practise.", "She practises with her brother.", [["👦", 40, 55], ["👧", 65, 55]]],
    ["Show.", "Curtain up!", [["🎭", 55, 40]]],
    ["Clap.", "Everyone claps.", [["👏", 45, 45], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("look", "recall", "l.fact", mc("A story to be acted is a...", "playscript", [["poem only", "No."], ["timetable", "No."]], o("Play.", "Playscript.")), mc("Who says the lines in a play?", "actors", [["chairs", "No."], ["clouds", "No."]], o("People.", "Actors."))),
    Q("parts", "recall", "p.fact", mc("What tells actors how to move?", "stage directions", [["page numbers", "No."], ["the cover", "No."]], o("Do.", "Directions.")), mc("The people in a play are its...", "characters", [["chapters", "No."], ["corners", "No."]], o("Who.", "Characters."))),
    Q("voice", "recall", "v.fact", mc("Who tells the background of a play?", "the narrator", [["the nurse", "No."], ["the neighbour only", "No."]], o("Tells.", "Narrator.")), mc("Feelings in voice and face are called...", "expression", [["exercise", "No."], ["explanation only", "No."]], o("Feel.", "Expression."))),
    Q("write", "recall", "w.fact", mc("Practising a play is called...", "rehearsing", [["resting", "No."], ["racing", "No."]], o("Practise.", "Rehearse.")), mc("A small part of a play is a...", "scene", [["shelf", "No."], ["spoon", "No."]], o("Part.", "Scene."))),
    Q("look", "recall", "l.fact2", mc("Which mark often follows the speaker's name?", "a colon", [["a question mark", "No."], ["a comma", "No."]], o(":", "Colon.")), mc("Which is written like a script?", "TOM: Where are you?", [["'Where are you?' said Tom.", "Story."], ["Tom asked where.", "Report."]], o("Name first.", "TOM:"))),
    Q("look", "reason", "r.name", mc("Why put the name first?", "so actors know who speaks", [["to make it longer", "No."], ["to draw a picture", "No."]], o("Who.", "Who.")), mc("Why no speech marks in scripts?", "the names show who talks", [["marks are banned", "No."], ["nobody talks", "No."]], o("Names.", "Names."))),
    Q("parts", "reason", "r.dir", mc("Why use brackets for actions?", "to show they are not spoken", [["to make them loud", "No."], ["to hide the play", "No."]], o("Not said.", "Not spoken.")), mc("(He tiptoes.) What should the actor do?", "walk quietly", [["say 'tiptoes'", "Not spoken."], ["jump loudly", "No."]], o("Act.", "Quietly."))),
    Q("voice", "reason", "r.voice", mc("Why change your voice?", "to show how the character feels", [["to use more paper", "No."], ["to finish fast", "No."]], o("Feel.", "Feel.")), mc("The line is: 'Oh no, a spider!' Best voice?", "surprised and scared", [["sleepy", "No."], ["bored", "No."]], o("Feel.", "Scared."))),
    Q("voice", "reason", "r.narr", mc("Why have a narrator?", "to tell things the lines do not", [["to replace actors", "No."], ["to clap", "No."]], o("Extra.", "Explain.")), mc("Which line suits a narrator?", "Once, in a small village...", [["Pass the salt!", "Character."], ["I am hungry.", "Character."]], o("Scene.", "Once..."))),
    Q("write", "reason", "r.plan", mc("Before writing a scene, decide...", "place and characters", [["the price of paper", "No."], ["the colour of your shoe", "No."]], o("Plan.", "Place, people.")), mc("Why rehearse?", "to get better before the show", [["to forget lines", "No."], ["to use costumes up", "No."]], o("Improve.", "Better."))),
    Q("parts", "reason", "r.read", mc("Which line is a stage direction?", "(She opens the door.)", [["SARA: Open the door.", "Spoken line."], ["SARA: Hello.", "Spoken."]], o("Brackets.", "Action.")), mc("Should an actor say words in brackets?", "no, they act them", [["yes, shout them", "No."], ["yes, whisper them", "No."]], o("Act.", "Act."))),
    Q("look", "reason", "l.pick", ms("Which belong in a playscript? Pick two.", ["speaker names", "stage directions"], ["long chapters", "a price list"], o("Script.", "Two.")), ms("Which are good ways to act? Pick two.", ["clear voice", "face expression"], ["mumbling", "turning your back"], o("Show.", "Two."))),
    Q("voice", "reason", "v.pick", ms("Which are feelings an actor can show? Pick two.", ["excited", "nervous"], ["table", "Monday"], o("Feel.", "Two.")), ms("Which help an audience? Pick two.", ["loud enough voice", "facing them"], ["whispering to the floor", "hiding"], o("Hear and see.", "Two."))),
    Q("write", "reason", "w.pick", ms("Which make a scene? Pick two.", ["a place", "characters"], ["a calculator", "a shopping receipt"], o("Play.", "Two.")), ms("Which are rehearsal tips? Pick two.", ["listen to partner", "learn lines"], ["talk over others", "skip practice"], o("Good.", "Two."))),
    Q("look", "apply", "a.tf", tf("A script can have lots of characters.", true, o("Yes.", "Yes.")), tf("A playscript is only for reading silently.", false, o("For acting.", "No."))),
    Q("parts", "apply", "b.tf", tf("(She laughs.) is a stage direction.", true, o("Yes.", "Yes.")), tf("Stage directions are lines to say.", false, o("Actions.", "No."))),
    Q("voice", "apply", "c.tf", tf("A narrator can speak to the audience.", true, o("Yes.", "Yes.")), tf("Flat voices make feelings clear.", false, o("Use expression.", "No."))),
    Q("look", "apply", "d.st", st("Type the word for a story written to be acted.", ["playscript", "script"], o("play...", "playscript.")), st("Type the word for a person who acts.", ["actor"], o("act...", "actor."))),
    Q("voice", "apply", "e.st", st("Type the person who tells the story.", ["narrator"], o("nar...", "narrator.")), st("Type the word for feelings shown in voice.", ["expression"], o("ex...", "expression."))),
    Q("write", "apply", "f.st", st("Type the word for practising a play.", ["rehearse", "rehearsing"], o("reh...", "rehearse.")), st("Type one part of a play.", ["scene"], o("sc...", "scene."))),
    Q("look", "apply", "g.fill", fill("Finish the line.", "MIA{b1} I {b2} help you.", [[":", "?", "!"], ["will", "was", "wet"]], o("Script.", "Colon, will.")), fill("Finish this.", "A {b1} has characters and {b2} directions.", [["playscript", "postcard", "poster"], ["stage", "stamp", "stick"]], o("Words.", "playscript stage."))),
    Q("parts", "apply", "h.fill", fill("Finish the direction.", "({b1} waves and {b2}.)", [["She", "Sheep", "Shoe"], ["smiles", "tables", "windows"]], o("Actions.", "She smiles.")), fill("Finish this rule.", "Directions go in {b1} and are not {b2}.", [["brackets", "boxes", "bags"], ["spoken", "painted", "cooked"]], o("Rule.", "brackets spoken."))),
    Q("voice", "apply", "i.match", mat("Match feeling to face.", [["happy", "smile"], ["sad", "frown"], ["surprised", "open mouth"]], o("Faces.", "Right pairs.")), mat("Match word to meaning.", [["actor", "plays a part"], ["narrator", "tells story"], ["scene", "one part"]], o("Words.", "Right pairs."))),
    Q("parts", "apply", "j.match", mat("Match direction to action.", [["(whispers)", "quiet voice"], ["(jumps)", "leaps up"], ["(waves)", "moves hand"]], o("Acts.", "Right pairs.")), mat("Match line to speaker.", [["Woof!", "DOG"], ["Meow!", "CAT"], ["Moo!", "COW"]], o("Sounds.", "Right pairs."))),
    Q("write", "apply", "k.order", ord("Order making a play.", ["write it", "rehearse it", "perform it"], o("Write first.", "Right order.")), ord("Order a script page.", ["title", "character list", "first line"], o("Top first.", "Right order."))),
    Q("look", "apply", "l.order", ord("Order how a line is written.", ["name", "colon", "words"], o("Name first.", "Right order.")), ord("Order a show.", ["curtain opens", "actors speak", "audience claps"], o("Open first.", "Right order."))),
    Q("look", "apply", "m.hot", hot("Tap the drama symbol.", [["🎭", "masks", 25, 50], ["🧮", "abacus", 75, 50]], ["masks"], { ...o("Play.", "masks."), labels: true }), hot("Tap the speech bubble.", [["💬", "words", 25, 50], ["🪨", "rock", 75, 50]], ["words"], { ...o("Talk.", "bubble."), labels: true })),
    Q("voice", "apply", "n.hot", hot("Tap the happy face.", [["😄", "happy", 25, 50], ["😢", "sad", 75, 50]], ["happy"], { ...o("Smile.", "happy."), labels: true }), hot("Tap the surprised face.", [["😮", "surprised", 25, 50], ["😴", "asleep", 75, 50]], ["surprised"], { ...o("Wow.", "surprised."), labels: true })),
    Q("write", "apply", "o.slider", sld("Your play has 2 characters, then 1 more. Slide.", { min: 0, max: 6, step: 1 }, 3, 0, o("2+1.", "3.")), sld("Each actor says 4 lines. Two actors. Slide.", { min: 0, max: 12, step: 1 }, 8, 0, o("4+4.", "8."))),
    Q("parts", "apply", "p.slider", sld("3 lines and 1 direction. Slide items.", { min: 0, max: 8, step: 1 }, 4, 0, o("3+1.", "4.")), sld("Act 1 has 2 scenes, act 2 has 3. Slide.", { min: 0, max: 10, step: 1 }, 5, 0, o("2+3.", "5."))),
  ],
})];
