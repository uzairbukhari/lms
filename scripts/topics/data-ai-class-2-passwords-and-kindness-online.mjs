// Class 2 Data & AI topic 8: online safety and kindness (KS2 computing).
import { topic, P, Q, o, X, E, HANDS, GAME, CSTA, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const secret = {
  id: "secret", kind: "learn", title: "Secret passwords",
  words: { password: "A secret word or code that opens your account.", private: "Only for you and trusted grown-ups.", strong: "Hard for others to guess." },
  stops: [
    ["Like a key", "A **password** is like a house key.", "Keep it **private**. Do not tell friends.",
      [X("Your key", "home", ["Door", "A key opens your door.", [["🚪", 40, 55], ["🔑", 60, 55]]], ["Lock", "A password locks your account.", [["🔒", 50, 55]]])],
      mc("Who can know your password?", "you and a trusted grown-up", [["everyone", "Too many."], ["strangers", "No."]], o("Private.", "you and grown-up."))],
    ["Make it strong", "A **strong** password is hard to guess.", "Mix words, numbers and symbols.",
      [P(1, "A lock keeps things safe.", "A padlock on a door."), E("A secret code.", "🔐", "Mix it.")],
      tf("123456 is a strong password.", false, o("Too easy.", "No."))],
  ],
  sum: ["Password is private", "Make it strong", "Tell a grown-up"],
  mini: [
    mc("Which is stronger?", "Blue!Tiger7", [["1234", "Very easy."], ["cat", "Short."]], o("Mix.", "mix.")),
    mc("A password should be...", "secret", [["on a poster", "No."], ["shared with the class", "No."]], o("Private.", "secret.")),
    tf("Your name alone is a weak password.", true, o("Easy.", "Yes.")),
  ],
};

const stranger = {
  id: "stranger", kind: "try", title: "Stay safe online",
  words: { stranger: "Someone you do not know in real life.", personal: "About you, like your address." },
  stops: [
    ["Keep it to yourself", "Do not share **personal** details online.", "Your address and school are private.",
      [X("Stop and think", "classroom", ["Ask", "A game asks your address.", [["🏠", 35, 55], ["❓", 60, 40]]], ["Stop", "Do not type it.", [["✋", 50, 55]]], ["Tell", "Tell a grown-up.", [["👩", 65, 55]]])],
      mc("Which is personal?", "your home address", [["a cartoon", "Not about you."], ["the colour blue", "No."]], o("About you.", "address."))],
    ["Strangers", "A **stranger** online may not be who they say.", "Tell a grown-up if anyone asks to meet.",
      [E("A mask.", "🎭", "Not sure who."), HANDS("Practise with a grown-up.", "Safety role play", ["Paper cards", "A grown-up"], ["Grown-up reads a card.", "You say yes or no.", "Say why.", "Practise telling a grown-up."])],
      tf("Online people are always who they say.", false, o("Not always.", "No."))],
  ],
  sum: ["Keep details private", "Strangers may pretend", "Tell a grown-up"],
  mini: [
    mc("A stranger asks your school name. You...", "say nothing and tell a grown-up", [["tell them", "Unsafe."], ["send a photo", "Unsafe."]], o("Stop.", "Tell.")),
    mc("Someone asks to meet you. You...", "tell a grown-up at once", [["go alone", "Unsafe."], ["keep it secret", "Unsafe."]], o("Tell.", "Tell.")),
    tf("Your address is personal.", true, o("Yes.", "Yes.")),
  ],
};

const kind = {
  id: "kind", kind: "play", title: "Kind words online",
  words: { kindness: "Being gentle and helpful.", "screen time": "Time spent looking at screens." },
  stops: [
    ["Think before you post", "Online, **kindness** matters too.", "Would you say it to their face?",
      [X("Two messages", "classroom", ["Unkind", "A mean message hurts.", [["😢", 40, 55]]], ["Kind", "A kind one cheers.", [["😊", 65, 55]]]),
       GAME("Match kind actions.", "memory_match", "Kind pairs", "Find the matching pairs.", ["😊", "🤝", "💬", "👍", "❤️", "🌟"])],
      mc("Which message is kind?", "Great drawing, well done!", [["That is rubbish.", "Hurtful."], ["You are slow.", "Hurtful."]], o("Kind.", "Kind."))],
    ["Balance", "Limit your **screen time**.", "Play, pray, sleep and chat with family too.",
      [E("A balance of activities.", "⚖️", "Play and rest.")],
      tf("Breaks from screens are healthy.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Be kind", "Think first", "Take breaks"],
  mini: [
    mc("Before posting you should ask...", "is it kind and true?", [["is it long?", "No."], ["is it loud?", "No."]], o("Kind.", "kind, true.")),
    mc("If someone is unkind online you should...", "tell a trusted grown-up", [["be unkind back", "Makes it worse."], ["keep it secret", "Get help."]], o("Help.", "Tell.")),
    tf("Unkind words online can hurt.", true, o("Yes.", "Yes.")),
  ],
};

const help = {
  id: "help", kind: "use", title: "Getting help",
  words: { "trusted adult": "A grown-up you know and feel safe with.", report: "Tell someone about a problem." },
  stops: [
    ["Who to tell", "A **trusted adult** can help you.", "Ammi, Abbu or a teacher.",
      [X("Help circle", "home", ["Mum", "Ammi can help.", [["👩", 30, 55]]], ["Dad", "Abbu can help.", [["👨", 50, 55]]], ["Teacher", "A teacher can help.", [["🧑‍🏫", 70, 55]]])],
      mc("Which is a trusted adult?", "your teacher", [["an online stranger", "Not known."], ["an advert", "Not a person."]], o("Known.", "teacher."))],
    ["Report it", "You can **report** and block with help.", "You are never in trouble for telling.",
      [P(2, "A family can talk about safety together.", "A family looking at a screen."), E("A shield.", "🛡️", "Safe.")],
      tf("It is right to tell a grown-up about a problem.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Trusted adults help", "Report and block", "Never in trouble for telling"],
  mini: [
    mc("To report something means to...", "tell someone about it", [["hide it", "No."], ["copy it", "No."]], o("Tell.", "tell.")),
    mc("A scary message appears. First...", "stop and tell a grown-up", [["reply fast", "No."], ["share it", "No."]], o("Stop.", "Tell.")),
    tf("You can ask for help any time.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "data-ai-class-2-passwords-and-kindness-online", subject: "data-ai", cls: 2, topic: 8, title: "Passwords and Kindness Online", unit: "Online safety",
  summary: "Keep accounts and details safe, and be kind online.",
  objectives: ["Make strong passwords", "Keep personal details private", "Be kind online", "Know who to tell"],
  can: ["I can make a password", "I can keep secrets safe", "I can post kindly", "I can ask for help"],
  real: "Tablets and games need safe, kind users.",
  std: [CSTA("1B-IC-20", "Seek diverse perspectives for the purpose of improving computational artifacts"), CSTA("1B-NI-05", "Discuss real-world cybersecurity problems and how personal information can be protected")],
  warm: [mc("A loop repeats...", "steps", [["colours only", "No."], ["nothing", "No."]], o("Last topic.", "steps.")), mc("Which is a device?", "a tablet", [["a chair", "No."], ["a mango", "No."]], o("Screen.", "tablet.")), tf("Kind words make people happy.", true, o("Yes.", "Yes."))],
  parts: [secret, stranger, kind, help],
  oak: { programme: "computing-primary-year-3", units: ["online-safety-passwords"], lessons: ["strong-passwords", "being-kind-online"], words: ["password", "private", "report"],
    mis: [["Children may think a friend can have their password", ["q6", "q15"]], ["Children may think online people are always honest", ["q8", "q14"]], ["Children may hide problems to avoid trouble", ["q11", "q25"]]] },
  clip: { title: "Sana and the game", caption: "Sana learns what to keep private.", backdrop: "home", scenes: [
    ["Game.", "Sana plays a new tablet game.", [["👧", 30, 55, "Sana"], ["📱", 65, 55]]],
    ["Ask.", "The game asks her address.", [["🏠", 50, 40], ["❓", 70, 40]]],
    ["Stop.", "Sana does not type it.", [["✋", 50, 55]]],
    ["Tell.", "She calls Ammi.", [["👩", 65, 55, "Ammi"]]],
    ["Check.", "Ammi checks the game.", [["🔎", 50, 55]]],
    ["Safe.", "They change the settings.", [["🔒", 50, 55]]],
    ["Good.", "Ammi is proud of Sana.", [["😊", 40, 55], ["🌟", 65, 40]]],
  ] },
  quiz: [
    Q("secret", "recall", "s.fact", mc("A secret word that opens your account is a...", "password", [["passport", "Travel."], ["parcel", "No."]], o("Key.", "password.")), mc("Only you and trusted grown-ups see it: it is...", "private", [["public", "For all."], ["printed", "No."]], o("Secret.", "private."))),
    Q("stranger", "recall", "t.fact", mc("Someone you do not know is a...", "stranger", [["cousin", "Known."], ["sister", "Known."]], o("Unknown.", "stranger.")), mc("Facts about you like address are...", "personal details", [["cartoons", "No."], ["colours", "No."]], o("You.", "personal."))),
    Q("kind", "recall", "k.fact", mc("Being gentle and helpful is...", "kindness", [["bragging", "No."], ["teasing", "Unkind."]], o("Gentle.", "kindness.")), mc("Time on screens is...", "screen time", [["sleep time", "Sleeping."], ["meal time", "Food."]], o("Screen.", "screen time."))),
    Q("help", "recall", "h.fact", mc("Telling someone about a problem is to...", "report", [["repeat", "Again."], ["record", "No."]], o("Tell.", "report.")), mc("A grown-up you feel safe with is a...", "trusted adult", [["stranger", "Unknown."], ["robot", "No."]], o("Safe.", "trusted adult."))),
    Q("secret", "recall", "s.fact2", mc("A password hard to guess is...", "strong", [["weak", "Easy."], ["short", "Easy."]], o("Hard.", "strong.")), mc("A password works like a...", "key", [["spoon", "No."], ["ball", "No."]], o("Lock.", "key."))),
    Q("secret", "reason", "r.share", mc("Why not tell friends your password?", "they could use your account", [["friends are bad", "Not the point."], ["it makes it stronger", "No."]], o("Access.", "Account.")), mc("Why avoid your birthday as a password?", "people can guess it", [["it is too long", "No."], ["it is secret", "Many know it."]], o("Guessable.", "Guess."))),
    Q("secret", "reason", "r.strong", mc("Why mix letters, numbers and symbols?", "there are far more options to guess", [["it looks pretty", "No."], ["it types faster", "No."]], o("More.", "Options.")), mc("Which is the weakest?", "abc", [["Mango!7river", "Long mix."], ["Red#Cat92", "Mix."]], o("Short.", "abc."))),
    Q("stranger", "reason", "r.meet", mc("Why tell a grown-up about meeting requests?", "a stranger may pretend", [["to make more friends", "No."], ["to hide it", "No."]], o("Safety.", "Pretend.")), mc("Why not send photos to strangers?", "you cannot control where they go", [["photos are heavy", "No."], ["it saves battery", "No."]], o("Spread.", "Spread."))),
    Q("kind", "reason", "r.face", mc("Why think before posting?", "words can hurt and stay online", [["it uses paper", "No."], ["it is loud", "No."]], o("Lasting.", "Hurt.")), mc("Why is teasing online harmful?", "it can upset someone for a long time", [["it makes screens bright", "No."], ["it is silent", "Silence does not remove harm."]], o("Feelings.", "Upset."))),
    Q("kind", "reason", "r.break", mc("Why take screen breaks?", "bodies need movement and rest", [["screens get bored", "No."], ["to use more battery", "No."]], o("Health.", "Rest.")), mc("Which is a good evening choice?", "read with family and sleep on time", [["play games all night", "Tired."], ["eat at the screen late", "Unhealthy."]], o("Balance.", "Family."))),
    Q("help", "reason", "r.help", mc("Why tell even if you made a mistake?", "grown-ups can help fix it", [["you will be punished anyway", "Tell is best."], ["mistakes vanish", "No."]], o("Help.", "Fix.")), mc("Which adult should you not ask about a scary message?", "the stranger who sent it", [["Ammi", "Safe."], ["your teacher", "Safe."]], o("Not safe.", "Stranger."))),
    Q("secret", "reason", "s.pick", ms("Which make a password stronger? Pick two.", ["more characters", "symbols and numbers"], ["your name only", "all the same letter"], o("Harder.", "Two.")), ms("Who may know your password? Pick two.", ["you", "a parent"], ["an online stranger", "the whole class"], o("Trusted.", "Two."))),
    Q("stranger", "reason", "t.pick", ms("Which are personal? Pick two.", ["home address", "school name"], ["favourite colour of sky", "the word tree"], o("You.", "Two.")), ms("Which are safe actions? Pick two.", ["tell a grown-up", "block with help"], ["meet them alone", "send your address"], o("Safe.", "Two."))),
    Q("kind", "reason", "k.pick", ms("Which are kind? Pick two.", ["praising a drawing", "inviting someone in"], ["name calling", "laughing at mistakes"], o("Kind.", "Two.")), ms("Which help balance screen time? Pick two.", ["outdoor play", "family meals"], ["screens at bedtime", "no sleep"], o("Balance.", "Two."))),
    Q("secret", "apply", "a.tf", tf("A password should be private.", true, o("Yes.", "Yes.")), tf("Writing your password on the school wall is safe.", false, o("No.", "No."))),
    Q("stranger", "apply", "b.tf", tf("You should not share your address with strangers.", true, o("Yes.", "Yes.")), tf("Every online person tells the truth.", false, o("No.", "No."))),
    Q("kind", "apply", "c.tf", tf("Kind messages are good online.", true, o("Yes.", "Yes.")), tf("It is fine to be mean because it is only a screen.", false, o("No.", "No."))),
    Q("secret", "apply", "d.st", st("Type the secret word that opens your account.", ["password"], o("p...", "password.")), st("Type the word for hard to guess.", ["strong"], o("s...", "strong."))),
    Q("help", "apply", "e.st", st("Type the word for telling about a problem.", ["report"], o("r...", "report.")), st("Type a grown-up who helps at home: A...", ["ammi", "mum", "mom", "abbu", "dad"], o("Mum or dad.", "Ammi."))),
    Q("kind", "apply", "f.st", st("Type the word for being gentle and helpful.", ["kindness", "kind"], o("k...", "kindness.")), st("Type the thing you say to make someone happy: well ___.", ["done"], o("d...", "done."))),
    Q("secret", "apply", "g.fill", fill("Finish the password rule.", "A password should be {b1} and {b2}.", [["strong", "tiny", "public"], ["private", "shared", "posted"]], o("Safe.", "strong, private.")), fill("Finish the strength tip.", "Mix {b1} with {b2}.", [["letters", "stones", "leaves"], ["numbers", "sand", "rain"]], o("Mix.", "letters, numbers."))),
    Q("help", "apply", "h.fill", fill("Finish the safety step.", "First {b1}, then {b2} a grown-up.", [["stop", "share", "hide"], ["tell", "trick", "ignore"]], o("Stop, tell.", "stop, tell.")), fill("Finish the kind rule.", "Think: is it {b1} and is it {b2}?", [["kind", "loud", "long"], ["true", "red", "tiny"]], o("Kind, true.", "kind, true."))),
    Q("secret", "apply", "i.match", mat("Match the word.", [["password", "secret key"], ["private", "only yours"], ["strong", "hard to guess"]], o("Words.", "Right pairs.")), mat("Match the action.", [["mean message", "tell a grown-up"], ["kind message", "say thank you"], ["meeting request", "refuse and tell"]], o("Actions.", "Right pairs."))),
    Q("stranger", "apply", "j.match", mat("Match safe or unsafe.", [["keeping address secret", "safe"], ["sending photos to strangers", "unsafe"], ["telling Abbu", "helpful"]], o("Think.", "Right pairs.")), mat("Match the helper.", [["teacher", "school"], ["Ammi", "home"], ["report button", "app"]], o("Where.", "Right pairs."))),
    Q("help", "apply", "k.order", ord("Order the safety steps.", ["stop", "tell a grown-up", "block it"], o("Stop first.", "Right order.")), ord("Order making a password.", ["pick words", "add numbers", "keep it secret"], o("Words first.", "Right order."))),
    Q("kind", "apply", "l.order", ord("Order thinking before posting.", ["write it", "check it is kind", "then send"], o("Check before send.", "Right order.")), ord("Order by strength, weakest first.", ["abc", "abc123", "Mango!7river"], o("Short first.", "Right order."))),
    Q("secret", "apply", "m.hot", hot("Tap the strongest password.", [["🔓", "cat", 25, 50], ["🔒", "Kite!42sky", 75, 50]], ["Kite!42sky"], { ...o("Mix.", "Kite!42sky."), labels: true }), hot("Tap the weakest password.", [["🔓", "1111", 25, 50], ["🔒", "Fish#8moon", 75, 50]], ["1111"], { ...o("Same.", "1111."), labels: true })),
    Q("stranger", "apply", "n.hot", hot("Tap who you can tell.", [["👩", "Ammi", 30, 50], ["🎭", "stranger", 70, 50]], ["Ammi"], { ...o("Trusted.", "Ammi."), labels: true }), hot("Tap what is private.", [["🏠", "my address", 30, 50], ["🌤️", "the weather", 70, 50]], ["my address"], { ...o("Private.", "address."), labels: true })),
    Q("secret", "apply", "o.slider", sld("Red7! Count the characters.", { min: 0, max: 10, step: 1 }, 5, 0, o("R,e,d,7,!.", "5.")), sld("Bird12! Count the characters.", { min: 0, max: 10, step: 1 }, 7, 0, o("Seven.", "7."))),
    Q("kind", "apply", "p.slider", sld("Sana plays 20 minutes, then 15 more. Slide.", { min: 0, max: 60, step: 5 }, 35, 0, o("20+15.", "35.")), sld("Rule: 45 minutes. Used 30. Slide to minutes left.", { min: 0, max: 60, step: 5 }, 15, 0, o("45−30.", "15."))),
  ],
})];
