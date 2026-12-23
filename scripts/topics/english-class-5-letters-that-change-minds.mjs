// Class 5 English topic 10: persuasive letters (England Year 5).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const layout = {
  id: "layout", kind: "learn", title: "Formal letter layout",
  words: { formal: "Polite and serious.", sender: "The person writing.", greeting: "The words that start a letter." },
  stops: [
    ["Who and where", "A **formal** letter starts with addresses and date.", "Then a **greeting** such as 'Dear Sir or Madam'.",
      [X("Letter shape", "classroom", ["Top", "Your address and the date.", [["📬", 70, 25]]], ["Greet", "Then the greeting line.", [["✉️", 40, 45]]], ["End", "Then your sign off.", [["✍️", 45, 70]]])],
      mc("Which greeting suits a letter to an unknown person?", "Dear Sir or Madam", [["Hiya mate", "Too casual."], ["Yo!", "Too casual."]], o("Polite.", "Sir or Madam."))],
    ["Sign off", "End with 'Yours faithfully' or 'Yours sincerely'.", "Use 'sincerely' when you know the name.",
      [E("A signature.", "✒️", "Your name.")],
      tf("Use 'Yours sincerely' when you began with a name.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Address and date", "Formal greeting", "Polite sign off"],
  mini: [
    mc("The person writing is the...", "sender", [["receiver", "Gets it."], ["stamp", "No."]], o("Writes.", "Sender.")),
    mc("After 'Dear Sir or Madam', end with...", "Yours faithfully", [["Yours sincerely", "Needs a name."], ["See ya", "Casual."]], o("Unknown.", "Faithfully.")),
    tf("Formal letters use polite language.", true, o("Yes.", "Yes.")),
  ],
};

const argue = {
  id: "argue", kind: "try", title: "Build the case",
  words: { purpose: "The reason for writing.", reason: "A statement that supports a view.", counter: "Answer an opposing view." },
  stops: [
    ["State your aim", "Say your **purpose** early.", "'I am writing to ask for a school garden.'",
      [X("Three reasons", "farm", ["One", "It helps learning.", [["📘", 30, 55]]], ["Two", "It grows food.", [["🥕", 55, 55]]], ["Three", "It brings pupils together.", [["🤝", 75, 55]]])],
      mc("Which states a clear purpose?", "I am writing to ask for a school garden.", [["Gardens are things.", "No aim."], ["Hello there.", "No aim."]], o("Ask.", "Aim."))],
    ["Answer doubts", "Think of what they may worry about.", "**Counter** it kindly with an answer.",
      [HANDS("Plan a letter with a grown-up.", "Reasons web", ["Paper", "Pencil"], ["Write your request in the middle.", "Add three reasons.", "Add one worry.", "Answer the worry."]), E("A balance.", "⚖️", "Both sides.")],
      tf("Answering worries can make a letter stronger.", true, o("Yes.", "Yes."))],
  ],
  sum: ["State the aim", "Give reasons", "Answer worries"],
  mini: [
    mc("The reason for writing is the...", "purpose", [["paragraph", "A block."], ["postcode", "No."]], o("Why.", "Purpose.")),
    mc("A sentence that supports your view is a...", "reason", [["rhyme", "No."], ["margin", "No."]], o("Support.", "Reason.")),
    tf("A letter with reasons persuades better.", true, o("Yes.", "Yes.")),
  ],
};

const tools = {
  id: "tools", kind: "play", title: "Persuasive tools",
  words: { "rhetorical question": "A question asked for effect.", modal: "A verb like could or should.", "rule of three": "Listing three items." },
  stops: [
    ["Questions that nudge", "A **rhetorical question** makes readers think.", "'Who would not love fresh mint?'",
      [X("Three tools", "classroom", ["Question", "Who would not love it?", [["❓", 30, 50]]], ["Three", "Healthy, fun and useful.", [["3️⃣", 55, 50]]], ["Should", "We should try.", [["💡", 75, 50]]]),
       GAME("Match persuasive tools.", "memory_match", "Tool pairs", "Find the matching pairs.", ["❓", "3️⃣", "💡", "📣", "📜", "✒️"])],
      mc("Which is a rhetorical question?", "Don't we all want clean air?", [["What time is it?", "Real question."], ["Where is my pen?", "Real question."]], o("No answer needed.", "Clean air."))],
    ["Gentle pushing", "**Modal** verbs soften or strengthen.", "'You could' is softer than 'you must'.",
      [E("A dial.", "🎚️", "How strong.")],
      tf("'Should' is a modal verb.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Ask to provoke thought", "Use three", "Choose modals"],
  mini: [
    mc("A list like 'clean, calm and green' uses the...", "rule of three", [["rule of ten", "No."], ["alphabet", "No."]], o("Three.", "Three.")),
    mc("Which modal is strongest?", "must", [["might", "Weak."], ["could", "Softer."]], o("Force.", "Must.")),
    tf("A rhetorical question expects an answer.", false, o("For effect.", "No.")),
  ],
};

const finish = {
  id: "finish", kind: "use", title: "Close and improve",
  words: { "call to action": "What you want the reader to do.", proofread: "Check for mistakes." },
  stops: [
    ["Ask clearly", "End with a **call to action**.", "'Please let us discuss this on Friday.'",
      [X("Finish well", "town", ["Ask", "Say what you want.", [["🙏", 40, 55]]], ["Thank", "Thank the reader.", [["💌", 65, 55]]])],
      mc("Which is a call to action?", "Please approve our garden plan.", [["Plants are green.", "Fact."], ["I like soil.", "Opinion."]], o("Ask.", "Approve."))],
    ["Check it", "**Proofread** for spelling and tone.", "A polite tone wins more support.",
      [P(1, "Careful checking improves a letter.", "A pen on a written letter."), P(2, "A letter is posted to the reader.", "A red postbox.")],
      tf("A rude letter is likely to persuade.", false, o("Stay polite.", "No."))],
  ],
  sum: ["Ask for action", "Say thank you", "Proofread"],
  mini: [
    mc("Checking for mistakes is to...", "proofread", [["post", "Send."], ["print only", "No."]], o("Check.", "Proofread.")),
    mc("What you want the reader to do is the...", "call to action", [["sign off", "End."], ["greeting", "Start."]], o("Do.", "Action.")),
    tf("Thanking the reader is polite.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "english-class-5-letters-that-change-minds", subject: "english", cls: 5, topic: 10, title: "Letters That Change Minds", unit: "Persuasive writing",
  summary: "Write a formal persuasive letter with reasons, counter-arguments and a clear call to action.",
  objectives: ["Lay out a formal letter", "Give reasons and answer worries", "Use persuasive tools", "End with a call to action"],
  can: ["I can set out a letter", "I can give reasons", "I can use persuasive tools", "I can proofread"],
  real: "Letters can ask councils and heads to make changes.",
  std: [NC("5W1", "Identify the audience for and purpose of the writing, selecting the appropriate form"), NC("5W5", "Ensure correct use of modal verbs and relative clauses")],
  warm: [mc("The statement being debated is the...", "motion", [["margin", "No."], ["minute", "No."]], o("Last topic.", "Motion.")), mc("Which word links a result?", "therefore", [["whilst", "Time."], ["although", "Contrast."]], o("So.", "Therefore.")), tf("Evidence makes a point stronger.", true, o("Yes.", "Yes."))],
  parts: [layout, argue, tools, finish],
  oak: { programme: "english-primary-year-5", units: ["school-uniform-persuasive-letter-writing"], lessons: ["writing-a-persuasive-letter"], words: ["formal", "modal", "proofread"],
    mis: [["Children may use casual chat in formal letters", ["q1", "q9"]], ["Children may give demands without reasons", ["q6", "q11"]], ["Children may mix up sincerely and faithfully", ["q14", "q18"]]] },
  clip: { title: "Iman's garden letter", caption: "Iman asks for a school garden.", backdrop: "farm", scenes: [
    ["Idea.", "Iman wants a school garden.", [["👧", 30, 55, "Iman"], ["🌱", 65, 60]]],
    ["Plan.", "She lists three reasons.", [["📝", 55, 55]]],
    ["Worry.", "She thinks about watering.", [["💧", 55, 45]]],
    ["Answer.", "A weekly rota solves it.", [["📅", 55, 45]]],
    ["Write.", "She writes politely.", [["✒️", 55, 55]]],
    ["Send.", "She gives it to the head.", [["✉️", 55, 55]]],
    ["Yes.", "The head says yes!", [["🌿", 45, 55], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("layout", "recall", "l.fact", mc("A polite, serious letter is...", "formal", [["informal", "Casual."], ["funny", "No."]], o("Polite.", "Formal.")), mc("'Dear Mrs Khan' is called the...", "greeting", [["sign off", "End."], ["postmark", "No."]], o("Start.", "Greeting."))),
    Q("argue", "recall", "a.fact", mc("Answering an opposing view is to...", "counter it", [["copy it", "No."], ["delete it", "No."]], o("Reply.", "Counter.")), mc("Why you write is your...", "purpose", [["posture", "Body."], ["pocket", "No."]], o("Why.", "Purpose."))),
    Q("tools", "recall", "t.fact", mc("A question asked for effect is...", "rhetorical", [["technical", "No."], ["historical", "Past."]], o("Effect.", "Rhetorical.")), mc("Words like 'could' and 'might' are...", "modal verbs", [["nouns", "Names."], ["prepositions", "Place."]], o("Possibility.", "Modals."))),
    Q("finish", "recall", "f.fact", mc("Looking for spelling mistakes is...", "proofreading", [["paragraphing", "Grouping."], ["predicting", "No."]], o("Check.", "Proofread.")), mc("The request at the end of a letter is the...", "call to action", [["address", "Top."], ["title", "No."]], o("Ask.", "Action."))),
    Q("layout", "recall", "l.fact2", mc("Where does your address usually go?", "top right", [["bottom middle", "No."], ["inside the stamp", "No."]], o("Top.", "Right.")), mc("The reader's name goes in the...", "greeting line", [["stamp", "No."], ["margin doodle", "No."]], o("Dear...", "Greeting."))),
    Q("layout", "reason", "r.tone", mc("Why use formal language to a head teacher?", "it shows respect and seriousness", [["it is quicker to write", "No."], ["it rhymes", "No."]], o("Respect.", "Respect.")), mc("Which fits a formal letter?", "I would be grateful if you could consider this.", [["Gimme a garden now!", "Rude."], ["Cool idea, yeah?", "Casual."]], o("Polite.", "Grateful."))),
    Q("layout", "reason", "r.sign", mc("Why 'faithfully' after 'Dear Sir or Madam'?", "you have not used a name", [["it is shorter", "No."], ["it is funny", "No."]], o("No name.", "No name.")), mc("You write 'Dear Mr Ali'. End with...", "Yours sincerely", [["Yours faithfully", "No name used."], ["Bye", "Casual."]], o("Name used.", "Sincerely."))),
    Q("argue", "reason", "r.reas", mc("Why give reasons?", "to help the reader agree", [["to fill paper", "No."], ["to confuse", "No."]], o("Persuade.", "Agree.")), mc("Which is the strongest reason?", "A survey shows 8 in 10 pupils want it.", [["I just want it.", "Opinion."], ["It is nice.", "Weak."]], o("Evidence.", "Survey."))),
    Q("argue", "reason", "r.worry", mc("Why mention a worry and answer it?", "it shows you have thought fairly", [["it weakens you", "Not if answered."], ["it ends the letter", "No."]], o("Fair.", "Thought.")), mc("Worry: 'Gardens need water.' Best answer?", "A rota of volunteers can water it.", [["Ignore it.", "Not an answer."], ["Water is wet.", "No."]], o("Solve.", "Rota."))),
    Q("tools", "reason", "r.rhet", mc("Why use a rhetorical question?", "it nudges the reader to think", [["it asks for a price", "No."], ["it replaces the address", "No."]], o("Think.", "Nudge.")), mc("Which uses the rule of three?", "Our garden will be calm, green and fun.", [["Our garden will be big.", "One."], ["Big and small.", "Two."]], o("Three.", "Calm, green, fun."))),
    Q("tools", "reason", "r.modal", mc("Why soften with 'could'?", "it sounds polite, not bossy", [["it is louder", "No."], ["it shows anger", "No."]], o("Soft.", "Polite.")), mc("Which is the most demanding?", "You must approve it.", [["You might approve it.", "Soft."], ["You could approve it.", "Soft."]], o("Must.", "Must."))),
    Q("finish", "reason", "f.pick", ms("Which make a good ending? Pick two.", ["a clear request", "a thank you"], ["an insult", "a joke about them"], o("Polite.", "Two.")), ms("Which should you proofread? Pick two.", ["spelling", "punctuation"], ["the colour of the chair", "lunch time"], o("Errors.", "Two."))),
    Q("layout", "reason", "l.pick", ms("Which belong in a formal letter? Pick two.", ["date", "greeting"], ["emoji hearts", "slang"], o("Formal.", "Two.")), ms("Which are polite sign offs? Pick two.", ["Yours faithfully", "Yours sincerely"], ["Later!", "Whatever"], o("Formal.", "Two."))),
    Q("tools", "reason", "t.pick", ms("Which are persuasive tools? Pick two.", ["rule of three", "rhetorical question"], ["page number", "staple"], o("Tools.", "Two.")), ms("Which are modal verbs? Pick two.", ["should", "may"], ["run", "happy"], o("Possibility.", "Two."))),
    Q("layout", "apply", "a.tf", tf("A formal letter includes the date.", true, o("Yes.", "Yes.")), tf("'Hiya!' suits a letter to the council.", false, o("Too casual.", "No."))),
    Q("argue", "apply", "b.tf", tf("A purpose tells why you are writing.", true, o("Yes.", "Yes.")), tf("Reasons are not needed if you shout.", false, o("Needed.", "No."))),
    Q("finish", "apply", "c.tf", tf("A call to action says what to do next.", true, o("Yes.", "Yes.")), tf("Proofreading means writing a new topic.", false, o("Check.", "No."))),
    Q("layout", "apply", "d.st", st("Type the sign off after a name: Yours s...", ["sincerely"], o("sin...", "sincerely.")), st("Type the sign off after 'Sir or Madam': Yours f...", ["faithfully"], o("faith...", "faithfully."))),
    Q("tools", "apply", "e.st", st("Type the strongest modal: m...", ["must"], o("mu...", "must.")), st("Type a modal for possibility: c...", ["could"], o("co...", "could."))),
    Q("finish", "apply", "f.st", st("Type the word for checking errors.", ["proofread", "proofreading"], o("pro...", "proofread.")), st("Type the word for why you write.", ["purpose"], o("pur...", "purpose."))),
    Q("argue", "apply", "g.fill", fill("Finish the aim line.", "I am {b1} to ask {b2} a garden.", [["writing", "shouting", "drawing"], ["for", "under", "with"]], o("Formal.", "writing, for.")), fill("Finish the worry line.", "Some may say it needs {b1}; however, we can {b2}.", [["water", "music", "salt"], ["help", "hide", "hurry"]], o("Counter.", "water, help."))),
    Q("tools", "apply", "h.fill", fill("Finish the question.", "Who would not {b1} fresh {b2}?", [["love", "lose", "lift"], ["mint", "mud", "noise"]], o("Nudge.", "love, mint.")), fill("Finish the list.", "Our plan is {b1}, fair and {b2}.", [["safe", "slow", "sleepy"], ["useful", "noisy", "dull"]], o("Three.", "safe, useful."))),
    Q("layout", "apply", "i.match", mat("Match the part to place.", [["address", "top"], ["greeting", "before the body"], ["sign off", "end"]], o("Order.", "Right pairs.")), mat("Match the phrase.", [["Dear Sir or Madam", "unknown person"], ["Dear Ms Shah", "known name"], ["Hi Sam", "friend"]], o("Tone.", "Right pairs."))),
    Q("tools", "apply", "j.match", mat("Match tool to example.", [["question", "Don't you agree?"], ["three", "clean, safe and fun"], ["modal", "we should"]], o("Tools.", "Right pairs.")), mat("Match word to meaning.", [["purpose", "why you write"], ["reason", "support"], ["counter", "answer a worry"]], o("Words.", "Right pairs."))),
    Q("layout", "apply", "k.order", ord("Order a letter.", ["address", "greeting", "sign off"], o("Top first.", "Right order.")), ord("Order the body.", ["state aim", "give reasons", "ask for action"], o("Aim first.", "Right order."))),
    Q("finish", "apply", "l.order", ord("Order finishing steps.", ["write", "proofread", "send"], o("Write first.", "Right order.")), ord("Order modals from softest to strongest.", ["might", "should", "must"], o("Soft first.", "Right order."))),
    Q("layout", "apply", "m.hot", hot("Tap the letter.", [["✉️", "letter", 25, 50], ["📱", "text", 75, 50]], ["letter"], { ...o("Formal.", "letter."), labels: true }), hot("Tap the pen for signing.", [["🖊️", "pen", 25, 50], ["🥄", "spoon", 75, 50]], ["pen"], { ...o("Sign.", "pen."), labels: true })),
    Q("argue", "apply", "n.hot", hot("Tap the stronger support.", [["📊", "survey", 25, 50], ["🤷", "guess", 75, 50]], ["survey"], { ...o("Evidence.", "survey."), labels: true }), hot("Tap the polite tone.", [["🙂", "polite", 25, 50], ["😠", "rude", 75, 50]], ["polite"], { ...o("Kind.", "polite."), labels: true })),
    Q("argue", "apply", "o.slider", sld("Your letter has 3 reasons and 1 worry. Slide points.", { min: 0, max: 8, step: 1 }, 4, 0, o("3+1.", "4.")), sld("8 in 10 pupils agree. How many disagree out of 10?", { min: 0, max: 10, step: 1 }, 2, 0, o("10−8.", "2."))),
    Q("layout", "apply", "p.slider", sld("Parts: address, date, greeting, body, sign off. Slide.", { min: 0, max: 8, step: 1 }, 5, 0, o("Count.", "5.")), sld("Body has 3 paragraphs. Add an introduction. Slide.", { min: 0, max: 8, step: 1 }, 4, 0, o("3+1.", "4."))),
  ],
})];
