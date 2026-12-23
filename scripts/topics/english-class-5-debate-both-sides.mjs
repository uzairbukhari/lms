// Class 5 English topic 9: debating both sides (England Year 5).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const motion = {
  id: "motion", kind: "learn", title: "The motion",
  words: { motion: "The statement a debate is about.", proposition: "The side that agrees with the motion.", opposition: "The side that disagrees with the motion." },
  stops: [
    ["One statement, two sides", "A debate starts with a **motion**.", "For example: 'School uniform should be worn every day.'",
      [X("Two teams", "classroom", ["Motion", "One statement is chosen.", [["📜", 50, 35]]], ["Sides", "One team agrees, the other disagrees.", [["🙋", 30, 65], ["🙅", 70, 65]]])],
      mc("Which side agrees with the motion?", "the proposition", [["the opposition", "Disagrees."], ["the audience", "Listens."]], o("Pro.", "Proposition."))],
    ["Fair sides", "The **opposition** argues against it.", "Good debaters can argue either side fairly.",
      [P(1, "A debate gives each side a turn.", "People talking in a meeting.")],
      tf("Good debaters can understand both sides.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Motion is the statement", "Proposition agrees", "Opposition disagrees"],
  mini: [
    mc("The statement being argued is the...", "motion", [["minute", "No."], ["margin", "No."]], o("Move.", "Motion.")),
    mc("The side against the motion is the...", "opposition", [["proposition", "For."], ["chair", "Runs it."]], o("Against.", "Opposition.")),
    tf("A motion can be agreed with or argued against.", true, o("Yes.", "Yes.")),
  ],
};

const build = {
  id: "build", kind: "try", title: "Build an argument",
  words: { point: "The main idea of an argument.", evidence: "A fact or example that supports a point.", explain: "Show why the evidence matters." },
  stops: [
    ["Point, evidence, explain", "A **point** needs **evidence**.", "Then **explain** why it matters.",
      [X("Three steps", "classroom", ["Point", "Uniform saves time.", [["💡", 30, 40]]], ["Evidence", "No choosing clothes each morning.", [["⏰", 50, 55]]], ["Explain", "So mornings are calmer.", [["😌", 70, 40]]]),
       HANDS("Practise with a family member.", "Build a case", ["Paper", "Pencil"], ["Choose a motion.", "Write one point each side.", "Add one example to each.", "Say why it matters."])],
      mc("Which is evidence?", "Our school survey found 6 in 10 save time.", [["I just like it.", "Opinion."], ["It is obvious.", "No support."]], o("Fact.", "Survey."))],
    ["Words that link", "Use linking words.", "Firstly, moreover, therefore, on the other hand.",
      [E("A chain link.", "🔗", "Connect ideas.")],
      tf("'Therefore' shows a result.", true, o("Yes.", "Yes."))],
  ],
  sum: ["State your point", "Back it up", "Explain why"],
  mini: [
    mc("A fact supporting a point is...", "evidence", [["a title", "No."], ["a joke", "No."]], o("Support.", "Evidence.")),
    mc("Which links a contrasting view?", "on the other hand", [["for example", "Illustrates."], ["firstly", "Orders."]], o("Other side.", "Other hand.")),
    tf("A point without support is weak.", true, o("Yes.", "Yes.")),
  ],
};

const rebut = {
  id: "rebut", kind: "play", title: "Answering back",
  words: { rebuttal: "A reply that answers the other side's point.", counter: "Argue against a point." },
  stops: [
    ["Listen first", "A **rebuttal** answers their point.", "Repeat it, then **counter** it politely.",
      [X("Tennis of ideas", "classroom", ["Their point", "Uniform stops choice.", [["🗣️", 30, 55]]], ["Your reply", "Choice still happens after school.", [["🗣️", 70, 55]]]),
       GAME("Match debate words.", "memory_match", "Debate pairs", "Find the matching pairs.", ["📜", "🙋", "🙅", "🔗", "👂", "🤝"])],
      mc("What should a rebuttal do first?", "show you heard their point", [["insult the speaker", "Never."], ["ignore them", "No."]], o("Listen.", "Heard."))],
    ["Kind disagreement", "Attack ideas, not people.", "Say: 'I understand, however...'",
      [E("Shaking hands.", "🤝", "Respect.")],
      tf("Debaters should speak politely.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Listen carefully", "Answer the point", "Stay respectful"],
  mini: [
    mc("A reply to the other side is a...", "rebuttal", [["refund", "Money."], ["recipe", "Cooking."]], o("Reply.", "Rebuttal.")),
    mc("Which is respectful?", "I see your point, however...", [["That is silly.", "Rude."], ["Stop talking.", "Rude."]], o("Polite.", "I see.")),
    tf("Interrupting helps a debate.", false, o("Wait your turn.", "No.")),
  ],
};

const close = {
  id: "close", kind: "use", title: "Close and judge",
  words: { summary: "A short restatement of the main points.", judge: "Decide which argument was stronger." },
  stops: [
    ["Finish strongly", "End with a **summary**.", "Restate your best points and ask for support.",
      [X("The last word", "classroom", ["Points", "Gather your two best points.", [["✅", 40, 45], ["✅", 60, 45]]], ["Ask", "Invite the audience to agree.", [["🗳️", 50, 60]]])],
      mc("A summary should...", "repeat the main points briefly", [["add new long stories", "Save those."], ["attack a person", "No."]], o("Brief.", "Main points."))],
    ["Listen and decide", "A **judge** looks at reasons.", "Not who is loudest.",
      [P(2, "Listeners weigh both arguments.", "An audience listening."), E("Balance scale.", "⚖️", "Weigh reasons.")],
      tf("The loudest speaker always wins.", false, o("Reasons win.", "No."))],
  ],
  sum: ["Sum up points", "Ask for support", "Judge by reasons"],
  mini: [
    mc("The last part of a speech is usually the...", "summary", [["menu", "No."], ["motion", "Start."]], o("End.", "Summary.")),
    mc("A fair judge looks for...", "strong reasons and evidence", [["the loudest voice", "No."], ["their friend", "Unfair."]], o("Reasons.", "Evidence.")),
    tf("New big points belong in the summary.", false, o("Not there.", "No.")),
  ],
};

export const topics = [topic({
  slug: "english-class-5-debate-both-sides", subject: "english", cls: 5, topic: 9, title: "Debate: Both Sides", unit: "Spoken argument",
  summary: "Argue a motion fairly with points, evidence, rebuttals and a clear summary.",
  objectives: ["Understand a motion", "Support points with evidence", "Rebut politely", "Sum up and judge fairly"],
  can: ["I can argue either side", "I can use evidence", "I can rebut politely", "I can summarise"],
  real: "Debating helps you listen, think and disagree kindly.",
  std: [NC("5SL1", "Use spoken language to argue, debate and give well-structured descriptions and justifications"), NC("5SL2", "Listen and respond appropriately to adults and peers")],
  warm: [mc("Which is an opinion?", "Cats are the best pets.", [["Water boils when heated.", "Fact."], ["A week has 7 days.", "Fact."]], o("Feel.", "Best.")), mc("Which linking word shows cause?", "because", [["or", "Choice."], ["but", "Contrast."]], o("Reason.", "Because.")), tf("Good listeners wait their turn.", true, o("Yes.", "Yes."))],
  parts: [motion, build, rebut, close],
  oak: { programme: "english-primary-year-5", units: ["introduction-to-debate"], lessons: ["structuring-a-debate-speech", "rebutting-arguments"], words: ["motion", "rebuttal", "evidence"],
    mis: [["Children may think opinions alone are enough", ["q6", "q11"]], ["Children may think debating means arguing angrily", ["q8", "q14"]], ["Children may think only their own side matters", ["q1", "q23"]]] },
  clip: { title: "The library motion", caption: "Sara and Bilal debate a library rule.", backdrop: "classroom", scenes: [
    ["Motion.", "The class votes on longer library time.", [["📚", 50, 45]]],
    ["For.", "Sara argues for it.", [["👧", 30, 55, "Sara"]]],
    ["Evidence.", "She shows borrowing figures.", [["📈", 55, 45]]],
    ["Against.", "Bilal says lunch is too short.", [["👦", 70, 55, "Bilal"]]],
    ["Reply.", "Sara answers him kindly.", [["🤝", 50, 55]]],
    ["Sum.", "Both sum up clearly.", [["✅", 50, 45]]],
    ["Vote.", "The class weighs the reasons.", [["⚖️", 50, 55]]],
  ] },
  quiz: [
    Q("motion", "recall", "m.fact", mc("The statement that is debated is the...", "motion", [["topicless", "No."], ["question mark", "No."]], o("Statement.", "Motion.")), mc("The team that agrees is called the...", "proposition", [["opposition", "Against."], ["jury", "Judges."]], o("Pro.", "Proposition."))),
    Q("build", "recall", "b.fact", mc("Proof or examples used for support are called...", "evidence", [["excuses", "No."], ["endings", "No."]], o("Proof.", "Evidence.")), mc("After the evidence, a speaker should...", "explain why it matters", [["stop speaking", "No."], ["change the motion", "No."]], o("Why.", "Explain."))),
    Q("rebut", "recall", "r.fact", mc("Answering the other side is called a...", "rebuttal", [["rehearsal", "Practice."], ["recipe", "Cooking."]], o("Reply.", "Rebuttal.")), mc("To argue against a point is to...", "counter it", [["copy it", "No."], ["cancel the debate", "No."]], o("Against.", "Counter."))),
    Q("close", "recall", "c.fact", mc("Restating main points at the end is a...", "summary", [["subtitle", "No."], ["sentence starter", "No."]], o("End.", "Summary.")), mc("Deciding which side argued better is to...", "judge", [["jog", "Run."], ["jot", "Note."]], o("Decide.", "Judge."))),
    Q("motion", "recall", "m.fact2", mc("Which is a good motion?", "Schools should plant more trees.", [["Blue.", "Not a statement."], ["What is for lunch?", "Question."]], o("Statement.", "Trees.")), mc("Which word means 'for the motion'?", "support", [["refuse", "Against."], ["ignore", "No."]], o("For.", "Support."))),
    Q("build", "reason", "r.opin", mc("Why is 'I like it' weak alone?", "it gives no evidence", [["it is too long", "No."], ["it is a question", "No."]], o("Proof.", "No support.")), mc("Why add evidence to a point?", "it helps listeners trust it", [["it makes noise", "No."], ["it hides the point", "No."]], o("Trust.", "Support."))),
    Q("build", "reason", "r.link", mc("Why use linking words?", "to show how ideas connect", [["to fill silence", "No."], ["to confuse", "No."]], o("Join.", "Connect.")), mc("Which shows a result?", "therefore", [["firstly", "Order."], ["although", "Contrast."]], o("So.", "Therefore."))),
    Q("rebut", "reason", "r.listen", mc("Why listen carefully before replying?", "so your answer fits their point", [["to copy them", "No."], ["to leave early", "No."]], o("Fit.", "Answer.")), mc("Which rebuttal is best?", "You said cost, but shared books cut cost.", [["Whatever.", "Not an answer."], ["You are wrong.", "No reason."]], o("Reason.", "Cost answer."))),
    Q("rebut", "reason", "r.kind", mc("Why attack ideas, not people?", "it keeps the debate fair", [["it is faster", "No."], ["it wins prizes", "No."]], o("Fair.", "Respect.")), mc("Which opening is polite?", "That is a good point, however...", [["Nonsense!", "Rude."], ["Be quiet.", "Rude."]], o("Respect.", "Polite."))),
    Q("close", "reason", "r.sum", mc("Why keep the summary short?", "so the key points are remembered", [["so no one listens", "No."], ["so it rhymes", "No."]], o("Memory.", "Key points.")), mc("Why ask the audience to agree?", "it shows what you want from them", [["it ends the school day", "No."], ["it replaces evidence", "No."]], o("Call.", "Action."))),
    Q("motion", "reason", "r.both", mc("Why practise arguing the side you dislike?", "it helps you understand others", [["you must always win", "No."], ["it wastes time", "No."]], o("Empathy.", "Understand.")), mc("Which makes a debate fair?", "equal speaking time", [["louder side gets more", "No."], ["only one side speaks", "No."]], o("Equal.", "Time."))),
    Q("motion", "reason", "m.pick", ms("Which are good debate motions? Pick two.", ["Homework should be shorter.", "Zoos should be closed."], ["Hello there.", "Pass the salt."], o("Statements.", "Two.")), ms("Which belong to the proposition? Pick two.", ["agrees", "supports"], ["disagrees", "objects"], o("For.", "Two."))),
    Q("build", "reason", "b.pick", ms("Which are evidence? Pick two.", ["a survey result", "a real example"], ["a loud shout", "a wink"], o("Proof.", "Two.")), ms("Which are linking words? Pick two.", ["moreover", "consequently"], ["pencil", "quickly"], o("Join.", "Two."))),
    Q("rebut", "reason", "r.pick", ms("Which are respectful? Pick two.", ["I understand, but...", "You raise a fair point."], ["Sit down!", "Rubbish."], o("Polite.", "Two.")), ms("Which make a strong rebuttal? Pick two.", ["name their point", "give a reason"], ["shout", "change the subject"], o("Answer.", "Two."))),
    Q("motion", "apply", "a.tf", tf("The opposition disagrees with the motion.", true, o("Yes.", "Yes.")), tf("A motion is usually a question.", false, o("A statement.", "No."))),
    Q("build", "apply", "b.tf", tf("A point should be backed with evidence.", true, o("Yes.", "Yes.")), tf("Evidence is the same as a guess.", false, o("Support.", "No."))),
    Q("close", "apply", "c.tf", tf("A summary restates main points.", true, o("Yes.", "Yes.")), tf("Judging should depend on friendship.", false, o("On reasons.", "No."))),
    Q("build", "apply", "d.st", st("Type the word for a supporting fact.", ["evidence"], o("e...", "evidence.")), st("Type the linking word meaning 'so': th...", ["therefore"], o("th...", "therefore."))),
    Q("rebut", "apply", "e.st", st("Type the word for answering the other side.", ["rebuttal"], o("re...", "rebuttal.")), st("Type the word meaning 'argue against': c...", ["counter"], o("c...", "counter."))),
    Q("close", "apply", "f.st", st("Type the word for a short ending restatement.", ["summary"], o("s...", "summary.")), st("Type the person who decides: j...", ["judge"], o("j...", "judge."))),
    Q("build", "apply", "g.fill", fill("Finish the structure.", "First the {b1}, then {b2}, then explain.", [["point", "title", "joke"], ["evidence", "greeting", "noise"]], o("PEE.", "point, evidence.")), fill("Finish the contrast.", "Some say yes; on the other {b1}, others say {b2}.", [["hand", "foot", "ear"], ["no", "hello", "soon"]], o("Contrast.", "hand, no."))),
    Q("rebut", "apply", "h.fill", fill("Finish the reply.", "I {b1} your point, {b2} I disagree.", [["see", "eat", "lose"], ["however", "and", "or"]], o("Polite.", "see, however.")), fill("Finish the debate rule.", "Speak {b1} and wait your {b2}.", [["clearly", "loudly", "sleepily"], ["turn", "tune", "tent"]], o("Manners.", "clearly, turn."))),
    Q("motion", "apply", "i.match", mat("Match role to job.", [["proposition", "argues for"], ["opposition", "argues against"], ["judge", "decides"]], o("Roles.", "Right pairs.")), mat("Match the part.", [["motion", "the statement"], ["summary", "the ending"], ["rebuttal", "the reply"]], o("Parts.", "Right pairs."))),
    Q("build", "apply", "j.match", mat("Match linking word to use.", [["firstly", "order"], ["because", "reason"], ["however", "contrast"]], o("Uses.", "Right pairs.")), mat("Match the piece.", [["point", "main idea"], ["evidence", "proof"], ["explain", "why it matters"]], o("PEE.", "Right pairs."))),
    Q("close", "apply", "k.order", ord("Order a speech.", ["give your point", "give evidence", "sum up"], o("Point first.", "Right order.")), ord("Order a debate.", ["read the motion", "speeches", "vote"], o("Motion first.", "Right order."))),
    Q("rebut", "apply", "l.order", ord("Order a rebuttal.", ["listen", "repeat their point", "give your reason"], o("Listen first.", "Right order.")), ord("Order from weakest to strongest support.", ["just a feeling", "one example", "a survey"], o("Feeling first.", "Right order."))),
    Q("motion", "apply", "m.hot", hot("Tap the side that agrees.", [["🙋", "proposition", 25, 50], ["🙅", "opposition", 75, 50]], ["proposition"], { ...o("For.", "proposition."), labels: true }), hot("Tap the side against.", [["🙋", "proposition", 25, 50], ["🙅", "opposition", 75, 50]], ["opposition"], { ...o("Against.", "opposition."), labels: true })),
    Q("close", "apply", "n.hot", hot("Tap what a judge uses.", [["⚖️", "reasons", 25, 50], ["📢", "loudness", 75, 50]], ["reasons"], { ...o("Weigh.", "reasons."), labels: true }), hot("Tap the respectful act.", [["🤝", "shake hands", 25, 50], ["🙉", "cover ears", 75, 50]], ["shake hands"], { ...o("Respect.", "handshake."), labels: true })),
    Q("motion", "apply", "o.slider", sld("Two sides, each gets 3 minutes. Slide total minutes.", { min: 0, max: 10, step: 1 }, 6, 0, o("3+3.", "6.")), sld("12 judges, 7 vote yes. Slide the no votes.", { min: 0, max: 12, step: 1 }, 5, 0, o("12−7.", "5."))),
    Q("build", "apply", "p.slider", sld("Three points, each with 2 pieces of evidence. Slide.", { min: 0, max: 10, step: 1 }, 6, 0, o("3×2.", "6.")), sld("How many steps in point, evidence, explain? Slide.", { min: 0, max: 6, step: 1 }, 3, 0, o("Three.", "3."))),
  ],
})];
