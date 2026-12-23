// Class 5 English topic 11: building suspense (England Year 5).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const what = {
  id: "what", kind: "learn", title: "What is suspense?",
  words: { suspense: "A nervous, excited wait to find out.", clue: "A small hint about what is coming." },
  stops: [
    ["The wait", "**Suspense** keeps readers guessing.", "Something is about to happen.",
      [X("A door", "home", ["Sound", "A creak upstairs.", [["🚪", 50, 45]]], ["Wait", "Who is there?", [["❓", 70, 30]]])],
      mc("Suspense makes the reader...", "wonder what happens next", [["feel sleepy", "No."], ["check the price", "No."]], o("Wonder.", "Next."))],
    ["Hints", "Give small **clue**s, not the whole answer.", "Let the reader imagine.",
      [E("A footprint.", "👣", "Whose?")],
      tf("Telling everything at once builds suspense.", false, o("Hold back.", "No."))],
  ],
  sum: ["Suspense means waiting", "Drop clues", "Hold back"],
  mini: [
    mc("A small hint in a story is a...", "clue", [["climax", "Peak."], ["cover", "Outside."]], o("Hint.", "Clue.")),
    mc("Which makes you wonder?", "The handle began to turn.", [["The handle is metal.", "Fact."], ["It was a Tuesday.", "Fact."]], o("Turn.", "Wonder.")),
    tf("Readers enjoy guessing.", true, o("Yes.", "Yes.")),
  ],
};

const senses = {
  id: "senses", kind: "try", title: "Show, don't tell",
  words: { "show not tell": "Describe actions and senses instead of naming feelings.", senses: "Sight, hearing, smell, taste and touch." },
  stops: [
    ["Use the senses", "Use your **senses**.", "A cold draught, a ticking clock.",
      [X("Sounds", "home", ["Tick", "The clock ticks loudly.", [["🕰️", 30, 50]]], ["Cold", "A cold breeze creeps in.", [["💨", 70, 50]]])],
      mc("Which uses hearing?", "The floorboards groaned.", [["The room was blue.", "Sight."], ["The bread was warm.", "Touch."]], o("Sound.", "Groaned."))],
    ["Show feelings", "**Show not tell**: hands shook.", "Better than 'she was scared'.",
      [HANDS("Act it out with a grown-up.", "Feelings without words", ["Paper cards"], ["Write a feeling on a card.", "Act it without saying it.", "Guess the feeling.", "Write the actions down."]), E("A shaking hand.", "✋", "Show.")],
      mc("Which shows fear?", "Her hands trembled as she reached out.", [["She was scared.", "Tells."], ["It was scary.", "Tells."]], o("Action.", "Trembled."))],
  ],
  sum: ["Use senses", "Show feelings", "Be precise"],
  mini: [
    mc("Sight, hearing, smell, taste and touch are the...", "senses", [["sentences", "No."], ["seasons", "Time."]], o("Feel.", "Senses.")),
    mc("Which shows anger?", "He slammed the book shut.", [["He was angry.", "Tells."], ["Anger happened.", "Tells."]], o("Action.", "Slammed.")),
    tf("Senses bring a scene to life.", true, o("Yes.", "Yes.")),
  ],
};

