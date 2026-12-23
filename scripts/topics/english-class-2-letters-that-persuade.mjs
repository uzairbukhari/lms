// Class 2 English topic 11: persuasive letters (England Year 3).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const what = {
  id: "what", kind: "learn", title: "Persuading",
  words: { persuade: "Try to make someone agree.", opinion: "What someone thinks." },
  stops: [
    ["Ask nicely", "To **persuade** is to help someone agree.", "A kind letter can do it.",
      [X("Ask", "home", ["Wish", "Ali wants a puppy.", [["👦", 30, 55], ["🐶", 60, 60]]], ["Letter", "He writes a letter.", [["✉️", 60, 40]]])],
      mc("What does persuade mean?", "try to make someone agree", [["try to sleep", "No."], ["try to run", "No."]], o("Agree.", "Agree."))],
    ["Your view", "An **opinion** is what you think.", "'I think we need a class pet.'",
      [E("A thought bubble.", "💭", "I think...")],
      tf("An opinion is what someone thinks.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Persuade means agree", "Share your view", "Be kind"],
  mini: [
    mc("What someone thinks is an...", "opinion", [["onion", "Food."], ["ocean", "No."]], o("Think.", "Opinion.")),
    mc("Which letter persuades?", "Please may we visit the zoo?", [["The zoo is a place.", "No ask."], ["I saw a cat.", "No ask."]], o("Ask.", "Visit.")),
    tf("A kind tone helps.", true, o("Yes.", "Yes.")),
  ],
};

const reasons = {
  id: "reasons", kind: "try", title: "Good reasons",
  words: { reason: "Why you think something.", because: "A word that gives a reason." },
  stops: [
    ["Say why", "Give a **reason**.", "Use **because**.",
      [X("Why?", "classroom", ["Ask", "We want a class plant.", [["🪴", 40, 55]]], ["Why", "Because it cleans the air.", [["💨", 65, 45]]])],
      mc("Which word gives a reason?", "because", [["banana", "Food."], ["blue", "Colour."]], o("Why.", "Because."))],
    ["Two reasons", "Two reasons are stronger.", "Also, and, and too help.",
      [HANDS("Practise with a grown-up.", "Ask with reasons", ["Paper", "Crayons"], ["Choose one wish.", "Draw two reasons.", "Say each with 'because'.", "Listen to their answer."]), E("Two stars.", "⭐", "Two reasons.")],
      tf("Reasons make a letter stronger.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Give reasons", "Use because", "Two is better"],
  mini: [
    mc("Why you think something is a...", "reason", [["ribbon", "No."], ["river", "No."]], o("Why.", "Reason.")),
    mc("Finish: I like reading ___ it is fun.", "because", [["but", "Contrast."], ["or", "Choice."]], o("Why.", "Because.")),
    tf("A letter with no reasons persuades best.", false, o("Give reasons.", "No.")),
  ],
};

const shape = {
  id: "shape", kind: "play", title: "Letter shape",
  words: { greeting: "The hello at the start.", "sign-off": "The goodbye at the end." },
  stops: [
    ["Start and end", "Begin with a **greeting**: Dear Mum.", "End with a **sign-off**: Love, Sara.",
      [X("Parts", "home", ["Hello", "Dear Mum.", [["👋", 30, 30]]], ["Middle", "My reasons.", [["📝", 50, 50]]], ["Bye", "Love, Sara.", [["💌", 70, 70]]]),
       GAME("Match the letter parts.", "memory_match", "Letter pairs", "Find the matching pairs.", ["👋", "📝", "💌", "💭", "⭐", "✉️"])],
      mc("Which is a greeting?", "Dear Gran,", [["Love, Sam", "Sign-off."], ["The end", "No."]], o("Hello.", "Dear Gran."))],
    ["Order", "Greeting, reasons, sign-off.", "Each part has a job.",
      [E("An envelope.", "✉️", "Send it.")],
      tf("The sign-off comes at the end.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Greeting first", "Reasons in middle", "Sign-off last"],
  mini: [
    mc("The hello at the start is a...", "greeting", [["goodbye", "End."], ["drawing", "No."]], o("Hello.", "Greeting.")),
    mc("Which is a sign-off?", "From Hana", [["Dear Dad", "Greeting."], ["Why?", "No."]], o("Bye.", "From.")),
    tf("A letter starts with a sign-off.", false, o("Greeting.", "No.")),
  ],
};

const send = {
  id: "send", kind: "use", title: "Make it strong",
  words: { polite: "Kind and respectful.", question: "A sentence that asks something." },
  stops: [
    ["Be polite", "Say please and thank you.", "A **polite** letter is nicer to read.",
      [X("Kind words", "town", ["Please", "Please may I?", [["🙏", 40, 55]]], ["Thanks", "Thank you for reading.", [["😊", 65, 55]]])],
      mc("Which is polite?", "Please may we have a pet?", [["Give me a pet now!", "Rude."], ["I want it. Now.", "Rude."]], o("Please.", "Please."))],
    ["Ask a question", "A **question** can make them think.", "'Would you not love fresh flowers?'",
      [P(1, "A child writes a letter by hand.", "A person writing on paper."), P(2, "Flowers can cheer up a room.", "Flowers in a vase."), E("A question mark.", "❓", "Think.")],
      tf("A question can make a reader think.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Say please", "Say thank you", "Ask a question"],
  mini: [
    mc("Kind and respectful is...", "polite", [["pointy", "No."], ["purple", "No."]], o("Kind.", "Polite.")),
    mc("A sentence that asks is a...", "question", [["quilt", "No."], ["queue", "No."]], o("Asks.", "Question.")),
    tf("A question ends with a question mark.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "english-class-2-letters-that-persuade", subject: "english", cls: 2, topic: 11, title: "Letters That Persuade", unit: "Persuasive writing",
  summary: "Write a short polite letter with a clear wish and good reasons.",
  objectives: ["Know what persuade means", "Give reasons with because", "Set out a letter", "Use polite language"],
  can: ["I can ask politely", "I can give reasons", "I can set out a letter", "I can use a question"],
  real: "You might ask for a trip, a pet or a library book.",
  std: [NC("3W1", "Write for real purposes and audiences"), NC("3W4", "Use conjunctions to express cause")],
  warm: [mc("Which is a naming word?", "pet", [["slowly", "How."], ["jump", "Action."]], o("Thing.", "Pet.")), mc("A sentence ends with...", "a full stop", [["a capital", "Start."], ["a space", "No."]], o("Stop.", "Full stop.")), tf("We say please when we ask.", true, o("Yes.", "Yes."))],
  parts: [what, reasons, shape, send],
  oak: { programme: "english-primary-year-3", units: ["the-day-the-crayons-quit-reading-and-writing-persuasive-letters"], lessons: ["writing-a-persuasive-letter"], words: ["persuade", "opinion", "reason"],
    mis: [["Children may demand without reasons", ["q6", "q9"]], ["Children may skip the greeting", ["q3", "q19"]], ["Children may think opinions are facts", ["q2", "q8"]]] },
  clip: { title: "Sara asks for a plant", caption: "Sara writes to her teacher.", backdrop: "classroom", scenes: [
    ["Wish.", "Sara wants a class plant.", [["👧", 30, 55, "Sara"], ["🪴", 65, 55]]],
    ["Think.", "She thinks of reasons.", [["💭", 55, 35]]],
    ["One.", "It makes the room pretty.", [["🌸", 55, 45]]],
    ["Two.", "We can learn to care.", [["💧", 55, 50]]],
    ["Write.", "Dear Miss Khan, please...", [["📝", 55, 55]]],
    ["Give.", "She hands it over.", [["✉️", 55, 55]]],
    ["Yes.", "Miss Khan says yes!", [["🪴", 45, 55], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("what", "recall", "w.fact", mc("Trying to make someone agree is to...", "persuade", [["pretend", "Act."], ["paddle", "No."]], o("Agree.", "Persuade.")), mc("Your thought about something is your...", "opinion", [["orbit", "Space."], ["office", "Room."]], o("Think.", "Opinion."))),
    Q("reasons", "recall", "r.fact", mc("Which word starts a reason?", "because", [["before", "Time."], ["behind", "Place."]], o("Why.", "Because.")), mc("Why you think something is your...", "reason", [["recipe", "Food."], ["rainbow", "No."]], o("Why.", "Reason."))),
    Q("shape", "recall", "s.fact", mc("Dear Aunt is an example of a...", "greeting", [["sign-off", "End."], ["question", "Ask."]], o("Start.", "Greeting.")), mc("The goodbye at the end is the...", "sign-off", [["greeting", "Start."], ["title", "No."]], o("End.", "Sign-off."))),
    Q("send", "recall", "n.fact", mc("Saying please shows you are...", "polite", [["sleepy", "No."], ["busy", "No."]], o("Kind.", "Polite.")), mc("Which mark ends a question?", "?", [[".", "Statement."], [",", "Pause."]], o("Ask.", "?"))),
    Q("what", "recall", "w.fact2", mc("Which letter tries to persuade?", "Please let us have a picnic.", [["The sky is blue.", "Fact."], ["My shoe is red.", "Fact."]], o("Ask.", "Picnic.")), mc("Who reads your letter is your...", "reader", [["writer", "You."], ["postbox", "Place."]], o("Reads.", "Reader."))),
    Q("reasons", "reason", "r.why", mc("Why give reasons?", "so the reader can agree", [["so the letter is longer only", "No."], ["to confuse", "No."]], o("Agree.", "Agree.")), mc("Which is a good reason for a pet fish?", "It would teach us to care.", [["I said so.", "Not a reason."], ["Just because.", "Empty."]], o("Care.", "Care."))),
    Q("reasons", "reason", "r.two", mc("Why add a second reason?", "it makes the case stronger", [["it hides the wish", "No."], ["it ends the letter", "No."]], o("More.", "Stronger.")), mc("Which word adds another reason?", "also", [["never", "No."], ["except", "Not adding."]], o("Add.", "Also."))),
    Q("what", "reason", "r.kind", mc("Why is a kind tone helpful?", "people listen to kind words", [["kind words are shorter", "No."], ["it changes the paper", "No."]], o("Listen.", "Listen.")), mc("Which reader might agree sooner?", "one who feels respected", [["one who is shouted at", "No."], ["one who is teased", "No."]], o("Respect.", "Respected."))),
    Q("shape", "reason", "r.parts", mc("Why start with a greeting?", "to say who the letter is for", [["to say goodbye", "No."], ["to give a price", "No."]], o("Who.", "Who.")), mc("Why sign your name?", "so the reader knows who wrote it", [["to use more ink", "No."], ["to make it rhyme", "No."]], o("Who.", "Writer."))),
    Q("send", "reason", "r.quest", mc("Why ask a question in your letter?", "it makes the reader think", [["it stops reading", "No."], ["it makes it silly", "No."]], o("Think.", "Think.")), mc("Which question might persuade?", "Would you not love a tidy garden?", [["What is 2 + 2?", "Off topic."], ["Where is my sock?", "Off topic."]], o("Topic.", "Garden."))),
    Q("send", "reason", "r.please", mc("Why say thank you at the end?", "it shows you value their time", [["it is a rule of maths", "No."], ["to get a sticker", "No."]], o("Value.", "Thank.")), mc("Which ending is best?", "Thank you for reading, from Omar.", [["Now do it.", "Rude."], ["Bye bye.", "Too short."]], o("Polite.", "Thank you."))),
    Q("what", "reason", "w.pick", ms("Which are wishes to persuade about? Pick two.", ["a class trip", "a later bedtime"], ["the letter A", "the number 4"], o("Wishes.", "Two.")), ms("Which are opinions? Pick two.", ["I think cats are best.", "I believe we need a garden."], ["A week has 7 days.", "Water is wet."], o("Thoughts.", "Two."))),
    Q("shape", "reason", "s.pick", ms("Which are greetings? Pick two.", ["Dear Dad,", "Hello Miss Ali,"], ["Love, Zara", "From Ben"], o("Start.", "Two.")), ms("Which are sign-offs? Pick two.", ["Yours, Sam", "Love, Hana"], ["Dear Sir", "To Gran"], o("End.", "Two."))),
    Q("send", "reason", "n.pick", ms("Which are polite words? Pick two.", ["please", "thank you"], ["shut up", "no way"], o("Kind.", "Two.")), ms("Which make a letter strong? Pick two.", ["reasons", "a polite tone"], ["rude words", "no wish"], o("Good.", "Two."))),
    Q("what", "apply", "a.tf", tf("A letter can persuade.", true, o("Yes.", "Yes.")), tf("Persuade means to fall asleep.", false, o("Agree.", "No."))),
    Q("reasons", "apply", "b.tf", tf("'Because' gives a reason.", true, o("Yes.", "Yes.")), tf("Reasons make letters weaker.", false, o("Stronger.", "No."))),
    Q("shape", "apply", "c.tf", tf("'Dear Mum' goes at the top.", true, o("Yes.", "Yes.")), tf("A sign-off comes before the greeting.", false, o("After.", "No."))),
    Q("what", "apply", "d.st", st("Type the word for trying to make someone agree.", ["persuade"], o("per...", "persuade.")), st("Type the word for what you think.", ["opinion"], o("op...", "opinion."))),
    Q("reasons", "apply", "e.st", st("Type the word that starts a reason: b...", ["because"], o("bec...", "because.")), st("Type the word for why you think something.", ["reason"], o("rea...", "reason."))),
    Q("send", "apply", "f.st", st("Type a polite word you use to ask.", ["please"], o("p...", "please.")), st("Type a polite word you use after help.", ["thanks", "thank you"], o("th...", "thank you."))),
    Q("reasons", "apply", "g.fill", fill("Finish the sentence.", "We {b1} a garden {b2} flowers are pretty.", [["want", "sleep", "jump"], ["because", "but", "or"]], o("Why.", "want because.")), fill("Finish this one.", "Reading is {b1} {b2} we learn words.", [["good", "tall", "wet"], ["because", "and then", "nor"]], o("Why.", "good because."))),
    Q("shape", "apply", "h.fill", fill("Finish the letter.", "{b1} Dad, please may we go? {b2}, Ali", [["Dear", "Deer", "Dare"], ["Love", "Run", "Jump"]], o("Letter.", "Dear Love.")), fill("Finish the rule.", "Start with a {b1} and end with a {b2}.", [["greeting", "drawing", "title"], ["sign-off", "question", "sticker"]], o("Parts.", "greeting sign-off."))),
    Q("what", "apply", "i.match", mat("Match word to meaning.", [["persuade", "get agreement"], ["opinion", "a thought"], ["reason", "a why"]], o("Words.", "Right pairs.")), mat("Match wish to reason.", [["a plant", "cleans the air"], ["story time", "learn new words"], ["a picnic", "fresh air"]], o("Why.", "Right pairs."))),
    Q("shape", "apply", "j.match", mat("Match part to example.", [["greeting", "Dear Gran"], ["reason", "because it is fun"], ["sign-off", "Love, Sam"]], o("Parts.", "Right pairs.")), mat("Match mark to use.", [["?", "question"], [".", "statement"], ["!", "excitement"]], o("Marks.", "Right pairs."))),
    Q("shape", "apply", "k.order", ord("Order a letter.", ["greeting", "reasons", "sign-off"], o("Top first.", "Right order.")), ord("Order writing a letter.", ["think of wish", "write reasons", "give the letter"], o("Think first.", "Right order."))),
    Q("send", "apply", "l.order", ord("Order from rudest to most polite.", ["Give it!", "Give it, please.", "May I have it, please?"], o("Rude first.", "Right order.")), ord("Order the steps to finish.", ["read it", "fix mistakes", "send it"], o("Read first.", "Right order."))),
    Q("what", "apply", "m.hot", hot("Tap what you write.", [["✉️", "letter", 25, 50], ["⚽", "ball", 75, 50]], ["letter"], { ...o("Write.", "letter."), labels: true }), hot("Tap a thought.", [["💭", "opinion", 25, 50], ["🪨", "rock", 75, 50]], ["opinion"], { ...o("Think.", "opinion."), labels: true })),
    Q("send", "apply", "n.hot", hot("Tap the kind face.", [["😊", "polite", 25, 50], ["😠", "rude", 75, 50]], ["polite"], { ...o("Kind.", "polite."), labels: true }), hot("Tap the question mark.", [["❓", "question", 25, 50], ["❗", "exclamation", 75, 50]], ["question"], { ...o("Ask.", "question."), labels: true })),
    Q("reasons", "apply", "o.slider", sld("You give 1 reason, then 1 more. Slide reasons.", { min: 0, max: 5, step: 1 }, 2, 0, o("1+1.", "2.")), sld("Your letter has 3 reasons. Add 1. Slide.", { min: 0, max: 6, step: 1 }, 4, 0, o("3+1.", "4."))),
    Q("shape", "apply", "p.slider", sld("Parts: greeting, reasons, sign-off. Slide.", { min: 0, max: 5, step: 1 }, 3, 0, o("Three.", "3.")), sld("You write 5 lines, then 2 more. Slide lines.", { min: 0, max: 10, step: 1 }, 7, 0, o("5+2.", "7."))),
  ],
})];
