// Class 5 English topic 8: biography (England Year 5). Facts kept to widely accepted ones.
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const life = {
  id: "life", kind: "learn", title: "Who was she?",
  words: { biography: "A true story of someone's life written by another person.", scholar: "A person who studies deeply.", endowment: "A gift of money or property for a good cause." },
  stops: [
    ["A generous woman", "Fatima al-Fihri lived in the ninth century.", "She moved from Tunisia to Fez in Morocco.",
      [X("Old city", "town", ["Fez", "A busy city of learning.", [["🕌", 45, 55]]], ["Gift", "She used her wealth for others.", [["🎁", 70, 55]]])],
      mc("In which city did she build a mosque and school?", "Fez", [["Delhi", "No."], ["Lima", "No."]], o("Morocco.", "Fez."))],
    ["A lasting gift", "Around 859 she founded al-Qarawiyyin.", "It grew into a famous centre of learning.",
      [P(1, "Old Moroccan buildings hold history.", "An old Moroccan courtyard."), E("Books and a lamp.", "📚", "Learning.")],
      tf("Al-Qarawiyyin became a centre of learning.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Born in Tunisia", "Settled in Fez", "Founded al-Qarawiyyin"],
  mini: [
    mc("A biography is about...", "another person's real life", [["your own life by you", "That is autobiography."], ["a made up hero", "Fiction."]], o("Other.", "another.")),
    mc("Around which year did she found it?", "859", [["1959", "Far later."], ["59", "Too early."]], o("Ninth century.", "859.")),
    tf("She used her wealth to help others.", true, o("Yes.", "Yes.")),
  ],
};

const features = {
  id: "features", kind: "try", title: "Biography features",
  words: { chronological: "In time order.", "third person": "Using he, she or they.", formal: "Serious and proper." },
  stops: [
    ["Order and person", "Biographies are usually **chronological**.", "They use the **third person**, like she and they.",
      [X("Timeline", "classroom", ["Early", "Birth and childhood.", [["👶", 30, 55]]], ["Middle", "Great work.", [["🏗️", 55, 55]]], ["Legacy", "What remains.", [["🏛️", 80, 55]]])],
      mc("Which is third person?", "She built a school.", [["I built a school.", "First person."], ["You built it.", "Second person."]], o("She.", "She."))],
    ["Facts and tone", "Use dates and a **formal** tone.", "Say 'it is said' when facts are uncertain.",
      [HANDS("Make a timeline with a grown-up.", "Life timeline", ["Paper strip", "Pencil", "Family facts"], ["Choose a family member.", "Ask about their life.", "Mark three events.", "Add a date to each."]), E("A timeline.", "📏", "Dates.")],
      tf("Writers should be honest about uncertain facts.", true, o("Honest.", "Yes."))],
  ],
  sum: ["Time order", "Third person", "Honest facts"],
  mini: [
    mc("Chronological means...", "in time order", [["in ABC order", "No."], ["random", "No."]], o("Time.", "time.")),
    mc("Which phrase shows uncertainty?", "It is said that", [["Definitely", "Certain."], ["Without doubt", "Certain."]], o("Careful.", "It is said.")),
    tf("A biography should use a formal tone.", true, o("Yes.", "Yes.")),
  ],
};

const lang = {
  id: "lang", kind: "play", title: "Past tense and connectives",
  words: { "past tense": "Verbs for things already done.", connective: "A word that links ideas.", "relative clause": "Extra information starting with who or which." },
  stops: [
    ["Linking time", "Use **connective**s like later and meanwhile.", "Past tense verbs tell what happened.",
      [X("Join events", "classroom", ["Then", "She moved.", [["🚶", 35, 55]]], ["Later", "She built.", [["🕌", 65, 55]]]),
       GAME("Match words to their jobs.", "memory_match", "Writing pairs", "Find the matching pairs.", ["📅", "✍️", "📚", "🕌", "⏳", "💬"])],
      mc("Which is a time connective?", "Later", [["Quickly", "Adverb of manner."], ["Green", "Adjective."]], o("Time.", "Later."))],
    ["Relative clauses", "A **relative clause** adds detail.", "Fatima, who loved learning, built a school.",
      [E("Extra detail.", "➕", "Who..., which...")],
      tf("'who loved learning' is a relative clause.", true, o("Who.", "Yes."))],
  ],
  sum: ["Past tense", "Time connectives", "Who and which"],
  mini: [
    mc("Choose the past tense.", "founded", [["founds", "Present."], ["will found", "Future."]], o("-ed.", "founded.")),
    mc("Fatima, ___ lived in Fez, loved learning.", "who", [["which", "For things."], ["where", "For places."]], o("Person.", "who.")),
    tf("Meanwhile links events in time.", true, o("Yes.", "Yes.")),
  ],
};

const write = {
  id: "write", kind: "use", title: "Write a biography",
  words: { legacy: "What someone leaves behind.", summary: "A short version of the main points." },
  stops: [
    ["Structure", "Start with a short **summary**.", "Then events in order, and end with **legacy**.",
      [X("Plan page", "home", ["Intro", "Who and why she matters.", [["1️⃣", 30, 55]]], ["Events", "Life in order.", [["2️⃣", 55, 55]]], ["Legacy", "What remains.", [["3️⃣", 80, 55]]])],
      mc("What comes at the end?", "her legacy", [["the title", "Start."], ["her birth", "Early."]], o("Lasting.", "legacy."))],
    ["Check it", "Check names, dates and tense.", "Do not invent quotes and pretend they are real.",
      [P(2, "Writers check their notes carefully.", "A person writing in a library."), E("A tick.", "✅", "Checked.")],
      tf("Invented quotes should not be shown as real.", true, o("Honest.", "Yes."))],
  ],
  sum: ["Summary first", "Life in order", "Legacy last"],
  mini: [
    mc("A legacy is...", "what someone leaves behind", [["their first meal", "No."], ["a kind of map", "No."]], o("Lasting.", "legacy.")),
    mc("Before publishing you should...", "check facts and dates", [["invent dates", "No."], ["delete the legacy", "No."]], o("Check.", "check.")),
    tf("A summary is short.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "english-class-5-biography-fatima-al-fihri", subject: "english", cls: 5, topic: 8, title: "Biography: Fatima al-Fihri", unit: "Non-fiction writing",
  summary: "Read and write a biography of the founder of a famous centre of learning.",
  objectives: ["Know biography features", "Use chronological order", "Use relative clauses", "Write about legacy"],
  can: ["I can order a life", "I can use third person", "I can add a who clause", "I can describe a legacy"],
  real: "Biographies teach us from real lives.",
  std: [NC("Y5W1", "Plan writing by identifying audience, purpose and form"), NC("Y5G2", "Use relative clauses beginning with who, which, where")],
  warm: [mc("A news report uses which tense?", "past", [["future", "No."], ["none", "No."]], o("Last topic.", "past.")), mc("Which is a proper noun?", "Morocco", [["city", "Common."], ["school", "Common."]], o("Name.", "Morocco.")), tf("A biography is true.", true, o("Yes.", "Yes."))],
  parts: [life, features, lang, write],
  oak: { programme: "english-primary-year-5", units: ["harriet-tubman-biographical-writing"], lessons: ["features-of-a-biography", "relative-clauses"], words: ["biography", "chronological", "legacy"],
    mis: [["Pupils may write in first person", ["q6", "q10"]], ["Pupils may mix time order", ["q9", "q26"]], ["Pupils may present opinions as facts", ["q11", "q21"]]] },
  clip: { title: "Zara finds a story", caption: "Zara learns about a woman who built a school.", backdrop: "home", scenes: [
    ["Book.", "Zara finds a book about great women.", [["👧", 30, 55, "Zara"], ["📖", 65, 55]]],
    ["Name.", "She reads the name Fatima al-Fihri.", [["🔤", 50, 40]]],
    ["City.", "She moved to the city of Fez.", [["🕌", 50, 55]]],
    ["Gift.", "She spent her money on a school.", [["🎁", 50, 55]]],
    ["Grow.", "Many students came to learn.", [["🧑‍🎓", 40, 55], ["📚", 65, 55]]],
    ["Today.", "It still teaches students today.", [["🏛️", 50, 55]]],
    ["Aim.", "Zara writes, 'I want to help others too.'", [["✍️", 40, 55], ["💡", 65, 40]]],
  ] },
  quiz: [
    Q("life", "recall", "l.fact", mc("A true account of another's life is a...", "biography", [["autobiography", "Own life."], ["fable", "Made up."]], o("Other.", "biography.")), mc("Fatima al-Fihri moved to which country?", "Morocco", [["Japan", "No."], ["Peru", "No."]], o("Fez.", "Morocco."))),
    Q("features", "recall", "f.fact", mc("In time order is called...", "chronological", [["alphabetical", "ABC."], ["numerical only", "No."]], o("Time.", "chronological.")), mc("Writing with she and they is...", "third person", [["first person", "I."], ["second person", "You."]], o("Third.", "third."))),
    Q("lang", "recall", "g.fact", mc("A word that links ideas is a...", "connective", [["noun", "Naming."], ["comma", "Mark."]], o("Link.", "connective.")), mc("A clause beginning with who or which is...", "relative", [["command", "No."], ["question", "No."]], o("Relates.", "relative."))),
    Q("write", "recall", "w.fact", mc("What someone leaves behind is their...", "legacy", [["luggage", "Bags."], ["lesson", "No."]], o("Behind.", "legacy.")), mc("A short version of main points is a...", "summary", [["sequel", "Follow-up."], ["scene", "No."]], o("Short.", "summary."))),
    Q("life", "recall", "l.fact2", mc("Someone who studies deeply is a...", "scholar", [["sailor", "No."], ["singer", "No."]], o("Studies.", "scholar.")), mc("A gift for a good cause is an...", "endowment", [["invoice", "A bill."], ["index", "No."]], o("Gift.", "endowment."))),
    Q("features", "reason", "r.person", mc("Why use third person in a biography?", "it is about someone else", [["it is about you", "Autobiography."], ["it sounds sadder", "No."]], o("Other.", "Someone else.")), mc("Which fits a biography?", "She settled in Fez.", [["I love my dog.", "First person."], ["You should visit!", "Second person."]], o("She.", "She."))),
    Q("features", "reason", "r.time", mc("Why keep events in order?", "readers follow how one led to another", [["to hide dates", "No."], ["to make it rhyme", "No."]], o("Follow.", "Cause.")), mc("Which should come first?", "her early life", [["her legacy", "End."], ["the closing thought", "End."]], o("Start.", "Early."))),
    Q("features", "reason", "r.unsure", mc("Why write 'it is said'?", "some details are not certain", [["to sound fancy", "Not why."], ["to avoid dates", "No."]], o("Honest.", "Uncertain.")), mc("A legend has no proof. What should you do?", "say it is a story told", [["state it as fact", "Dishonest."], ["delete her name", "No."]], o("Honest.", "Label."))),
    Q("life", "reason", "r.why", mc("Why is she remembered?", "she gave lasting support for learning", [["she owned a zoo", "No."], ["she sailed the Atlantic", "No."]], o("Gift.", "Learning.")), mc("Why do some call it one of the oldest universities?", "it has taught for over a thousand years", [["it opened last year", "No."], ["it has one room", "No."]], o("Long.", "Centuries."))),
    Q("lang", "reason", "r.rel", mc("Which adds extra detail correctly?", "Fatima, who loved learning, founded a school.", [["Fatima who, founded loved.", "Jumbled."], ["Who Fatima learning.", "Not a sentence."]], o("Clause.", "who.")), mc("Fez, ___ she lived, is in Morocco.", "where", [["who", "People."], ["whose", "Owner."]], o("Place.", "where."))),
    Q("write", "reason", "r.quote", mc("Why should you not invent quotes?", "readers would be misled", [["quotes are banned", "No."], ["it saves ink", "No."]], o("Honest.", "Misled.")), mc("Which is the best summary?", "Fatima al-Fihri founded a famous centre of learning in Fez.", [["It was nice.", "Vague."], ["She ate dates.", "Minor."]], o("Main point.", "Founded."))),
    Q("life", "reason", "l.pick", ms("Which are facts about her? Pick two.", ["she lived in Fez", "she founded al-Qarawiyyin"], ["she flew planes", "she lived in 2020"], o("Facts.", "Two.")), ms("Which show her generosity? Pick two.", ["she spent wealth on learning", "she built for the community"], ["she kept all her money", "she closed the school"], o("Gave.", "Two."))),
    Q("features", "reason", "f.pick", ms("Which belong in a biography? Pick two.", ["dates", "legacy"], ["a recipe", "a rhyme"], o("Life.", "Two.")), ms("Which are third person words? Pick two.", ["she", "they"], ["I", "you"], o("Third.", "Two."))),
    Q("write", "reason", "w.pick", ms("Which should you check? Pick two.", ["names", "dates"], ["your lunch", "the weather"], o("Facts.", "Two.")), ms("Which make a good ending? Pick two.", ["her legacy", "why she matters"], ["her breakfast", "a random joke"], o("End.", "Two."))),
    Q("features", "apply", "a.tf", tf("A biography is usually chronological.", true, o("Yes.", "Yes.")), tf("A biography is written in the first person.", false, o("Third.", "No."))),
    Q("lang", "apply", "b.tf", tf("'who' refers to people.", true, o("Yes.", "Yes.")), tf("'founds' is past tense.", false, o("founded.", "No."))),
    Q("write", "apply", "c.tf", tf("A summary should be short.", true, o("Yes.", "Yes.")), tf("Made up facts are fine if they sound good.", false, o("No.", "No."))),
    Q("life", "apply", "d.st", st("Type the Moroccan city.", ["fez", "fes"], o("F...", "Fez.")), st("Type the country where she was born.", ["tunisia"], o("T...", "Tunisia."))),
    Q("write", "apply", "e.st", st("Type the word for what someone leaves behind.", ["legacy"], o("l...", "legacy.")), st("Type the word for a short version.", ["summary"], o("s...", "summary."))),
    Q("lang", "apply", "f.st", st("Type the past tense of 'build'.", ["built"], o("b...", "built.")), st("Type the past tense of 'give'.", ["gave"], o("g...", "gave."))),
    Q("lang", "apply", "g.fill", fill("Finish with relative words.", "Fatima, {b1} was generous, lived in Fez, {b2} she built.", [["who", "which", "when"], ["where", "who", "why"]], o("Person, place.", "who, where.")), fill("Finish with connectives.", "{b1} she settled; {b2} she built a school.", [["First", "Never", "Unless"], ["later", "before", "if"]], o("Order.", "First, later."))),
    Q("features", "apply", "h.fill", fill("Finish the features.", "A biography uses the {b1} person and {b2} order.", [["third", "first", "second"], ["chronological", "random", "reverse"]], o("Features.", "third, chronological.")), fill("Finish the tone.", "Biographies use a {b1} tone and {b2} tense.", [["formal", "silly", "shouting"], ["past", "future", "no"]], o("Tone.", "formal, past."))),
    Q("life", "apply", "i.match", mat("Match the fact.", [["born in", "Tunisia"], ["settled in", "Fez"], ["founded", "al-Qarawiyyin"]], o("Facts.", "Right pairs.")), mat("Match the word.", [["scholar", "studies deeply"], ["endowment", "gift"], ["legacy", "left behind"]], o("Words.", "Right pairs."))),
    Q("lang", "apply", "j.match", mat("Match the relative word.", [["who", "people"], ["which", "things"], ["where", "places"]], o("Words.", "Right pairs.")), mat("Match the connective.", [["later", "time after"], ["meanwhile", "same time"], ["because", "reason"]], o("Links.", "Right pairs."))),
    Q("write", "apply", "k.order", ord("Order the biography.", ["summary", "life events", "legacy"], o("Start short.", "Right order.")), ord("Order her life.", ["born", "moves to Fez", "founds school"], o("Born first.", "Right order."))),
    Q("features", "apply", "l.order", ord("Order writing steps.", ["research", "plan", "write"], o("Research first.", "Right order.")), ord("Order by certainty, least first.", ["legend", "one account", "several records"], o("Proof grows.", "Right order."))),
    Q("features", "apply", "m.hot", hot("Tap the third person sentence.", [["⭐", "She built it.", 25, 50], ["⭐", "I built it.", 75, 50]], ["She built it."], { ...o("She.", "third."), labels: true }), hot("Tap the past tense.", [["⭐", "founded", 25, 50], ["⭐", "founding", 75, 50]], ["founded"], { ...o("-ed.", "founded."), labels: true })),
    Q("write", "apply", "n.hot", hot("Tap what comes first.", [["1️⃣", "summary", 30, 50], ["3️⃣", "legacy", 70, 50]], ["summary"], { ...o("Start.", "summary."), labels: true }), hot("Tap what comes last.", [["1️⃣", "summary", 30, 50], ["3️⃣", "legacy", 70, 50]], ["legacy"], { ...o("End.", "legacy."), labels: true })),
    Q("life", "apply", "o.slider", sld("Slide to the century she lived in.", { min: 1, max: 20, step: 1 }, 9, 0, o("800s is the 9th.", "9.")), sld("Three parts: summary, events, legacy. Slide.", { min: 0, max: 6, step: 1 }, 3, 0, o("Three.", "3."))),
    Q("write", "apply", "p.slider", sld("She founded it around 859. About how many centuries to 2059?", { min: 0, max: 20, step: 1 }, 12, 0, o("2059 − 859 = 1200.", "12.")), sld("Two dates plus two events. Slide to the timeline marks.", { min: 0, max: 8, step: 1 }, 4, 0, o("2+2.", "4."))),
  ],
})];