const pace = {
  id: "pace", kind: "play", title: "Sentence lengths",
  words: { "short sentence": "A sentence with very few words.", ellipsis: "Three dots that show a pause." },
  stops: [
    ["Change pace", "A **short sentence** hits hard.", "Then silence.",
      [X("Pace", "forest", ["Long", "Long sentences drift slowly.", [["🌲", 30, 50]]], ["Short", "Stop. Listen.", [["🛑", 70, 50]]]),
       GAME("Match suspense tools.", "memory_match", "Tool pairs", "Find the matching pairs.", ["👣", "❓", "🕰️", "💨", "🚪", "✋"])],
      mc("Which adds sudden tension?", "Then it stopped.", [["Then, after a very long while, everything slowly and calmly went along.", "Slow."], ["We had a nice long lunch.", "Calm."]], o("Short.", "Stopped."))],
    ["Dots", "An **ellipsis** leaves a gap...", "The reader fills it.",
      [E("Three dots.", "⏳", "Wait...")],
      tf("An ellipsis can show a pause.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Short for shock", "Dots for pause", "Vary length"],
  mini: [
    mc("Three dots are called...", "an ellipsis", [["an apostrophe", "No."], ["a comma", "No."]], o("Pause.", "Ellipsis.")),
    mc("Which works best for shock?", "Crash!", [["It was all quite ordinary.", "Calm."], ["The day went by slowly.", "Calm."]], o("Short.", "Crash.")),
    tf("Every sentence should be the same length.", false, o("Vary.", "No.")),
  ],
};

const climax = {
  id: "climax", kind: "use", title: "Build to the peak",
  words: { climax: "The most exciting point.", "cliffhanger": "An ending that leaves a big question." },
  stops: [
    ["Rising steps", "Raise the tension step by step.", "Then reach the **climax**.",
      [X("Rising", "mountain", ["Small", "A tiny noise.", [["🔈", 20, 80]]], ["Bigger", "Footsteps get close.", [["👣", 50, 55]]], ["Peak", "The door bursts open.", [["💥", 80, 25]]])],
      mc("What is the climax?", "the most exciting point", [["the first word", "Start."], ["the page number", "No."]], o("Peak.", "Climax."))],
    ["Leave them asking", "A **cliffhanger** ends on a question.", "Readers want the next part.",
      [P(1, "A dark corridor can feel full of secrets.", "A dim corridor."), P(2, "A single lantern can light a mystery.", "A lantern at night."), E("A cliff.", "🧗", "Hanging!")],
      tf("A cliffhanger answers every question.", false, o("Leaves one.", "No."))],
  ],
  sum: ["Build step by step", "Reach a peak", "Leave a question"],
  mini: [
    mc("An ending that leaves a question is a...", "cliffhanger", [["caption", "Label."], ["contents", "List."]], o("Hang.", "Cliffhanger.")),
    mc("The peak of a story is the...", "climax", [["clause", "Grammar."], ["cover", "Outside."]], o("Peak.", "Climax.")),
    tf("Tension usually grows before the peak.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "english-class-5-building-suspense", subject: "english", cls: 5, topic: 11, title: "Building Suspense", unit: "Story writing",
  summary: "Use clues, senses, sentence length and cliffhangers to keep readers on the edge of their seats.",
  objectives: ["Explain suspense", "Show rather than tell", "Vary sentence length", "Build to a climax"],
  can: ["I can use clues", "I can show feelings", "I can change pace", "I can write a cliffhanger"],
  real: "Films, books and games use suspense to keep us interested.",
  std: [NC("5W2", "Describe settings, characters and atmosphere"), NC("5W3", "Integrate dialogue to convey character and advance the action")],
  warm: [mc("A sign off after 'Dear Sir' is...", "Yours faithfully", [["Cheers", "Casual."], ["See you", "Casual."]], o("Formal.", "Faithfully.")), mc("Which is a simile?", "as cold as ice", [["very cold", "Plain."], ["cold day", "Plain."]], o("as...as.", "Simile.")), tf("A simile compares two things.", true, o("Yes.", "Yes."))],
  parts: [what, senses, pace, climax],
  oak: { programme: "english-primary-year-5", units: ["suspense-writing"], lessons: ["building-suspense"], words: ["suspense", "climax", "cliffhanger"],
    mis: [["Children may name feelings instead of showing them", ["q7", "q17"]], ["Children may reveal the secret too early", ["q6", "q12"]], ["Children may use only long sentences", ["q8", "q14"]]] },
  clip: { title: "Zainab and the attic", caption: "Who is in the attic?", backdrop: "home", scenes: [
    ["Night.", "Zainab hears a tap.", [["👧", 30, 55, "Zainab"], ["🌙", 70, 20]]],
    ["Stairs.", "The stairs creak.", [["🪜", 55, 55]]],
    ["Cold.", "A cold breeze brushes by.", [["💨", 55, 40]]],
    ["Door.", "The attic door is open.", [["🚪", 55, 50]]],
    ["Eyes.", "Two eyes gleam...", [["👀", 55, 45]]],
    ["Cat.", "It is only Billu the cat!", [["🐈", 55, 55]]],
    ["Laugh.", "Zainab laughs with relief.", [["😄", 45, 50], ["🐈", 70, 55]]],
  ] },
  quiz: [
    Q("what", "recall", "w.fact", mc("A nervous, excited wait is called...", "suspense", [["summary", "Short."], ["suffix", "Word ending."]], o("Wait.", "Suspense.")), mc("A hint about what is coming is a...", "clue", [["chorus", "Song."], ["chapter", "Part."]], o("Hint.", "Clue."))),
    Q("senses", "recall", "s.fact", mc("How many main senses are there?", "five", [["two", "More."], ["ten", "Fewer."]], o("Five.", "Five.")), mc("Describing actions instead of naming feelings is...", "show not tell", [["tell not show", "Opposite."], ["cut and paste", "No."]], o("Show.", "Show."))),
    Q("pace", "recall", "p.fact", mc("Which punctuation shows a trailing pause?", "ellipsis", [["full stop only", "Ends."], ["hyphen only", "Joins."]], o("Dots.", "Ellipsis.")), mc("A very brief sentence is a...", "short sentence", [["long sentence", "No."], ["paragraph", "Longer."]], o("Few words.", "Short."))),
    Q("climax", "recall", "c.fact", mc("The most exciting moment is the...", "climax", [["prologue", "Start."], ["margin", "No."]], o("Peak.", "Climax.")), mc("A story that stops at a tense moment has a...", "cliffhanger", [["glossary", "Words."], ["index", "List."]], o("Stop.", "Cliffhanger."))),
    Q("what", "recall", "w.fact2", mc("What should a writer do with secrets?", "reveal them slowly", [["put them in the title", "Too soon."], ["never give any hint", "Reader gives up."]], o("Slow.", "Slowly.")), mc("Which is a clue?", "a muddy footprint by the window", [["a page number", "No."], ["the author's name", "No."]], o("Hint.", "Footprint."))),
    Q("what", "reason", "r.hold", mc("Why not tell the secret at once?", "readers would stop wondering", [["paper would run out", "No."], ["the words would be longer", "No."]], o("Wonder.", "Wonder.")), mc("Which opening creates most suspense?", "Something scratched inside the locked box.", [["I ate toast.", "Calm."], ["It is a box.", "Plain."]], o("Unknown.", "Scratch."))),
    Q("senses", "reason", "r.show", mc("Why is 'her heart pounded' better than 'she was afraid'?", "readers feel it for themselves", [["it has fewer letters", "No."], ["it is a fact about hearts", "Not the point."]], o("Feel.", "Feel.")), mc("Which shows excitement?", "He bounced on his toes and grinned.", [["He was excited.", "Tells."], ["Excitement.", "Tells."]], o("Action.", "Bounced."))),
    Q("pace", "reason", "r.short", mc("Why use short sentences in a chase?", "they speed up the pace", [["they make it calm", "No."], ["they give more detail", "No."]], o("Fast.", "Fast.")), mc("Which best suits a sudden fright?", "The light went out.", [["The light, which had been bright all evening, gently and slowly grew dim.", "Calm."], ["Lights are useful.", "Fact."]], o("Short.", "Out."))),
    Q("pace", "reason", "r.dots", mc("Why put an ellipsis after 'The footsteps stopped'?", "it lets the reader wait", [["it ends the story", "No."], ["it joins two words", "No."]], o("Pause.", "Wait.")), mc("Which uses a pause well?", "She opened the lid and saw...", [["She opened the lid...and...the...lid.", "Overused."], ["...the lid the.", "Messy."]], o("Once.", "Saw..."))),
    Q("climax", "reason", "r.build", mc("Why build tension step by step?", "the peak feels bigger", [["it saves ink", "No."], ["it removes characters", "No."]], o("Bigger.", "Peak.")), mc("Which order builds best?", "noise, shadow, face at window", [["face, noise, nothing", "Peak too early."], ["nothing, nothing, nothing", "Flat."]], o("Rise.", "Rising."))),
    Q("climax", "reason", "r.cliff", mc("Why end a chapter on a cliffhanger?", "readers want to continue", [["to close the book for good", "No."], ["to finish every question", "No."]], o("More.", "Continue.")), mc("Which is a cliffhanger?", "The rope snapped.", [["And they lived happily.", "Settled."], ["The end of the tale.", "Settled."]], o("Open.", "Snap."))),
    Q("what", "reason", "w.pick", ms("Which help build suspense? Pick two.", ["clues", "slow reveals"], ["telling all at once", "jokes about lunch"], o("Tension.", "Two.")), ms("Which make a reader wonder? Pick two.", ["a strange knock", "a locked chest"], ["a tidy desk", "a normal breakfast"], o("Odd.", "Two."))),
    Q("senses", "reason", "s.pick", ms("Which show rather than tell? Pick two.", ["his knees wobbled", "she held her breath"], ["he was nervous", "she felt scared"], o("Actions.", "Two.")), ms("Which senses could describe a storm? Pick two.", ["hearing", "touch"], ["spelling", "counting"], o("Senses.", "Two."))),
    Q("climax", "reason", "c.pick", ms("Which could end on a cliffhanger? Pick two.", ["The handle turned...", "Then the screen went black."], ["They went home for tea.", "All was well again."], o("Open.", "Two.")), ms("Which help a climax? Pick two.", ["rising tension", "short sentences"], ["a long shopping list", "a page of facts"], o("Power.", "Two."))),
    Q("what", "apply", "a.tf", tf("A clue can hint without telling.", true, o("Yes.", "Yes.")), tf("Suspense means a calm, finished ending.", false, o("Waiting.", "No."))),
    Q("pace", "apply", "b.tf", tf("Varying sentence length changes pace.", true, o("Yes.", "Yes.")), tf("An ellipsis ends a question.", false, o("Pause.", "No."))),
    Q("climax", "apply", "c.tf", tf("The climax is near the most intense part.", true, o("Yes.", "Yes.")), tf("A cliffhanger solves every mystery.", false, o("Open.", "No."))),
    Q("what", "apply", "d.st", st("Type the word for a tense wait.", ["suspense"], o("sus...", "suspense.")), st("Type the word for a small hint.", ["clue"], o("c...", "clue."))),
    Q("pace", "apply", "e.st", st("Type the word for three dots.", ["ellipsis"], o("ell...", "ellipsis.")), st("Type the word for how fast a story moves.", ["pace"], o("p...", "pace."))),
    Q("climax", "apply", "f.st", st("Type the word for the peak of a story.", ["climax"], o("cli...", "climax.")), st("Type the word for an open, tense ending.", ["cliffhanger"], o("cliff...", "cliffhanger."))),
    Q("senses", "apply", "g.fill", fill("Finish the line.", "Her {b1} shook as she {b2} the box.", [["hands", "hat", "home"], ["opened", "sang", "cooked"]], o("Show.", "hands opened.")), fill("Finish this one.", "The floor {b1} and a {b2} breeze came in.", [["creaked", "smiled", "painted"], ["cold", "square", "tasty"]], o("Senses.", "creaked cold."))),
    Q("pace", "apply", "h.fill", fill("Finish the rule.", "A {b1} sentence speeds up; a {b2} one slows.", [["short", "soft", "green"], ["long", "quick", "tiny"]], o("Pace.", "short long.")), fill("Finish the pause.", "Three {b1} make an {b2}.", [["dots", "dashes", "stars"], ["ellipsis", "apostrophe", "envelope"]], o("Dots.", "dots ellipsis."))),
    Q("senses", "apply", "i.match", mat("Match sense to example.", [["hearing", "a creak"], ["touch", "a cold hand"], ["smell", "burning toast"]], o("Senses.", "Right pairs.")), mat("Match feeling to action.", [["scared", "trembling"], ["angry", "slamming"], ["happy", "skipping"]], o("Show.", "Right pairs."))),
    Q("climax", "apply", "j.match", mat("Match term to meaning.", [["clue", "a hint"], ["climax", "the peak"], ["cliffhanger", "open ending"]], o("Words.", "Right pairs.")), mat("Match tool to effect.", [["short sentence", "shock"], ["ellipsis", "pause"], ["senses", "vividness"]], o("Effects.", "Right pairs."))),
    Q("climax", "apply", "k.order", ord("Order rising tension.", ["a faint noise", "slow footsteps", "the door bursts open"], o("Small first.", "Right order.")), ord("Order a suspense scene.", ["set the calm scene", "add a clue", "reach the climax"], o("Calm first.", "Right order."))),
    Q("pace", "apply", "l.order", ord("Order by sentence length, shortest first.", ["Stop.", "Do not move.", "Do not move until I tell you."], o("Short first.", "Right order.")), ord("Order how to revise.", ["write the draft", "read aloud", "shorten tense lines"], o("Draft first.", "Right order."))),
    Q("what", "apply", "m.hot", hot("Tap the clue.", [["👣", "footprint", 25, 50], ["🍪", "biscuit", 75, 50]], ["footprint"], { ...o("Hint.", "footprint."), labels: true }), hot("Tap the mystery.", [["📦", "locked box", 25, 50], ["🪑", "chair", 75, 50]], ["locked box"], { ...o("Unknown.", "box."), labels: true })),
    Q("senses", "apply", "n.hot", hot("Tap the hearing clue.", [["🔔", "bell", 25, 50], ["🌈", "rainbow", 75, 50]], ["bell"], { ...o("Sound.", "bell."), labels: true }), hot("Tap the smell clue.", [["🔥", "smoke", 25, 50], ["🪨", "stone", 75, 50]], ["smoke"], { ...o("Smell.", "smoke."), labels: true })),
    Q("pace", "apply", "o.slider", sld("'Run. Now. Hide.' How many sentences? Slide.", { min: 0, max: 6, step: 1 }, 3, 0, o("Three.", "3.")), sld("How many dots in an ellipsis? Slide.", { min: 0, max: 6, step: 1 }, 3, 0, o("Three.", "3."))),
    Q("climax", "apply", "p.slider", sld("Tension steps: noise, shadow, door, face. Slide count.", { min: 0, max: 8, step: 1 }, 4, 0, o("Count.", "4.")), sld("Three clues, then the climax. Slide events.", { min: 0, max: 8, step: 1 }, 4, 0, o("3+1.", "4."))),
  ],
})];
