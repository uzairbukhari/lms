// Class 2 Data & AI topic 10: real or made by AI? (media literacy).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, CSTA, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const make = {
  id: "make", kind: "learn", title: "Computers can make pictures",
  words: { AI: "Computer programs that can do clever tasks.", "made-up": "Not real; created by someone or something." },
  stops: [
    ["AI makes things", "**AI** can make pictures, voices and words.", "They can look very real.",
      [X("Made by computer", "home", ["Ask", "Someone types a wish.", [["⌨️", 30, 55]]], ["Picture", "The computer draws a picture.", [["🖼️", 70, 55]]])],
      mc("What can AI make?", "pictures and words", [["real rain", "No."], ["a real mango", "No."]], o("Computer.", "Pictures."))],
    ["Not always real", "A flying cat photo may be **made-up**.", "Looking real does not mean true.",
      [E("A cat with wings.", "🐱", "Is it real?")],
      tf("A picture that looks real can still be made-up.", true, o("Yes.", "Yes."))],
  ],
  sum: ["AI makes things", "Some look real", "Think first"],
  mini: [
    mc("AI is a kind of...", "computer program", [["animal", "No."], ["weather", "No."]], o("Computer.", "Program.")),
    mc("A cat flying with its own wings is...", "made-up", [["normal", "No."], ["a fact", "No."]], o("Cats cannot fly.", "Made-up.")),
    tf("Everything on a screen is true.", false, o("Not always.", "No.")),
  ],
};

