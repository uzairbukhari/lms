// Class 5 English topic 12: powerful speeches (England Year 5).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const aim = {
  id: "aim", kind: "learn", title: "Purpose and audience",
  words: { speech: "A talk given to an audience.", audience: "The people who listen.", purpose: "The reason for speaking." },
  stops: [
    ["Why speak?", "A **speech** has a **purpose**.", "To inform, persuade or thank.",
      [X("Hall", "classroom", ["Speaker", "A speaker stands up.", [["🎤", 45, 50]]], ["Listen", "The audience listens.", [["👂", 75, 60]]])],
      mc("A talk given to listeners is a...", "speech", [["diary", "Private."], ["map", "No."]], o("Talk.", "Speech."))],
    ["Know them", "Think about your **audience**.", "What do they care about?",
      [E("A crowd.", "👥", "Who?")],
      tf("A speech to classmates may sound different from one to adults.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Know your purpose", "Know your audience", "Speak to them"],
  mini: [
    mc("The people listening are the...", "audience", [["authors", "Writers."], ["actors", "Performers."]], o("Listen.", "Audience.")),
    mc("A reason for speaking is your...", "purpose", [["pause", "Gap."], ["pitch black", "No."]], o("Why.", "Purpose.")),
    tf("Speeches can persuade.", true, o("Yes.", "Yes.")),
  ],
};

const tools = {
  id: "tools", kind: "try", title: "Speaker's tools",
  words: { repetition: "Saying words again for effect.", "rule of three": "Three items in a list.", "direct address": "Speaking to 'you'." },
  stops: [
    ["Repeat it", "**Repetition** helps listeners remember.", "'We can, we will, we must.'",
      [X("Echo", "town", ["One", "We can.", [["🔊", 30, 50]]], ["Two", "We will.", [["🔊", 55, 50]]], ["Three", "We must.", [["🔊", 80, 50]]])],
      mc("Which shows repetition?", "Water for all, water for all.", [["Water is wet.", "No repeat."], ["It rained.", "No."]], o("Again.", "Repeat."))],
    ["Talk to them", "**Direct address** uses 'you'.", "The **rule of three** sticks.",
      [HANDS("Practise with a grown-up.", "Mini speech", ["Paper", "A timer"], ["Choose a topic.", "Write an opening question.", "Add three reasons.", "Say it aloud in one minute."]), E("A finger.", "👉", "You.")],
      tf("Saying 'you' can involve the listener.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Repeat key words", "Use three", "Say 'you'"],
  mini: [
    mc("Speaking to 'you' is called...", "direct address", [["indirect note", "No."], ["private diary", "No."]], o("You.", "Direct address.")),
    mc("A list of three uses the...", "rule of three", [["rule of nine", "No."], ["code of silence", "No."]], o("Three.", "Three.")),
    tf("Repetition can make ideas memorable.", true, o("Yes.", "Yes.")),
  ],
};

const shape = {
  id: "shape", kind: "play", title: "Structure",
  words: { opening: "The start that grabs attention.", "conclusion": "The ending that sums up." },
  stops: [
    ["Open strong", "An **opening** grabs attention.", "A question, a fact or a story.",
      [X("Ladder", "mountain", ["Start", "A surprising fact.", [["❗", 20, 80]]], ["Middle", "Three clear points.", [["3️⃣", 50, 55]]], ["End", "A call to act.", [["🏁", 80, 25]]]),
       GAME("Match speech ideas.", "memory_match", "Speech pairs", "Find the matching pairs.", ["🎤", "👥", "❗", "3️⃣", "🏁", "🔊"])],
      mc("Which is a strong opening?", "Did you know a tap can waste many litres a day?", [["Um, so, anyway...", "Weak."], ["I will now stop.", "No."]], o("Hook.", "Question."))],
    ["Close well", "The **conclusion** sums up.", "Ask them to act.",
      [E("A flag.", "🚩", "Act now.")],
      tf("A good ending reminds listeners of your main idea.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Hook", "Three points", "Call to act"],
  mini: [
    mc("The start that grabs attention is the...", "opening", [["ending", "Last."], ["footnote", "No."]], o("Start.", "Opening.")),
    mc("The part that sums up is the...", "conclusion", [["title page", "No."], ["first line", "No."]], o("End.", "Conclusion.")),
    tf("A speech should jump around with no order.", false, o("Order helps.", "No.")),
  ],
};

const deliver = {
  id: "deliver", kind: "use", title: "Deliver it",
  words: { pace: "How fast you speak.", "eye contact": "Looking at your listeners.", pause: "A short stop for effect." },
  stops: [
    ["Voice", "Change your **pace** and volume.", "**Pause** after a big idea.",
      [X("Voice", "classroom", ["Slow", "Slow for important ideas.", [["🐢", 30, 55]]], ["Pause", "A silent beat.", [["⏸️", 70, 55]]])],
      mc("Why pause after a key idea?", "to let listeners think", [["to hide", "No."], ["to leave", "No."]], o("Think.", "Think."))],
    ["Look up", "Use **eye contact**.", "Stand tall and breathe.",
      [P(1, "A speaker uses a microphone to reach the audience.", "A microphone."), P(2, "An audience listens to a speaker.", "An audience seated."), E("Two eyes.", "👀", "Look.")],
      tf("Looking at listeners helps them connect.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Vary pace", "Pause", "Eye contact"],
  mini: [
    mc("How fast you speak is your...", "pace", [["page", "No."], ["pipe", "No."]], o("Speed.", "Pace.")),
    mc("Looking at your listeners is...", "eye contact", [["ear muffs", "No."], ["foot tapping", "No."]], o("Look.", "Eye contact.")),
    tf("Mumbling helps a speech.", false, o("Speak clearly.", "No.")),
  ],
};

export const topics = [topic({
  slug: "english-class-5-powerful-speeches", subject: "english", cls: 5, topic: 12, title: "Powerful Speeches", unit: "Speaking and writing",
  summary: "Plan, write and deliver a persuasive speech with a hook, clear points and confident delivery.",
  objectives: ["Know purpose and audience", "Use rhetorical tools", "Structure a speech", "Deliver with confidence"],
  can: ["I can plan for an audience", "I can use speaker tools", "I can structure a talk", "I can deliver it"],
  real: "School councils, assemblies and job interviews need speaking.",
  std: [NC("5S1", "Participate in discussions, presentations and performances"), NC("5W1", "Identify the audience for and purpose of the writing")],
  warm: [mc("A story ending that leaves a question is a...", "cliffhanger", [["caption", "Label."], ["contents", "List."]], o("Hang.", "Cliffhanger.")), mc("Which is a rhetorical question?", "Who wants dirty rivers?", [["Where is my bag?", "Real."], ["What time is lunch?", "Real."]], o("Effect.", "Rivers.")), tf("Speakers can persuade listeners.", true, o("Yes.", "Yes."))],
  parts: [aim, tools, shape, deliver],
  oak: { programme: "english-primary-year-5", units: ["successful-speeches"], lessons: ["writing-a-persuasive-speech"], words: ["audience", "repetition", "conclusion"],
    mis: [["Children may write a speech like an essay to read silently", ["q6", "q15"]], ["Children may overuse repetition", ["q8", "q17"]], ["Children may forget the audience", ["q1", "q7"]]] },
  clip: { title: "Fatima's river speech", caption: "Fatima speaks for a clean river.", backdrop: "town", scenes: [
    ["Plan.", "Fatima plans a speech.", [["👧", 30, 55, "Fatima"], ["📝", 65, 55]]],
    ["Hook.", "Did you know rubbish floats?", [["❓", 55, 40]]],
    ["Three.", "Clean, safe and alive.", [["3️⃣", 55, 45]]],
    ["Repeat.", "Our river, our river.", [["🌊", 55, 55]]],
    ["Practise.", "She practises at home.", [["🪞", 55, 55]]],
    ["Speak.", "She looks up and speaks.", [["🎤", 55, 50]]],
    ["Clap.", "Everyone agrees to help.", [["👏", 45, 45], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("aim", "recall", "a.fact", mc("Listeners to a speech are the...", "audience", [["editors", "Fix writing."], ["drivers", "No."]], o("Listen.", "Audience.")), mc("Why you give a speech is your...", "purpose", [["plural", "Grammar."], ["punch", "No."]], o("Why.", "Purpose."))),
    Q("tools", "recall", "t.fact", mc("Using the same phrase again is...", "repetition", [["reflection only", "No."], ["rotation", "No."]], o("Again.", "Repetition.")), mc("Speaking straight to 'you' is...", "direct address", [["dictation", "No."], ["debate only", "No."]], o("You.", "Address."))),
    Q("shape", "recall", "s.fact", mc("The end of a speech that sums up is the...", "conclusion", [["prologue", "Start."], ["index", "List."]], o("End.", "Conclusion.")), mc("The first lines that hook people are the...", "opening", [["appendix", "Back."], ["glossary", "Words."]], o("Hook.", "Opening."))),
    Q("deliver", "recall", "d.fact", mc("A silent gap for effect is a...", "pause", [["pace", "Speed."], ["peak", "High."]], o("Stop.", "Pause.")), mc("Looking at listeners is called...", "eye contact", [["eye drops", "No."], ["ear contact", "No."]], o("Look.", "Eye contact."))),
    Q("aim", "recall", "a.fact2", mc("Which purpose is 'Please help clean the park'?", "to persuade", [["to measure", "No."], ["to draw", "No."]], o("Ask.", "Persuade.")), mc("Which audience suits talk of 'our playground'?", "classmates and teachers", [["a distant planet", "No."], ["a fish tank", "No."]], o("School.", "Classmates."))),
    Q("aim", "reason", "r.aud", mc("Why think about your audience?", "to choose words that fit them", [["to make it longer", "No."], ["to hide your aim", "No."]], o("Fit.", "Fit.")), mc("Talking to six-year-olds, you should...", "use simple, friendly words", [["use hard jargon", "No."], ["speak very fast", "No."]], o("Simple.", "Simple."))),
    Q("tools", "reason", "r.rep", mc("Why repeat a key phrase?", "it sticks in memory", [["to waste time", "No."], ["to confuse", "No."]], o("Memory.", "Stick.")), mc("Which is too much repetition?", "Water water water water water water water.", [["Save water. Save it now.", "Fine."], ["We can, we will.", "Fine."]], o("Overdone.", "Too many."))),
    Q("tools", "reason", "r.you", mc("Why ask 'Have you ever seen a blocked drain?'", "it makes listeners picture it", [["it ends the speech", "No."], ["it measures the drain", "No."]], o("Picture.", "Picture.")), mc("Why use three examples?", "three feels complete and clear", [["two is illegal", "No."], ["four is too many always", "Not always."]], o("Three.", "Complete."))),
    Q("shape", "reason", "r.hook", mc("Why start with a surprising fact?", "it grabs attention", [["it closes the talk", "No."], ["it lists names", "No."]], o("Grab.", "Attention.")), mc("Which opening is weakest?", "Um, I suppose I might say something.", [["Imagine a school with no trees.", "Strong."], ["Who would refuse clean air?", "Strong."]], o("Unsure.", "Weak."))),
    Q("shape", "reason", "r.end", mc("Why end with a call to action?", "listeners know what to do", [["so they fall asleep", "No."], ["to start again", "No."]], o("Do.", "Do.")), mc("Best ending?", "Join our clean-up this Friday!", [["That is all, I guess.", "Weak."], ["I forgot the rest.", "No."]], o("Act.", "Join."))),
    Q("deliver", "reason", "r.voice", mc("Why slow down on key ideas?", "so listeners catch them", [["to finish early", "No."], ["to hide them", "No."]], o("Catch.", "Catch.")), mc("Speaking to your shoes makes...", "it hard to hear and connect", [["a better speech", "No."], ["the room bigger", "No."]], o("Head down.", "Hard."))),
    Q("aim", "reason", "a.pick", ms("Which help you plan? Pick two.", ["know your audience", "know your purpose"], ["guess the weather", "count the chairs"], o("Plan.", "Two.")), ms("Which are purposes of a speech? Pick two.", ["to persuade", "to inform"], ["to boil water", "to measure rope"], o("Aims.", "Two."))),
    Q("tools", "reason", "t.pick", ms("Which are speaker tools? Pick two.", ["repetition", "rule of three"], ["stapler", "ruler"], o("Tools.", "Two.")), ms("Which use direct address? Pick two.", ["You can help today.", "Think about your family."], ["Rivers flow.", "It was Monday."], o("You.", "Two."))),
    Q("deliver", "reason", "d.pick", ms("Which help delivery? Pick two.", ["eye contact", "clear voice"], ["mumbling", "turning away"], o("Show.", "Two.")), ms("Which help nerves? Pick two.", ["deep breaths", "practice"], ["skipping sleep", "rushing"], o("Calm.", "Two."))),
    Q("aim", "apply", "a.tf", tf("A speech can be written before it is spoken.", true, o("Yes.", "Yes.")), tf("The audience never matters.", false, o("It does.", "No."))),
    Q("tools", "apply", "b.tf", tf("The rule of three is a speaking tool.", true, o("Yes.", "Yes.")), tf("Direct address means speaking about yourself only.", false, o("About you.", "No."))),
    Q("shape", "apply", "c.tf", tf("A speech usually has a beginning, middle and end.", true, o("Yes.", "Yes.")), tf("The conclusion should introduce a new topic.", false, o("Sum up.", "No."))),
    Q("aim", "apply", "d.st", st("Type the word for the people who listen.", ["audience"], o("aud...", "audience.")), st("Type the word for a talk to listeners.", ["speech"], o("sp...", "speech."))),
    Q("tools", "apply", "e.st", st("Type the word for saying it again.", ["repetition", "repeat"], o("rep...", "repetition.")), st("Type the pronoun used to speak to listeners.", ["you"], o("y...", "you."))),
    Q("deliver", "apply", "f.st", st("Type the word for a short silent stop.", ["pause"], o("pa...", "pause.")), st("Type the word for speaking speed.", ["pace"], o("p...", "pace."))),
    Q("shape", "apply", "g.fill", fill("Finish the order.", "Start with a {b1} and end with a call to {b2}.", [["hook", "hat", "hill"], ["action", "apple", "arrow"]], o("Shape.", "hook action.")), fill("Finish this.", "The middle gives {b1} clear {b2}.", [["three", "no", "a million"], ["points", "puddles", "pillows"]], o("Points.", "three points."))),
    Q("deliver", "apply", "h.fill", fill("Finish the advice.", "Speak {b1} and look at {b2}.", [["clearly", "sleepily", "secretly"], ["listeners", "lamps", "shoes"]], o("Deliver.", "clearly listeners.")), fill("Finish this advice.", "{b1} after a big idea, then carry {b2}.", [["Pause", "Run", "Hide"], ["on", "off", "up"]], o("Flow.", "Pause on."))),
    Q("tools", "apply", "i.match", mat("Match tool to example.", [["repetition", "we will, we will"], ["three", "clean, safe and green"], ["you", "you can help"]], o("Tools.", "Right pairs.")), mat("Match term to meaning.", [["audience", "listeners"], ["purpose", "reason"], ["pace", "speed"]], o("Words.", "Right pairs."))),
    Q("shape", "apply", "j.match", mat("Match part to job.", [["opening", "grab attention"], ["middle", "give points"], ["ending", "call to act"]], o("Parts.", "Right pairs.")), mat("Match delivery to effect.", [["pause", "time to think"], ["louder", "stress a word"], ["eye contact", "connect"]], o("Effects.", "Right pairs."))),
    Q("shape", "apply", "k.order", ord("Order a speech.", ["hook", "three points", "call to action"], o("Hook first.", "Right order.")), ord("Order preparing.", ["plan", "write", "practise"], o("Plan first.", "Right order."))),
    Q("deliver", "apply", "l.order", ord("Order on the day.", ["breathe", "look up", "begin speaking"], o("Calm first.", "Right order.")), ord("Order volume, quietest first.", ["whisper", "talking voice", "loud voice"], o("Quiet first.", "Right order."))),
    Q("deliver", "apply", "m.hot", hot("Tap the speaking tool.", [["🎤", "microphone", 25, 50], ["🥄", "spoon", 75, 50]], ["microphone"], { ...o("Voice.", "mic."), labels: true }), hot("Tap the eyes for contact.", [["👀", "eyes", 25, 50], ["👟", "shoes", 75, 50]], ["eyes"], { ...o("Look.", "eyes."), labels: true })),
    Q("aim", "apply", "n.hot", hot("Tap your listeners.", [["👥", "audience", 25, 50], ["🪑", "empty chair", 75, 50]], ["audience"], { ...o("People.", "audience."), labels: true }), hot("Tap the aim.", [["🎯", "purpose", 25, 50], ["🧦", "sock", 75, 50]], ["purpose"], { ...o("Aim.", "target."), labels: true })),
    Q("shape", "apply", "o.slider", sld("Hook, 3 points, ending. Slide parts.", { min: 0, max: 8, step: 1 }, 5, 0, o("1+3+1.", "5.")), sld("A 1 minute speech in seconds. Slide.", { min: 0, max: 120, step: 10 }, 60, 0, o("60.", "60."))),
    Q("deliver", "apply", "p.slider", sld("Practise 3 times a day for 2 days. Slide.", { min: 0, max: 10, step: 1 }, 6, 0, o("3×2.", "6.")), sld("2 minutes of speech, in seconds. Slide.", { min: 0, max: 200, step: 20 }, 120, 0, o("2×60.", "120."))),
  ],
})];
