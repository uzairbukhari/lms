// Class 5 GK topic 11: how countries are run (civics).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const gov = {
  id: "gov", kind: "learn", title: "Why governments?",
  words: { government: "The group that runs a country.", law: "A rule everyone must follow.", citizen: "A member of a country." },
  stops: [
    ["Who runs it?", "A **government** makes big decisions.", "Roads, schools and hospitals.",
      [X("Services", "town", ["Road", "Roads are built.", [["🛣️", 30, 60]]], ["School", "Schools are run.", [["🏫", 55, 50]]], ["Care", "Hospitals help.", [["🏥", 80, 50]]])],
      mc("Which is a job of government?", "running schools and hospitals", [["painting your room", "Family."], ["choosing your breakfast", "Family."]], o("Public.", "Services."))],
    ["Laws", "**Law**s keep people safe and fair.", "Every **citizen** has rights and duties.",
      [E("A scale.", "⚖️", "Fairness.")],
      tf("Laws apply to leaders too.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Government serves", "Laws protect", "Citizens matter"],
  mini: [
    mc("A rule everyone must follow is a...", "law", [["hobby", "No."], ["joke", "No."]], o("Rule.", "Law.")),
    mc("A member of a country is a...", "citizen", [["tourist", "Visitor."], ["pilot", "Job."]], o("Belong.", "Citizen.")),
    tf("Governments only make parks.", false, o("Much more.", "No.")),
  ],
};

const vote = {
  id: "vote", kind: "try", title: "Choosing leaders",
  words: { democracy: "A system where people choose their leaders.", election: "A vote to choose who leads.", vote: "Your choice in an election." },
  stops: [
    ["People choose", "In a **democracy**, people choose.", "They **vote** in an **election**.",
      [X("Voting", "classroom", ["Ballot", "Mark your paper.", [["🗳️", 35, 55]]], ["Count", "Count the votes.", [["🔢", 70, 55]]])],
      mc("A vote to choose leaders is an...", "election", [["exhibition", "Show."], ["expedition", "Journey."]], o("Choose.", "Election."))],
    ["Fair voting", "Votes are usually secret.", "Adults vote; Pakistan's voting age is 18.",
      [HANDS("Hold a class vote with family.", "Secret ballot", ["Paper slips", "A box"], ["Choose two options.", "Each writes one in secret.", "Count the slips.", "Say why secrecy helps."]), E("A locked box.", "🔒", "Secret.")],
      tf("A secret ballot helps people choose freely.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Democracy: people choose", "Secret ballot", "Count fairly"],
  mini: [
    mc("A system where people choose leaders is...", "democracy", [["monopoly", "Trade."], ["monsoon", "Rain."]], o("People.", "Democracy.")),
    mc("Your choice in an election is your...", "vote", [["vase", "No."], ["vent", "No."]], o("Choice.", "Vote.")),
    tf("In a democracy leaders can be changed by voting.", true, o("Yes.", "Yes.")),
  ],
};

const parts = {
  id: "parts", kind: "play", title: "Three branches",
  words: { parliament: "The group that makes laws.", executive: "Those who carry out laws.", judiciary: "Courts and judges." },
  stops: [
    ["Share the power", "**Parliament** makes laws.", "The **executive** carries them out.",
      [X("Branches", "town", ["Make", "Parliament debates laws.", [["🏛️", 25, 50]]], ["Do", "Government acts.", [["🧑‍💼", 55, 50]]], ["Judge", "Courts decide.", [["⚖️", 80, 50]]]),
       GAME("Match the civic ideas.", "memory_match", "Civic pairs", "Find the matching pairs.", ["🏛️", "🗳️", "⚖️", "🏫", "🛣️", "🏥"])],
      mc("Which makes laws?", "parliament", [["a school", "Teaches."], ["a bakery", "Bakes."]], o("Make.", "Parliament."))],
    ["Judges", "The **judiciary** settles disputes.", "Splitting power stops unfairness.",
      [E("A gavel.", "🔨", "Decide.")],
      tf("Judges decide if laws were broken.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Make, carry out, judge", "Power is shared", "Courts protect rights"],
  mini: [
    mc("Courts and judges form the...", "judiciary", [["jury room only", "Part."], ["journal", "No."]], o("Judge.", "Judiciary.")),
    mc("Those who carry out laws are the...", "executive", [["editors", "No."], ["explorers", "No."]], o("Do.", "Executive.")),
    tf("One person should hold all power with no checks.", false, o("Share it.", "No.")),
  ],
};

const local = {
  id: "local", kind: "use", title: "Near you",
  words: { "local government": "Leaders for a town or district.", "responsibility": "A duty you should carry out." },
  stops: [
    ["Close to home", "**Local government** looks after towns.", "Parks, rubbish and water.",
      [X("Town jobs", "town", ["Clean", "Rubbish is collected.", [["🚛", 30, 55]]], ["Water", "Pipes bring water.", [["🚰", 55, 55]]], ["Park", "Parks are kept.", [["🌳", 80, 50]]])],
      mc("Who usually collects town rubbish?", "local government", [["the moon", "No."], ["a museum", "No."]], o("Town.", "Local."))],
    ["Your part", "You have **responsibility** too.", "Obey rules and care for places.",
      [P(1, "Governments often work in grand buildings.", "A government building with a dome."), P(2, "Voting booths let people choose in private.", "A voting booth."), P(3, "Caring for a park is a citizen's duty.", "A tidy path lined with trees."), E("A helping hand.", "🤝", "Help.")],
      tf("Children can help keep their area clean.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Local services", "Rights and duties", "You can help"],
  mini: [
    mc("A duty you should carry out is a...", "responsibility", [["recipe", "No."], ["rumour", "No."]], o("Duty.", "Responsibility.")),
    mc("Which is a citizen's duty?", "keeping streets clean", [["breaking signs", "No."], ["ignoring laws", "No."]], o("Care.", "Clean.")),
    tf("Rights often come with responsibilities.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "general-knowledge-class-5-how-countries-are-run", subject: "general-knowledge", cls: 5, topic: 11, title: "How Countries Are Run", unit: "Citizenship",
  summary: "Discover governments, laws, voting, the three branches and your part as a citizen.",
  objectives: ["Explain government and laws", "Describe elections", "Name the branches", "Know civic duties"],
  can: ["I can say what government does", "I can explain voting", "I can name three branches", "I can describe my duties"],
  real: "Elections and laws affect schools, roads and water.",
  std: [NC("5C1", "Understand what democracy is and about the basic institutions that support it"), NC("5C2", "Recognise rules and laws and their purposes")],
  warm: [mc("Who founded the Mughal Empire?", "Babur", [["Akbar", "Later."], ["Humayun", "Son."]], o("First.", "Babur.")), mc("A capital city is where...", "government usually sits", [["all farms are", "No."], ["the sea ends", "No."]], o("Seat.", "Government.")), tf("Schools have rules.", true, o("Yes.", "Yes."))],
  parts: [gov, vote, parts, local],
  oak: { programme: "citizenship-primary-year-5", units: ["democracy"], lessons: ["how-laws-are-made"], words: ["democracy", "election", "parliament"],
    mis: [["Children may think one person decides everything", ["q9", "q12"]], ["Children may think voting is for children now", ["q7", "q19"]], ["Children may think laws are only for citizens, not leaders", ["q6", "q16"]]] },
  clip: { title: "Class council day", caption: "A class chooses a helper.", backdrop: "classroom", scenes: [
    ["Meet.", "The class needs a helper.", [["👩‍🏫", 30, 55, "Miss Shah"], ["🙋", 65, 55]]],
    ["Ideas.", "Fatima and Omar stand.", [["👧", 35, 55, "Fatima"], ["👦", 65, 55, "Omar"]]],
    ["Speak.", "Each shares a plan.", [["💬", 55, 40]]],
    ["Vote.", "Pupils vote in secret.", [["🗳️", 55, 55]]],
    ["Count.", "The votes are counted.", [["🔢", 55, 45]]],
    ["Win.", "One is chosen fairly.", [["🏅", 55, 45]]],
    ["Work.", "Then everyone helps.", [["🤝", 55, 55]]],
  ] },
  quiz: [
    Q("gov", "recall", "g.fact", mc("The group that runs a country is the...", "government", [["orchestra", "Music."], ["library", "Books."]], o("Run.", "Government.")), mc("A rule all must obey is a...", "law", [["wish", "No."], ["myth", "No."]], o("Rule.", "Law."))),
    Q("vote", "recall", "v.fact", mc("Where people choose leaders by voting is a...", "democracy", [["desert", "Land."], ["dynasty", "Family rule."]], o("People.", "Democracy.")), mc("The voting event is an...", "election", [["eruption", "Volcano."], ["erosion", "Rocks."]], o("Choose.", "Election."))),
    Q("parts", "recall", "p.fact", mc("Which branch makes laws?", "parliament", [["police station", "Enforces."], ["post office", "Mail."]], o("Make.", "Parliament.")), mc("Which branch includes judges?", "judiciary", [["executive", "Carries out."], ["parliament", "Makes."]], o("Judge.", "Judiciary."))),
    Q("local", "recall", "l.fact", mc("Who looks after a town's parks?", "local government", [["the United Nations", "World."], ["a museum", "Exhibits."]], o("Town.", "Local.")), mc("A duty is also called a...", "responsibility", [["reward", "Prize."], ["rainfall", "Weather."]], o("Duty.", "Responsibility."))),
    Q("gov", "recall", "g.fact2", mc("Someone who belongs to a country is its...", "citizen", [["customer", "Shop."], ["passenger", "Travel."]], o("Belong.", "Citizen.")), mc("Which place often holds government?", "the capital city", [["a lighthouse", "No."], ["a cave", "No."]], o("Seat.", "Capital."))),
    Q("gov", "reason", "r.law", mc("Why do we need laws?", "to keep people safe and fair", [["to make life boring", "No."], ["to stop schools", "No."]], o("Safe.", "Safe.")), mc("Why must leaders follow laws too?", "no one should be above the law", [["leaders cannot read", "No."], ["laws are only for children", "No."]], o("Fair.", "Equal."))),
    Q("vote", "reason", "r.vote", mc("Why is voting secret?", "so people choose without pressure", [["to waste paper", "No."], ["to hide the result", "No."]], o("Free.", "Pressure.")), mc("Why count votes carefully?", "so the result is fair", [["to make it take longer", "No."], ["to change votes", "No."]], o("Fair.", "Fair."))),
    Q("vote", "reason", "r.chg", mc("How can people change leaders peacefully?", "by voting in elections", [["by breaking things", "No."], ["by shouting at night", "No."]], o("Vote.", "Elections.")), mc("Most votes win 12 to 8. Who wins?", "the one with 12", [["the one with 8", "Fewer."], ["neither", "No."]], o("More.", "12."))),
    Q("parts", "reason", "r.split", mc("Why split power into branches?", "each can check the others", [["to have more buildings", "No."], ["so no one works", "No."]], o("Check.", "Check.")), mc("A new law is unfair. Who can rule on it?", "the courts", [["the bakery", "No."], ["a zoo", "No."]], o("Judge.", "Courts."))),
    Q("parts", "reason", "r.who", mc("A law is passed. Who puts it into action?", "the executive", [["the judiciary", "Judges."], ["the voters alone", "No."]], o("Do.", "Executive.")), mc("Someone breaks a law. Who decides the outcome?", "a court", [["a shop", "No."], ["a gym", "No."]], o("Judge.", "Court."))),
    Q("local", "reason", "r.local", mc("A broken street light: who to tell?", "the local authority", [["the moon", "No."], ["a distant country", "No."]], o("Local.", "Local.")), mc("Why are local leaders useful?", "they know local needs", [["they live far away", "No."], ["they own all houses", "No."]], o("Near.", "Local."))),
    Q("gov", "reason", "g.pick", ms("Which might government provide? Pick two.", ["schools", "hospitals"], ["your birthday cake", "your shoelaces"], o("Public.", "Two.")), ms("Why have laws? Pick two.", ["safety", "fairness"], ["to stop learning", "to waste time"], o("Good.", "Two."))),
    Q("vote", "reason", "v.pick", ms("Which make an election fair? Pick two.", ["secret voting", "honest counting"], ["bribes", "forcing votes"], o("Fair.", "Two.")), ms("Which are part of democracy? Pick two.", ["voting", "free discussion"], ["no choices", "one person decides forever"], o("People.", "Two."))),
    Q("parts", "reason", "p.pick", ms("Which are branches? Pick two.", ["parliament", "judiciary"], ["bakery", "library"], o("Power.", "Two.")), ms("Which do courts do? Pick two.", ["decide disputes", "protect rights"], ["collect rubbish", "teach maths"], o("Courts.", "Two."))),
    Q("gov", "apply", "a.tf", tf("A government makes decisions for a country.", true, o("Yes.", "Yes.")), tf("Laws are only suggestions.", false, o("Must follow.", "No."))),
    Q("vote", "apply", "b.tf", tf("An election lets people choose leaders.", true, o("Yes.", "Yes.")), tf("Ten-year-olds vote in national elections in Pakistan.", false, o("18.", "No."))),
    Q("parts", "apply", "c.tf", tf("Judges work in the judiciary.", true, o("Yes.", "Yes.")), tf("Parliament's main job is to make bread.", false, o("Laws.", "No."))),
    Q("gov", "apply", "d.st", st("Type the word for a rule all must obey.", ["law"], o("l...", "law.")), st("Type the word for a member of a country.", ["citizen"], o("cit...", "citizen."))),
    Q("vote", "apply", "e.st", st("Type the word for a vote to choose leaders.", ["election"], o("elec...", "election.")), st("Type the voting age in Pakistan.", ["18"], o("Two digits.", "18."))),
    Q("parts", "apply", "f.st", st("Type the group that makes laws.", ["parliament"], o("parl...", "parliament.")), st("Type the word for courts and judges.", ["judiciary"], o("jud...", "judiciary."))),
    Q("vote", "apply", "g.fill", fill("Finish the fact.", "In a {b1}, people {b2} for leaders.", [["democracy", "desert", "dynasty"], ["vote", "cook", "swim"]], o("Choose.", "democracy vote.")), fill("Finish the rule.", "Votes are {b1} and counted {b2}.", [["secret", "loud", "shared"], ["fairly", "slowly only", "never"]], o("Fair.", "secret fairly."))),
    Q("parts", "apply", "h.fill", fill("Finish the branches.", "Parliament {b1} laws; courts {b2} them.", [["makes", "eats", "paints"], ["judge", "sing", "plant"]], o("Jobs.", "makes judge.")), fill("Finish the role.", "The {b1} carries laws {b2}.", [["executive", "editor", "explorer"], ["out", "up", "off"]], o("Do.", "executive out."))),
    Q("parts", "apply", "i.match", mat("Match branch to job.", [["parliament", "make laws"], ["executive", "carry out"], ["judiciary", "judge"]], o("Branches.", "Right pairs.")), mat("Match place to role.", [["court", "decide cases"], ["school", "educate"], ["hospital", "treat"]], o("Public.", "Right pairs."))),
    Q("local", "apply", "j.match", mat("Match service to job.", [["rubbish truck", "cleanliness"], ["water pipe", "water supply"], ["park", "play"]], o("Services.", "Right pairs.")), mat("Match term to meaning.", [["citizen", "member"], ["law", "rule"], ["vote", "choice"]], o("Words.", "Right pairs."))),
    Q("vote", "apply", "k.order", ord("Order an election.", ["candidates share plans", "people vote", "votes are counted"], o("Plans first.", "Right order.")), ord("Order a secret ballot.", ["take a paper", "mark it in private", "put it in the box"], o("Take first.", "Right order."))),
    Q("gov", "apply", "l.order", ord("Order how a law helps.", ["law is made", "people follow it", "streets are safer"], o("Make first.", "Right order.")), ord("Order by size, smallest first.", ["family", "town", "country"], o("Small first.", "Right order."))),
    Q("vote", "apply", "m.hot", hot("Tap the voting box.", [["🗳️", "ballot box", 25, 50], ["📦", "parcel", 75, 50]], ["ballot box"], { ...o("Vote.", "box."), labels: true }), hot("Tap the law symbol.", [["⚖️", "scales of justice", 25, 50], ["🍰", "cake", 75, 50]], ["scales of justice"], { ...o("Fair.", "scales."), labels: true })),
    Q("local", "apply", "n.hot", hot("Tap a responsible act.", [["🚮", "bin it", 25, 50], ["🗑️", "throw on floor", 75, 50]], ["bin it"], { ...o("Clean.", "bin."), labels: true }), hot("Tap what brings water.", [["🚰", "water tap", 25, 50], ["🚲", "bicycle", 75, 50]], ["water tap"], { ...o("Water.", "tap."), labels: true })),
    Q("vote", "apply", "o.slider", sld("14 vote yes, 9 vote no. Slide the margin.", { min: 0, max: 20, step: 1 }, 5, 0, o("14−9.", "5.")), sld("25 pupils, 16 vote A. Slide votes for B.", { min: 0, max: 25, step: 1 }, 9, 0, o("25−16.", "9."))),
    Q("parts", "apply", "p.slider", sld("How many main branches? Slide.", { min: 0, max: 6, step: 1 }, 3, 0, o("Three.", "3.")), sld("Pupils turn 18 in how many years if they are 10?", { min: 0, max: 12, step: 1 }, 8, 0, o("18−10.", "8."))),
  ],
})];