const clues = {
  id: "clues", kind: "try", title: "Look for clues",
  words: { clue: "A hint that helps you work something out.", check: "Look carefully to see if it is right." },
  stops: [
    ["Strange details", "Hunt for **clue**s.", "Extra fingers, odd shadows, strange words.",
      [X("Spot the odd", "classroom", ["Hand", "Too many fingers.", [["✋", 40, 55, "6?"]]], ["Sign", "The letters are jumbled.", [["🪧", 65, 55]]]),
       HANDS("Play detective with a grown-up.", "Real or not", ["Printed photos", "A magnifying glass"], ["Look at each picture.", "Find odd details.", "Say real or made-up.", "Say why."])],
      mc("Which is a clue?", "a hand with six fingers", [["a blue sky", "Normal."], ["a green leaf", "Normal."]], o("Odd.", "Six fingers."))],
    ["Not perfect", "Some AI pictures have no mistakes.", "So also **check** where it came from.",
      [E("A detective glass.", "🔍", "Look closely.")],
      tf("Clues can help, but not always.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Look closely", "Odd details matter", "Ask where from"],
  mini: [
    mc("A hint that helps you is a...", "clue", [["club", "No."], ["cloud", "No."]], o("Hint.", "Clue.")),
    mc("If something seems odd you should...", "check it", [["share it quickly", "No."], ["believe it", "No."]], o("Look.", "Check.")),
    tf("AI mistakes can be hands, words or shadows.", true, o("Yes.", "Yes.")),
  ],
};

const source = {
  id: "source", kind: "play", title: "Ask who made it",
  words: { source: "Where something comes from.", trust: "Believe that something is safe or true." },
  stops: [
    ["Where from?", "Ask: who made this? Where did I see it?", "A school book is a good **source**.",
      [X("Good places", "town", ["Book", "A school book.", [["📘", 30, 55]]], ["Unknown", "A stranger's post.", [["❓", 65, 55]]]),
       GAME("Match the clue pictures.", "memory_match", "Clue pairs", "Find the matching pairs.", ["🔍", "📘", "❓", "🖼️", "🤖", "👨‍👩‍👧"])],
      mc("Which source would you trust more?", "a school book", [["an unknown post", "No."], ["a rumour", "No."]], o("Checked.", "Book."))],
    ["Ask a grown-up", "Check with two places.", "Ask a grown-up you **trust**.",
      [E("A family looking together.", "👨‍👩‍👧", "Ask together.")],
      tf("Asking a trusted adult is wise.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Find the source", "Check two places", "Ask a grown-up"],
  mini: [
    mc("Where something comes from is its...", "source", [["sauce", "Food."], ["soup", "No."]], o("From.", "Source.")),
    mc("A friend sends a shocking photo. You should...", "ask a grown-up first", [["send to everyone", "No."], ["believe it", "No."]], o("Ask.", "Grown-up.")),
    tf("Two good sources are better than one.", true, o("Yes.", "Yes.")),
  ],
};

const share = {
  id: "share", kind: "use", title: "Share with care",
  words: { share: "Send something to others.", honest: "Telling the truth." },
  stops: [
    ["Stop and think", "Before you **share**, stop and think.", "Is it true? Is it kind?",
      [X("Three checks", "home", ["Stop", "Stop first.", [["✋", 30, 55]]], ["Think", "True? Kind?", [["🤔", 55, 55]]], ["Then", "Then decide.", [["✅", 80, 55]]])],
      mc("Before sharing, ask...", "is it true and kind?", [["is it noisy?", "No."], ["is it new only?", "No."]], o("True.", "True and kind."))],
    ["Be honest", "Say when you used AI.", "**Honest** people tell how they made things.",
      [P(1, "We can tell others how we made a picture.", "A child drawing."), P(2, "Family talks help us stay safe.", "A family with a laptop."), E("A badge.", "🏅", "Honest.")],
      tf("It is honest to say you used an AI helper.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Stop before sharing", "True and kind", "Be honest"],
  mini: [
    mc("Telling the truth is being...", "honest", [["hungry", "No."], ["hasty", "No."]], o("Truth.", "Honest.")),
    mc("A photo may hurt a friend. You should...", "not share it", [["share it widely", "No."], ["laugh and send", "No."]], o("Kind.", "No.")),
    tf("Kindness matters online.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "data-ai-class-2-real-or-made-by-ai", subject: "data-ai", cls: 2, topic: 10, title: "Real or Made by AI?", unit: "Media safety",
  summary: "Learn that AI can make pictures, look for clues, check sources and share with care.",
  objectives: ["Know AI can create content", "Spot odd clues", "Check sources", "Share kindly and honestly"],
  can: ["I can say AI makes things", "I can find clues", "I can ask who made it", "I can think before sharing"],
  real: "Phones and tablets show many pictures, some made by computers.",
  std: [CSTA("1B-IC-21", "Observe intellectual property rights and give appropriate attribution"), CSTA("1A-NI-04", "Explain what passwords are and why we use them; logging in and protecting information")],
  warm: [mc("Which teaches a sorter?", "labelled examples", [["a nap", "No."], ["a drum", "No."]], o("Last topic.", "Examples.")), mc("Who can help you online?", "a trusted grown-up", [["a stranger", "No."], ["nobody", "No."]], o("Help.", "Grown-up.")), tf("Kind words are good online.", true, o("Yes.", "Yes."))],
  parts: [make, clues, source, share],
  oak: { programme: "computing-primary-year-3", units: ["stop-frame-animation"], lessons: ["online-safety-and-truth"], words: ["source", "trust", "share"],
    mis: [["Children may think photos are always real", ["q6", "q16"]], ["Children may think AI is a person", ["q7", "q11"]], ["Children may share before checking", ["q8", "q19"]]] },
  clip: { title: "Bilal and the flying cat", caption: "Bilal checks a surprising picture.", backdrop: "home", scenes: [
    ["Wow.", "Bilal sees a flying cat.", [["👦", 30, 55, "Bilal"], ["🐱", 65, 35]]],
    ["Wings.", "It seems to have wings.", [["🪽", 65, 35]]],
    ["Pause.", "He stops before sharing.", [["✋", 50, 45]]],
    ["Look.", "The shadow looks wrong.", [["🔍", 55, 50]]],
    ["Ask.", "He asks Ammi about it.", [["👩", 70, 55]]],
    ["Fake.", "It was made by a computer.", [["🤖", 55, 50]]],
    ["Smart.", "Bilal keeps it to himself.", [["✅", 50, 40], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("make", "recall", "m.fact", mc("A computer program that does clever tasks is...", "AI", [["a toy car", "No."], ["a pencil", "No."]], o("Clever.", "AI.")), mc("Something not real is...", "made-up", [["true", "No."], ["honest", "No."]], o("Not real.", "Made-up."))),
    Q("clues", "recall", "c.fact", mc("A hint to solve something is a...", "clue", [["cape", "No."], ["cake", "No."]], o("Hint.", "Clue.")), mc("To look carefully is to...", "check", [["chew", "No."], ["cheer", "No."]], o("Look.", "Check."))),
    Q("source", "recall", "s.fact", mc("Where information comes from is the...", "source", [["sock", "No."], ["sofa", "No."]], o("From.", "Source.")), mc("Believing someone is safe or right is to...", "trust", [["twist", "No."], ["tap", "No."]], o("Believe.", "Trust."))),
    Q("share", "recall", "h.fact", mc("Sending something to others is to...", "share", [["store", "Keep."], ["stop", "No."]], o("Send.", "Share.")), mc("A person who tells the truth is...", "honest", [["noisy", "No."], ["sleepy", "No."]], o("Truth.", "Honest."))),
    Q("make", "recall", "m.fact2", mc("Which can AI create?", "a drawing", [["a real mountain", "No."], ["a real puppy", "No."]], o("Screen.", "Drawing.")), mc("Where might AI pictures appear?", "on screens", [["only in the sea", "No."], ["only in soil", "No."]], o("Device.", "Screens."))),
    Q("make", "reason", "r.real", mc("Why can't we trust every picture?", "some are made by computers", [["pictures are too small", "No."], ["cameras are sleepy", "No."]], o("Made.", "Computers.")), mc("A dog is driving a bus in a photo. It is likely...", "made-up", [["normal", "No."], ["a school rule", "No."]], o("Impossible.", "Made-up."))),
    Q("clues", "reason", "r.clue", mc("Why do extra fingers matter?", "hands usually have five", [["fingers are funny", "No."], ["they are too short", "No."]], o("Five.", "Five.")), mc("A sign shows jumbled letters. What could it mean?", "AI may have drawn it", [["it is definitely real", "No."], ["it is in French", "Not always."]], o("Odd words.", "Maybe AI."))),
    Q("clues", "reason", "r.more", mc("Why are clues not enough?", "good AI pictures may have none", [["clues are secret", "No."], ["clues are banned", "No."]], o("Perfect.", "No clues.")), mc("A picture has no odd parts. What now?", "check the source too", [["share it", "No."], ["believe it always", "No."]], o("Source.", "Check source."))),
    Q("source", "reason", "r.two", mc("Why check two places?", "one place may be wrong", [["it takes longer on purpose", "No."], ["to make noise", "No."]], o("Wrong.", "Maybe wrong.")), mc("A stranger's post says school is closed. You should...", "ask a grown-up", [["stay home at once", "No."], ["tell everyone", "No."]], o("Check.", "Ask."))),
    Q("share", "reason", "r.think", mc("Why stop before sharing?", "a false picture can fool others", [["phones get tired", "No."], ["it saves paper", "No."]], o("Fool.", "Fool others.")), mc("Why ask 'is it kind?'", "it could upset someone", [["it could be long", "No."], ["it could be blue", "No."]], o("Feelings.", "Upset."))),
    Q("share", "reason", "r.honest", mc("Why say when AI helped you?", "so others know how it was made", [["to sound fancy", "No."], ["to get a prize", "No."]], o("Honest.", "Know.")), mc("Which is honest?", "I used an AI helper for this.", [["I drew every line alone.", "Not if AI helped."], ["Nobody helped at all.", "Not if AI helped."]], o("Truth.", "AI helper."))),
    Q("make", "reason", "m.pick", ms("Which could AI make? Pick two.", ["a picture", "a story"], ["a real tree", "a real rock"], o("Screen.", "Two.")), ms("Which may be made-up? Pick two.", ["a fish on a bicycle", "a cow on the Moon"], ["a child at school", "a cat on a mat"], o("Odd.", "Two."))),
    Q("clues", "reason", "c.pick", ms("Which are clues to check? Pick two.", ["odd shadows", "strange letters"], ["a normal door", "a green leaf"], o("Odd.", "Two.")), ms("Which help you decide? Pick two.", ["where it came from", "looking closely"], ["how bright your room is", "your lunch"], o("Check.", "Two."))),
    Q("source", "reason", "s.pick", ms("Which are good sources? Pick two.", ["a school book", "a trusted teacher"], ["a rumour", "an unknown post"], o("Trusted.", "Two.")), ms("Who can help you check? Pick two.", ["parent", "teacher"], ["stranger online", "random advert"], o("Trusted.", "Two."))),
    Q("make", "apply", "a.tf", tf("AI can make voices and pictures.", true, o("Yes.", "Yes.")), tf("AI pictures are always easy to spot.", false, o("Not always.", "No."))),
    Q("source", "apply", "b.tf", tf("Checking the source helps you decide.", true, o("Yes.", "Yes.")), tf("Any picture on a phone must be true.", false, o("Not true.", "No."))),
    Q("share", "apply", "c.tf", tf("It is wise to ask a grown-up if unsure.", true, o("Yes.", "Yes.")), tf("Sharing without thinking is a good idea.", false, o("Stop first.", "No."))),
    Q("make", "apply", "d.st", st("Type the two letter word for clever computer programs.", ["AI"], o("Two letters.", "AI.")), st("Type the word for not real.", ["made-up", "fake", "made up"], o("m...", "made-up."))),
    Q("source", "apply", "e.st", st("Type the word for where something comes from.", ["source"], o("s...", "source.")), st("Type the word for believing someone is safe.", ["trust"], o("t...", "trust."))),
    Q("share", "apply", "f.st", st("Type the word for telling the truth.", ["honest"], o("h...", "honest.")), st("Type the word for sending to others.", ["share", "sharing"], o("sh...", "share."))),
    Q("clues", "apply", "g.fill", fill("Finish the check.", "Look for {b1} and ask about the {b2}.", [["clues", "crumbs", "clouds"], ["source", "sauce", "sofa"]], o("Check.", "clues, source.")), fill("Finish the sharing rule.", "Stop, {b1}, then {b2}.", [["think", "sleep", "sing"], ["decide", "shout", "hide"]], o("Care.", "think, decide."))),
    Q("make", "apply", "h.fill", fill("Finish the fact.", "A computer can make a {b1} that looks {b2}.", [["picture", "mango", "puddle"], ["real", "wet", "hot"]], o("Screen.", "picture, real.")), fill("Finish this fact.", "Not everything that looks {b1} is {b2}.", [["true", "big", "soft"], ["true", "loud", "cold"]], o("Think.", "true, true."))),
    Q("clues", "apply", "i.match", mat("Match clue to problem.", [["six fingers", "odd hand"], ["mixed letters", "odd sign"], ["two shadows", "odd light"]], o("Odd.", "Right pairs.")), mat("Match idea to action.", [["unsure", "ask grown-up"], ["odd detail", "look closer"], ["unkind", "do not share"]], o("Do.", "Right pairs."))),
    Q("source", "apply", "j.match", mat("Match source to trust.", [["school book", "good"], ["rumour", "weak"], ["teacher", "helpful"]], o("Trust.", "Right pairs.")), mat("Match word to meaning.", [["AI", "clever program"], ["source", "where from"], ["honest", "truthful"]], o("Words.", "Right pairs."))),
    Q("share", "apply", "k.order", ord("Order what to do with a surprising picture.", ["stop", "check", "decide"], o("Stop first.", "Right order.")), ord("Order these checks.", ["look closely", "find source", "ask a grown-up"], o("Look first.", "Right order."))),
    Q("make", "apply", "l.order", ord("Order making an AI picture.", ["type a wish", "computer makes it", "you look at it"], o("Ask first.", "Right order.")), ord("Order from most to least trusted.", ["school book", "friend's guess", "stranger's post"], o("Checked first.", "Right order."))),
    Q("make", "apply", "m.hot", hot("Tap what AI is.", [["🤖", "computer program", 25, 50], ["🌧️", "rain", 75, 50]], ["computer program"], { ...o("Computer.", "program."), labels: true }), hot("Tap the made-up picture.", [["🐟", "fish on a bike", 25, 50], ["🐟", "fish in water", 75, 50]], ["fish on a bike"], { ...o("Odd.", "bike."), labels: true })),
    Q("clues", "apply", "n.hot", hot("Tap the looking tool.", [["🔍", "magnifier", 25, 50], ["🥄", "spoon", 75, 50]], ["magnifier"], { ...o("Look.", "magnifier."), labels: true }), hot("Tap the trusted helper.", [["👩‍🏫", "teacher", 25, 50], ["👻", "unknown", 75, 50]], ["teacher"], { ...o("Trust.", "teacher."), labels: true })),
    Q("share", "apply", "o.slider", sld("Slide the number of checks: stop, think, decide.", { min: 0, max: 6, step: 1 }, 3, 0, o("Count.", "3.")), sld("Check 2 places, then ask 1 grown-up. Slide steps.", { min: 0, max: 6, step: 1 }, 3, 0, o("2+1.", "3."))),
    Q("source", "apply", "p.slider", sld("You found 4 sources and 1 was unsure. Slide good ones.", { min: 0, max: 8, step: 1 }, 3, 0, o("4−1.", "3.")), sld("Out of 6 pictures, 2 were made-up. Slide real ones.", { min: 0, max: 8, step: 1 }, 4, 0, o("6−2.", "4."))),
  ],
})];
