// Class 5 Data & AI topic 11: asking AI well and checking answers.
import { topic, P, Q, o, X, E, HANDS, GAME, CSTA, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const prompt = {
  id: "prompt", kind: "learn", title: "Clear requests",
  words: { prompt: "What you type to ask an AI.", specific: "Clear and detailed." },
  stops: [
    ["What is a prompt?", "A **prompt** is your request.", "The clearer it is, the better.",
      [X("Ask", "home", ["Vague", "Tell me stuff.", [["❓", 30, 50]]], ["Clear", "Explain volcanoes to a ten year old.", [["🌋", 70, 50]]])],
      mc("A prompt is...", "what you ask the AI", [["a type of screen", "No."], ["a kind of robot arm", "No."]], o("Request.", "Ask."))],
    ["Be specific", "Be **specific**: topic, audience and length.", "'Five facts about bees for Class 5.'",
      [E("A target.", "🎯", "Aim.")],
      mc("Which prompt is most specific?", "Give me five facts about bees for Class 5.", [["Bees.", "Vague."], ["Write something.", "Vague."]], o("Details.", "Five facts."))],
  ],
  sum: ["Prompt is your request", "Say who and what", "Say how long"],
  mini: [
    mc("Clear and detailed is...", "specific", [["secret", "No."], ["silly", "No."]], o("Detail.", "Specific.")),
    mc("What should a prompt usually include?", "the task and audience", [["your password", "Never."], ["your address", "Never."]], o("Task.", "Task.")),
    tf("Vague prompts often give vague answers.", true, o("Yes.", "Yes.")),
  ],
};

const follow = {
  id: "follow", kind: "try", title: "Improve the answer",
  words: { "follow-up": "Another request to improve the answer.", context: "Background that helps understanding." },
  stops: [
    ["Ask again", "Use a **follow-up**: 'simpler, please'.", "Good users refine.",
      [X("Refine", "classroom", ["One", "First answer is long.", [["📜", 30, 55]]], ["Two", "Ask for short bullets.", [["📝", 70, 55]]])],
      mc("What is a good follow-up?", "Please make it shorter and simpler.", [["Do nothing.", "No change."], ["Close your eyes.", "No."]], o("Refine.", "Shorter."))],
    ["Give context", "Add **context**: who and why.", "'I am revising for a test.'",
      [HANDS("Practise with a grown-up.", "Upgrade a prompt", ["Paper", "Pencil"], ["Write a vague request.", "Add who it is for.", "Add how long.", "Compare the two."]), E("A ladder.", "🪜", "Improve.")],
      tf("Context helps the answer fit your need.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Refine with follow-ups", "Add context", "Compare results"],
  mini: [
    mc("Another request to improve an answer is a...", "follow-up", [["footnote", "Note."], ["format", "No."]], o("Again.", "Follow-up.")),
    mc("Background that helps is...", "context", [["contest", "Game."], ["content", "No."]], o("Background.", "Context.")),
    tf("You must accept the first answer.", false, o("Refine.", "No.")),
  ],
};

const check = {
  id: "check", kind: "play", title: "Check the facts",
  words: { verify: "Check that something is true.", source: "Where information comes from.", hallucination: "When AI states something false as if true." },
  stops: [
    ["AI can be wrong", "AI may give a **hallucination**.", "It sounds sure but is wrong.",
      [X("Wrong but sure", "lab", ["Claim", "A made-up date.", [["📅", 35, 55]]], ["Check", "A book disagrees.", [["📘", 65, 55]]]),
       GAME("Match the checking tools.", "memory_match", "Check pairs", "Find the matching pairs.", ["🔍", "📘", "👩‍🏫", "🤖", "✅", "❌"])],
      mc("A confident AI answer is...", "not always correct", [["always correct", "No."], ["always wrong", "No."]], o("Check.", "Not always."))],
    ["Verify", "**Verify** with a trusted **source**.", "Use two if it matters.",
      [E("Two books.", "📚", "Compare.")],
      tf("Checking two sources helps.", true, o("Yes.", "Yes."))],
  ],
  sum: ["AI can invent", "Verify facts", "Use trusted sources"],
  mini: [
    mc("Checking that something is true is to...", "verify", [["vote", "Choose."], ["vanish", "No."]], o("Check.", "Verify.")),
    mc("A false answer stated as fact is a...", "hallucination", [["holiday", "No."], ["headline only", "No."]], o("Invented.", "Hallucination.")),
    tf("A trusted book can help check AI answers.", true, o("Yes.", "Yes.")),
  ],
};

const safe = {
  id: "safe", kind: "use", title: "Stay safe and honest",
  words: { "personal information": "Details that identify you.", credit: "Saying who or what helped." },
  stops: [
    ["Keep private", "Never type **personal information**.", "No names, addresses or passwords.",
      [X("Locked", "home", ["Private", "Keep details safe.", [["🔒", 50, 50]]], ["Ask", "Ask a grown-up first.", [["👨‍👩‍👧", 80, 55]]])],
      mc("Which should you never type into an AI tool?", "your home address", [["a question about frogs", "Fine."], ["a maths idea", "Fine."]], o("Private.", "Address."))],
    ["Honest work", "Give **credit** when AI helped.", "Learn, do not just copy.",
      [P(1, "Books help us check what AI says.", "Library books."), P(2, "Grown-ups can help us use tools safely.", "A parent helping at a laptop."), E("A ribbon.", "🎗️", "Honest.")],
      tf("Copying an AI answer as your own is honest.", false, o("Not honest.", "No."))],
  ],
  sum: ["Keep details private", "Ask before using", "Give credit"],
  mini: [
    mc("Details that identify you are...", "personal information", [["public art", "No."], ["plain numbers", "No."]], o("About you.", "Personal.")),
    mc("Saying who helped is giving...", "credit", [["cash", "No."], ["a code", "No."]], o("Say.", "Credit.")),
    tf("Ask a grown-up before using a new app.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "data-ai-class-5-asking-ai-well", subject: "data-ai", cls: 5, topic: 11, title: "Asking AI Well and Checking", unit: "Artificial Intelligence",
  summary: "Write clear prompts, refine answers, check facts and stay safe and honest.",
  objectives: ["Write specific prompts", "Refine with follow-ups", "Verify answers", "Protect private details"],
  can: ["I can write a clear prompt", "I can improve an answer", "I can check facts", "I can stay safe"],
  real: "Many apps let you ask questions in words.",
  std: [CSTA("2-IC-20", "Compare tradeoffs associated with computing technologies that affect people's everyday activities"), CSTA("2-IC-23", "Describe tradeoffs between allowing information to be public and keeping information private and secure")],
  warm: [mc("A question that is true or false in a program is a...", "condition", [["colour", "No."], ["picture", "No."]], o("Test.", "Condition.")), mc("Unfair leaning in results is...", "bias", [["byte", "Unit."], ["beta", "No."]], o("Tilt.", "Bias.")), tf("An AI can make mistakes.", true, o("Yes.", "Yes."))],
  parts: [prompt, follow, check, safe],
  oak: { programme: "computing-primary-year-5", units: ["ai-and-safety"], lessons: ["using-ai-responsibly"], words: ["prompt", "verify", "source"],
    mis: [["Children may treat AI as a search engine that is always right", ["q7", "q9"]], ["Children may type private details", ["q14", "q20"]], ["Children may copy answers without credit", ["q11", "q16"]]] },
  clip: { title: "Hana checks the facts", caption: "Hana asks, then checks.", backdrop: "classroom", scenes: [
    ["Ask.", "Hana asks about planets.", [["👧", 30, 55, "Hana"], ["💻", 65, 55]]],
    ["Vague.", "The answer is too long.", [["📜", 55, 45]]],
    ["Refine.", "She asks for five facts.", [["📝", 55, 55]]],
    ["Odd.", "One fact looks strange.", [["🤔", 55, 45]]],
    ["Book.", "She checks a science book.", [["📘", 55, 55]]],
    ["Fix.", "The fact was wrong.", [["❌", 55, 45]]],
    ["Credit.", "She notes what helped.", [["✅", 45, 40], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("prompt", "recall", "p.fact", mc("What you type to ask an AI is a...", "prompt", [["password", "Secret."], ["prize", "No."]], o("Request.", "Prompt.")), mc("Clear and detailed means...", "specific", [["slow", "No."], ["silent", "No."]], o("Detail.", "Specific."))),
    Q("follow", "recall", "f.fact", mc("Asking again to improve is a...", "follow-up", [["fallback only", "No."], ["footer", "No."]], o("Again.", "Follow-up.")), mc("Information about who or why you need it is...", "context", [["concrete", "No."], ["contact", "No."]], o("Background.", "Context."))),
    Q("check", "recall", "c.fact", mc("To check something is true is to...", "verify", [["visit", "No."], ["vanish", "No."]], o("Check.", "Verify.")), mc("When AI invents a false fact, it is called...", "a hallucination", [["a highlight", "No."], ["a heading", "No."]], o("Made up.", "Hallucination."))),
    Q("safe", "recall", "s.fact", mc("Your password is an example of...", "personal information", [["public knowledge", "No."], ["a fact about planets", "No."]], o("Private.", "Personal.")), mc("Saying an AI tool helped is giving...", "credit", [["comfort", "No."], ["copies", "No."]], o("Honest.", "Credit."))),
    Q("prompt", "recall", "p.fact2", mc("Which detail tells the AI who it is for?", "audience", [["battery", "Device."], ["keyboard", "Device."]], o("Who.", "Audience.")), mc("Saying 'in 50 words' sets the...", "length", [["colour", "No."], ["font sound", "No."]], o("Size.", "Length."))),
    Q("prompt", "reason", "r.clear", mc("Why add the audience to a prompt?", "so the level fits them", [["so it prints faster", "No."], ["so it becomes secret", "No."]], o("Level.", "Fit.")), mc("Which gets better help for a test?", "Quiz me on fractions, Class 5 level.", [["Do maths.", "Vague."], ["Stuff please.", "Vague."]], o("Details.", "Quiz."))),
    Q("follow", "reason", "r.refine", mc("The answer is too hard. Best next step?", "ask for simpler words", [["give up", "No."], ["copy it anyway", "No."]], o("Refine.", "Simpler.")), mc("The answer is too long. Ask...", "Summarise in three bullet points.", [["Make it much longer.", "Wrong way."], ["Say nothing.", "No."]], o("Short.", "Bullets."))),
    Q("follow", "reason", "r.ctx", mc("Why give context?", "the tool cannot know your situation", [["it loves stories", "No."], ["it needs your address", "No."]], o("Unknown.", "Situation.")), mc("'I am 10 and revising plants.' This is...", "context", [["a password", "No."], ["an answer", "No."]], o("Background.", "Context."))),
    Q("check", "reason", "r.sure", mc("Why can a confident answer mislead?", "confidence is not proof", [["loud words are true", "No."], ["all answers are checked", "No."]], o("Proof.", "Not proof.")), mc("AI gives a date for a battle. What next?", "check a trusted source", [["put it in the exam at once", "Risky."], ["assume it is right", "Risky."]], o("Verify.", "Check."))),
    Q("check", "reason", "r.two", mc("Why use two sources for important facts?", "one might be mistaken", [["two look nicer", "No."], ["it uses more power", "No."]], o("Doubt.", "Mistaken.")), mc("Which is the best source for a science fact?", "a school textbook", [["a random comment", "No."], ["a rumour", "No."]], o("Trusted.", "Textbook."))),
    Q("safe", "reason", "r.priv", mc("Why not type your address?", "it could be stored or misused", [["it makes replies slow", "No."], ["it is too long", "No."]], o("Risk.", "Stored.")), mc("A tool asks for your school and birthday. You should...", "ask a grown-up first", [["type it all", "No."], ["make it public", "No."]], o("Safe.", "Ask."))),
    Q("prompt", "reason", "p.pick", ms("Which improve a prompt? Pick two.", ["name the topic", "say the audience"], ["add your password", "leave it blank"], o("Details.", "Two.")), ms("Which are good prompts? Pick two.", ["Explain rain to a child in five lines.", "Give 3 examples of verbs."], ["Things.", "Do it."], o("Clear.", "Two."))),
    Q("follow", "reason", "f.pick", ms("Which are follow-ups? Pick two.", ["make it shorter", "give an example"], ["switch off the lamp", "eat lunch"], o("Refine.", "Two.")), ms("Which count as context? Pick two.", ["I am a beginner", "it is for a poster"], ["the sky", "a sandwich"], o("Background.", "Two."))),
    Q("check", "reason", "c.pick", ms("Which help verify facts? Pick two.", ["a textbook", "a trusted adult"], ["a rumour", "a guess"], o("Trusted.", "Two.")), ms("Which are warning signs to check? Pick two.", ["odd dates", "no source given"], ["clear simple maths you know", "your own name"], o("Check.", "Two."))),
    Q("prompt", "apply", "a.tf", tf("A prompt can ask for a list.", true, o("Yes.", "Yes.")), tf("A longer vague prompt is always best.", false, o("Specific.", "No."))),
    Q("check", "apply", "b.tf", tf("An AI may make up a book title.", true, o("Yes.", "Yes.")), tf("Every AI answer is checked by a scientist.", false, o("Not so.", "No."))),
    Q("safe", "apply", "c.tf", tf("Passwords should stay secret.", true, o("Yes.", "Yes.")), tf("It is fine to share a friend's phone number.", false, o("Private.", "No."))),
    Q("prompt", "apply", "d.st", st("Type the word for what you ask an AI.", ["prompt"], o("pro...", "prompt.")), st("Type the word for clear and detailed.", ["specific"], o("spec...", "specific."))),
    Q("check", "apply", "e.st", st("Type the word for checking truth.", ["verify"], o("ver...", "verify.")), st("Type the word for where information comes from.", ["source"], o("sou...", "source."))),
    Q("safe", "apply", "f.st", st("Type the word for saying who helped.", ["credit"], o("cre...", "credit.")), st("Type a secret you must not share: pass...", ["password"], o("pass...", "password."))),
    Q("prompt", "apply", "g.fill", fill("Finish the prompt.", "Give me {b1} facts about {b2} for Class 5.", [["five", "zero", "a million"], ["bees", "nothing", "socks"]], o("Specific.", "five bees.")), fill("Finish the advice.", "Say the {b1} and the {b2}.", [["topic", "tooth", "tent"], ["audience", "alarm", "acorn"]], o("Details.", "topic audience."))),
    Q("check", "apply", "h.fill", fill("Finish the check.", "{b1} facts with a trusted {b2}.", [["Verify", "Vanish", "Vote"], ["source", "sauce", "sofa"]], o("Check.", "Verify source.")), fill("Finish the warning.", "AI can sound {b1} but be {b2}.", [["sure", "sleepy", "shy"], ["wrong", "wet", "warm"]], o("Care.", "sure wrong."))),
    Q("follow", "apply", "i.match", mat("Match problem to follow-up.", [["too long", "make it shorter"], ["too hard", "use simpler words"], ["unclear", "give an example"]], o("Refine.", "Right pairs.")), mat("Match term to meaning.", [["prompt", "your request"], ["context", "background"], ["follow-up", "next request"]], o("Words.", "Right pairs."))),
    Q("safe", "apply", "j.match", mat("Match to safe or unsafe.", [["asking about space", "safe"], ["typing a password", "unsafe"], ["sharing your address", "private info"]], o("Safety.", "Right pairs.")), mat("Match action to value.", [["say AI helped", "honest"], ["check facts", "careful"], ["ask a grown-up", "safe"]], o("Values.", "Right pairs."))),
    Q("follow", "apply", "k.order", ord("Order using AI well.", ["write a prompt", "read the answer", "ask a follow-up"], o("Ask first.", "Right order.")), ord("Order prompts from vaguest to clearest.", ["animals", "facts about cats", "three facts about cats for Class 5"], o("Vague first.", "Right order."))),
    Q("check", "apply", "l.order", ord("Order checking a claim.", ["notice the claim", "find a source", "compare them"], o("Notice first.", "Right order.")), ord("Order finishing work.", ["check facts", "write in your own words", "give credit"], o("Check first.", "Right order."))),
    Q("check", "apply", "m.hot", hot("Tap the trusted source.", [["📘", "textbook", 25, 50], ["🗯️", "rumour", 75, 50]], ["textbook"], { ...o("Trusted.", "textbook."), labels: true }), hot("Tap the check tool.", [["🔍", "magnifier", 25, 50], ["🍩", "donut", 75, 50]], ["magnifier"], { ...o("Look.", "magnifier."), labels: true })),
    Q("safe", "apply", "n.hot", hot("Tap what keeps details safe.", [["🔒", "lock", 25, 50], ["📣", "loudspeaker", 75, 50]], ["lock"], { ...o("Private.", "lock."), labels: true }), hot("Tap who to ask before a new app.", [["👨‍👩‍👧", "family", 25, 50], ["🐟", "fish", 75, 50]], ["family"], { ...o("Ask.", "family."), labels: true })),
    Q("prompt", "apply", "o.slider", sld("Ask for 4 facts, then 3 more. Slide facts.", { min: 0, max: 10, step: 1 }, 7, 0, o("4+3.", "7.")), sld("A 100-word answer, you want half. Slide words.", { min: 0, max: 100, step: 10 }, 50, 0, o("Half.", "50."))),
    Q("check", "apply", "p.slider", sld("You checked 6 facts; 1 was wrong. Slide right ones.", { min: 0, max: 8, step: 1 }, 5, 0, o("6−1.", "5.")), sld("Out of 10 facts, 2 were wrong. Slide right.", { min: 0, max: 10, step: 1 }, 8, 0, o("10−2.", "8."))),
  ],
})];
