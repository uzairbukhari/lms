// Class 5 Data & AI topic 9: codes and keeping information safe (CSTA).
import { topic, P, Q, o, X, E, HANDS, GAME, CSTA, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const caesar = {
  id: "caesar", kind: "learn", title: "Shift ciphers",
  words: { cipher: "A method that hides a message.", encrypt: "Change a message into code.", decrypt: "Turn code back into the message." },
  stops: [
    ["Hide a message", "A **cipher** hides a message.", "To **encrypt**, shift each letter forward.",
      [X("Shift by one", "classroom", ["Plain", "The word is CAT.", [["📝", 50, 45, "CAT"]]], ["Code", "Each letter moves one: DBU.", [["🔐", 50, 45, "DBU"]]])],
      mc("Shift A by 1. What do you get?", "B", [["Z", "That is backwards."], ["C", "Two places."]], o("Next.", "B."))],
    ["Read it back", "To **decrypt**, shift backwards.", "DBU becomes CAT.",
      [P(2, "A key opens a lock.", "An old key."), E("A key opens the code.", "🔑", "Reverse it.")],
      tf("Shifting back gives the original message.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Cipher hides", "Shift to encrypt", "Shift back to read"],
  mini: [
    mc("Changing a message into code is to...", "encrypt", [["erase", "No."], ["enlarge", "No."]], o("Hide.", "Encrypt.")),
    mc("Shift by 1: DOG becomes...", "EPH", [["CNF", "Backwards."], ["DPH", "D must move."]], o("Each +1.", "EPH.")),
    tf("Decrypting reverses the shift.", true, o("Yes.", "Yes.")),
  ],
};

const keys = {
  id: "keys", kind: "try", title: "Keys and passwords",
  words: { key: "The secret rule needed to read a code.", password: "A secret word or phrase that protects an account." },
  stops: [
    ["The secret key", "The **key** is the shift number.", "Without it, the code is hard to read.",
      [X("Sender and reader", "home", ["Send", "Aisha encrypts with key 3.", [["👧", 30, 55], ["🔐", 55, 45]]], ["Read", "Yusuf uses key 3 to read it.", [["👦", 70, 55], ["🔓", 55, 45]]]),
       HANDS("Make a code wheel with a grown-up.", "Cipher wheel", ["Two paper circles", "Pin or split pin", "Pencil"], ["Write A to Z on each.", "Fix them in the middle.", "Turn by your key.", "Send a short message."])],
      mc("What must the reader know?", "the key", [["the colour", "No."], ["the weather", "No."]], o("Secret.", "Key."))],
    ["Strong passwords", "A strong **password** is long and hard to guess.", "Mix words, numbers and symbols.",
      [E("A locked box.", "🔒", "Keep it secret.")],
      tf("A long passphrase is stronger than 123.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Key unlocks codes", "Make passwords long", "Keep them secret"],
  mini: [
    mc("Which password is strongest?", "Purple-Tiger-Jumps-42!", [["1234", "Easy."], ["password", "Obvious."]], o("Long.", "Long mix.")),
    mc("Who should know your password?", "you and a trusted grown-up", [["any friend", "No."], ["a stranger online", "No."]], o("Trust.", "Trusted.")),
    tf("Using your name as a password is safe.", false, o("Easy to guess.", "No.")),
  ],
};

const attack = {
  id: "attack", kind: "play", title: "Cracking and safety",
  words: { "brute force": "Trying every possible key.", phishing: "A trick message asking for secrets." },
  stops: [
    ["Guess them all", "**Brute force** tries every key.", "A shift cipher has only 25, so it is weak.",
      [X("Trying keys", "lab", ["One", "Try key 1.", [["🔑", 30, 55, "1"]]], ["Two", "Try key 2.", [["🔑", 50, 55, "2"]]], ["Found", "Key 3 gives real words.", [["✅", 70, 55, "3"]]]),
       GAME("Match security words.", "memory_match", "Safety pairs", "Find the matching pairs.", ["🔐", "🔑", "🎣", "🛡️", "📧", "🔒"])],
      mc("Why is a shift cipher weak?", "there are only a few keys", [["it uses letters", "No."], ["it is too long", "No."]], o("Count.", "Few."))],
    ["Watch out", "**Phishing** tricks ask for secrets.", "Check with a grown-up before clicking.",
      [E("A fishing hook.", "🎣", "Do not take the bait.")],
      tf("A surprise prize message may be a trick.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Short keys are weak", "Spot tricks", "Ask before clicking"],
  mini: [
    mc("A trick asking for your password is...", "phishing", [["fishing", "Real fish."], ["painting", "No."]], o("Trick.", "Phishing.")),
    mc("A link says 'You won! Type your password'. You should...", "not type it and tell a grown-up", [["type it quickly", "No."], ["send it to friends", "No."]], o("Stop.", "Tell.")),
    tf("Trying every key is called brute force.", true, o("Yes.", "Yes.")),
  ],
};

const today = {
  id: "today", kind: "use", title: "Codes today",
  words: { encryption: "Turning data into secret code to protect it.", "two-step": "A second check after the password." },
  stops: [
    ["Secret on the move", "**Encryption** protects messages and payments.", "Only the right device can read them.",
      [X("Safe travel", "town", ["Send", "Your message is locked.", [["📱", 25, 55], ["🔐", 45, 45]]], ["Arrive", "The other phone unlocks it.", [["📱", 75, 55], ["🔓", 60, 45]]])],
      mc("Why encrypt a message?", "so others cannot read it", [["so it is louder", "No."], ["to make it longer only", "No."]], o("Private.", "Private."))],
    ["Extra lock", "**Two-step** checks add a second lock.", "A code on a phone is one example.",
      [P(1, "A phone can give a second code.", "A person holding a phone."), E("Two locks.", "🔏", "Double safety.")],
      tf("A second step makes an account safer.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Encryption protects", "Add a second step", "Stay alert"],
  mini: [
    mc("A second check after a password is...", "two-step verification", [["two-wheel", "No."], ["double paint", "No."]], o("Extra.", "Two-step.")),
    mc("Which uses encryption?", "a secure website", [["a paper aeroplane", "No."], ["a chalk drawing", "No."]], o("Lock.", "Secure site.")),
    tf("Encryption makes data easy for anyone to read.", false, o("Harder.", "No.")),
  ],
};

export const topics = [topic({
  slug: "data-ai-class-5-secret-codes-and-security", subject: "data-ai", cls: 5, topic: 9, title: "Secret Codes and Security", unit: "Cybersecurity",
  summary: "Encrypt with shift ciphers, understand keys, spot tricks and protect accounts.",
  objectives: ["Encrypt and decrypt a message", "Make strong passwords", "Spot phishing", "Know why encryption matters"],
  can: ["I can use a shift cipher", "I can make a strong password", "I can spot a trick", "I can explain encryption"],
  real: "Banks and messaging apps use encryption every day.",
  std: [CSTA("2-NI-06", "Apply multiple methods of encryption to model the secure transmission of information"), CSTA("1B-NI-05", "Discuss real-world cybersecurity problems and how personal information can be protected")],
  warm: [mc("Which keeps an account private?", "a password", [["a poster", "No."], ["a chair", "No."]], o("Secret.", "Password.")), mc("Who can help with a strange message?", "a trusted grown-up", [["a stranger", "No."], ["nobody", "No."]], o("Help.", "Grown-up.")), tf("Some messages are tricks.", true, o("Yes.", "Yes."))],
  parts: [caesar, keys, attack, today],
  oak: { programme: "computing-primary-year-5", units: ["systems-and-searching"], lessons: ["keeping-data-safe"], words: ["encrypt", "password", "phishing"],
    mis: [["Children may think codes are only for spies", ["q9", "q15"]], ["Children may think short passwords are fine", ["q7", "q12"]], ["Children may trust any message that looks official", ["q8", "q20"]]] },
  clip: { title: "The coded note", caption: "Amna and Ali send secret notes.", backdrop: "home", scenes: [
    ["Plan.", "Amna wants a secret note.", [["👧", 35, 55, "Amna"]]],
    ["Key.", "She picks key three.", [["🔑", 55, 45, "3"]]],
    ["Code.", "She shifts every letter.", [["📝", 55, 55]]],
    ["Send.", "Ali gets the strange note.", [["👦", 70, 55, "Ali"]]],
    ["Unlock.", "He shifts back by three.", [["🔓", 50, 45]]],
    ["Warning.", "A pop-up asks his password.", [["⚠️", 50, 45]]],
    ["Safe.", "He closes it and tells Abbu.", [["👨", 50, 55], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("caesar", "recall", "c.fact", mc("A method that hides a message is a...", "cipher", [["circle", "No."], ["chapter", "No."]], o("Hide.", "Cipher.")), mc("Turning code back into words is to...", "decrypt", [["delete", "No."], ["draw", "No."]], o("Back.", "Decrypt."))),
    Q("keys", "recall", "k.fact", mc("The secret rule that unlocks a code is the...", "key", [["keyboard", "Typing."], ["kettle", "No."]], o("Secret.", "Key.")), mc("A secret phrase that protects an account is a...", "password", [["passport", "Travel."], ["pattern", "No."]], o("Secret.", "Password."))),
    Q("attack", "recall", "a.fact", mc("Trying every possible key is called...", "brute force", [["phishing", "Trick."], ["drafting", "No."]], o("All.", "Brute force.")), mc("A fake message that asks for secrets is...", "phishing", [["printing", "No."], ["programming", "No."]], o("Trick.", "Phishing."))),
    Q("today", "recall", "t.fact", mc("Turning data into secret code is...", "encryption", [["encouragement", "No."], ["enlargement", "No."]], o("Lock.", "Encryption.")), mc("A second check after a password is called...", "two-step", [["one-off", "No."], ["half-time", "No."]], o("Extra.", "Two-step."))),
    Q("caesar", "recall", "c.fact2", mc("Shift C forward by 2 to get...", "E", [["A", "Backwards."], ["D", "One place."]], o("Count two.", "E.")), mc("Shift F back by 3 to get...", "C", [["I", "Forward."], ["D", "Two places."]], o("Back three.", "C."))),
    Q("caesar", "reason", "r.order", mc("Why must reader and sender share the shift?", "so the reader can reverse it", [["to make it longer", "No."], ["to hide the paper", "No."]], o("Reverse.", "Same key.")), mc("A code made with shift 5 is read with...", "shift 5 backwards", [["shift 5 forwards", "Further away."], ["no shift", "Still coded."]], o("Reverse.", "Back 5."))),
    Q("keys", "reason", "r.pass", mc("Why is a longer password stronger?", "there are many more guesses to try", [["it looks nicer", "No."], ["it is easier to steal", "No."]], o("Guesses.", "More.")), mc("Why not reuse one password everywhere?", "one leak would open all accounts", [["it is slow to type", "No."], ["it makes it pretty", "No."]], o("All.", "Domino."))),
    Q("attack", "reason", "r.weak", mc("Why can a computer crack a shift cipher fast?", "only 25 keys need trying", [["computers hate letters", "No."], ["keys are secret words", "No."]], o("Few.", "25.")), mc("A message says 'Act now or lose your account!' Why be careful?", "it rushes you to stop thinking", [["it is always true", "No."], ["rush means safe", "No."]], o("Pressure.", "Trick."))),
    Q("attack", "reason", "r.link", mc("How can you check a suspicious message?", "ask a grown-up, do not click", [["reply with your password", "No."], ["click to see", "Risky."]], o("Ask.", "Do not click.")), mc("Which is a warning sign?", "a sender you do not know asking for secrets", [["a birthday card from Nani", "Known."], ["a school timetable", "Normal."]], o("Unknown.", "Secrets."))),
    Q("today", "reason", "r.enc", mc("Why do banks use encryption?", "to keep payment details private", [["to make colours", "No."], ["to print faster", "No."]], o("Private.", "Private.")), mc("Someone intercepts an encrypted message. They see...", "scrambled code", [["clear words", "No."], ["your photos in full", "No."]], o("Locked.", "Scrambled."))),
    Q("today", "reason", "r.two", mc("Why does two-step help if a password leaks?", "the thief also needs the second code", [["it deletes passwords", "No."], ["it hides your name", "No."]], o("Second lock.", "Code needed.")), mc("Where might the second code appear?", "on your phone", [["on a random wall", "No."], ["nowhere", "No."]], o("Device.", "Phone."))),
    Q("keys", "reason", "k.pick", ms("Which make a password stronger? Pick two.", ["more characters", "mixed symbols"], ["using 'abc'", "using your name"], o("Hard.", "Two.")), ms("Which should stay secret? Pick two.", ["your password", "your key"], ["your favourite colour", "the day of week"], o("Secret.", "Two."))),
    Q("attack", "reason", "a.pick", ms("Which are warning signs? Pick two.", ["urgent threats", "asking for a password"], ["a signed school note", "a friendly wave"], o("Trick.", "Two.")), ms("Which are safe actions? Pick two.", ["close the pop-up", "tell an adult"], ["type your PIN", "share the code"], o("Safe.", "Two."))),
    Q("today", "reason", "t.pick", ms("Which use encryption? Pick two.", ["secure messages", "online payments"], ["chalk notes", "a shout across the room"], o("Digital.", "Two.")), ms("Which make an account safer? Pick two.", ["two-step check", "unique password"], ["a shared password", "writing it on a poster"], o("Protect.", "Two."))),
    Q("caesar", "apply", "a.tf", tf("To encrypt is to change a message into code.", true, o("Yes.", "Yes.")), tf("With shift 1, B becomes A when encrypting.", false, o("C.", "No."))),
    Q("keys", "apply", "b.tf", tf("A key is needed to read many ciphers.", true, o("Yes.", "Yes.")), tf("'qwerty' is a strong password.", false, o("Common.", "No."))),
    Q("attack", "apply", "c.tf", tf("Phishing tries to trick you into sharing secrets.", true, o("Yes.", "Yes.")), tf("Every email that looks official is real.", false, o("Can be faked.", "No."))),
    Q("caesar", "apply", "d.st", st("Shift by 1: type the code for HAT.", ["IBU"], o("Each +1.", "IBU.")), st("Shift back by 1: type the word for DBU.", ["CAT"], o("Each −1.", "CAT."))),
    Q("keys", "apply", "e.st", st("Type the word for the secret that unlocks a code.", ["key"], o("k...", "key.")), st("Type the secret phrase used to sign in.", ["password"], o("p...", "password."))),
    Q("attack", "apply", "f.st", st("Type the word for a fake message that steals secrets.", ["phishing"], o("ph...", "phishing.")), st("Type the word for locking data with code.", ["encryption", "encrypt"], o("enc...", "encryption."))),
    Q("caesar", "apply", "g.fill", fill("Finish the pair.", "To hide, {b1}. To read, {b2}.", [["encrypt", "erase", "eat"], ["decrypt", "delete", "draw"]], o("Pair.", "encrypt, decrypt.")), fill("Finish with shift 2.", "A becomes {b1} and B becomes {b2}.", [["C", "B", "Y"], ["D", "A", "Z"]], o("+2.", "C, D."))),
    Q("today", "apply", "h.fill", fill("Finish the safety rule.", "Use {b1} passwords and a {b2} check.", [["different", "identical", "short"], ["second", "silent", "sleepy"]], o("Safe.", "different, second.")), fill("Finish the message rule.", "If unsure, do not {b1}; ask an {b2}.", [["click", "sleep", "sing"], ["adult", "animal", "alarm"]], o("Stop.", "click, adult."))),
    Q("keys", "apply", "i.match", mat("Match word to meaning.", [["cipher", "hiding method"], ["key", "secret rule"], ["password", "account secret"]], o("Words.", "Right pairs.")), mat("Match the password to strength.", [["1234", "very weak"], ["sunshine", "weak"], ["Blue-Kite-Sings-7!", "strong"]], o("Length.", "Right pairs."))),
    Q("today", "apply", "j.match", mat("Match problem to fix.", [["pop-up asks password", "close it"], ["password leaked", "change it"], ["unsure link", "ask a grown-up"]], o("Fix.", "Right pairs.")), mat("Match term to idea.", [["encryption", "locks data"], ["two-step", "second check"], ["phishing", "trick message"]], o("Words.", "Right pairs."))),
    Q("caesar", "apply", "k.order", ord("Order sending a secret.", ["agree a key", "encrypt message", "friend decrypts"], o("Key first.", "Right order.")), ord("Order these shifts of A.", ["B", "C", "D"], o("Count up.", "Right order."))),
    Q("attack", "apply", "l.order", ord("Order what to do with a suspicious email.", ["stop", "show a grown-up", "delete it"], o("Stop first.", "Right order.")), ord("Order by password strength, weakest first.", ["abc", "apple7", "Red-Mango-River-93!"], o("Short first.", "Right order."))),
    Q("keys", "apply", "m.hot", hot("Tap the key.", [["🔑", "key", 25, 50], ["🎣", "hook", 75, 50]], ["key"], { ...o("Unlock.", "key."), labels: true }), hot("Tap the trick.", [["🔑", "key", 25, 50], ["🎣", "phishing", 75, 50]], ["phishing"], { ...o("Bait.", "phishing."), labels: true })),
    Q("today", "apply", "n.hot", hot("Tap the locked message.", [["🔐", "encrypted", 25, 50], ["📣", "shouted", 75, 50]], ["encrypted"], { ...o("Lock.", "encrypted."), labels: true }), hot("Tap the second check.", [["📱", "phone code", 25, 50], ["🧢", "cap", 75, 50]], ["phone code"], { ...o("Extra.", "phone."), labels: true })),
    Q("caesar", "apply", "o.slider", sld("Letters in the alphabet. Slide.", { min: 0, max: 30, step: 1 }, 26, 0, o("A to Z.", "26.")), sld("Shift keys that change a letter. Slide.", { min: 0, max: 30, step: 1 }, 25, 0, o("26−1.", "25."))),
    Q("attack", "apply", "p.slider", sld("A 4-digit PIN: how many digits? Slide.", { min: 0, max: 8, step: 1 }, 4, 0, o("Count.", "4.")), sld("A passphrase has 3 words. Add 1 word. Slide words.", { min: 0, max: 8, step: 1 }, 4, 0, o("3+1.", "4."))),
  ],
})];
