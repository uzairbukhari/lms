// Class 2 General Knowledge topic 8: the Five Pillars and Ramadan. No religious text quoted.
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const pillars = {
  id: "pillars", kind: "learn", title: "The Five Pillars",
  words: { pillar: "A strong support, or one of the five main duties.", shahadah: "The declaration of faith.", salah: "The five daily prayers." },
  stops: [
    ["Five supports", "Islam has five **pillar**s.", "The first is the **shahadah**. The second is **salah**.",
      [X("Like a building", "home", ["Faith", "Shahadah comes first.", [["1️⃣", 25, 55]]], ["Prayer", "Salah five times a day.", [["2️⃣", 45, 55]]], ["Three more", "Charity, fasting and Hajj.", [["3️⃣", 65, 55], ["4️⃣", 78, 55], ["5️⃣", 91, 55]]])],
      mc("How many pillars are there?", "five", [["three", "Count again."], ["seven", "No."]], o("Five.", "five."))],
    ["Daily prayer", "Muslims pray five times each day.", "Before prayer we wash. This is wudu.",
      [P(1, "A prayer mat is a clean place to pray.", "A prayer mat."), E("Five times.", "🕰️", "Morning to night.")],
      tf("Muslims pray five times a day.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Five pillars", "Faith and prayer", "Wash before prayer"],
  mini: [
    mc("Daily prayer is called...", "salah", [["sawm", "Fasting."], ["zakah", "Charity."]], o("Pray.", "salah.")),
    mc("How often is salah each day?", "five times", [["once", "No."], ["twice", "No."]], o("Five.", "five.")),
    tf("Washing before prayer is called wudu.", true, o("Yes.", "Yes.")),
  ],
};

const give = {
  id: "give", kind: "try", title: "Giving and pilgrimage",
  words: { zakah: "Giving a share of wealth to those in need.", Hajj: "The pilgrimage to Makkah." },
  stops: [
    ["Charity", "**Zakah** is giving to people in need.", "Sharing helps our community.",
      [X("Sharing", "town", ["Coins", "Some money is set aside.", [["🪙", 35, 55]]], ["Give", "It goes to people who need it.", [["🤝", 65, 55]]])],
      mc("Zakah means...", "giving to those in need", [["keeping all money", "No."], ["playing games", "No."]], o("Share.", "give."))],
    ["Pilgrimage", "**Hajj** is a journey to Makkah.", "Those who are able go once in their life.",
      [E("The Kaaba.", "🕋", "Makkah."), HANDS("Make a sharing box with a grown-up.", "Sharing box", ["An empty box", "Paper", "Old toys or coins"], ["Decorate the box.", "Add something to share.", "Ask who could use it.", "Give it with a grown-up."])],
      tf("Hajj is a journey to Makkah.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Zakah is sharing", "Hajj goes to Makkah", "Those able go once"],
  mini: [
    mc("Where do pilgrims go for Hajj?", "Makkah", [["London", "No."], ["Tokyo", "No."]], o("Holy city.", "Makkah.")),
    mc("Which is giving to the needy?", "zakah", [["Hajj", "Pilgrimage."], ["salah", "Prayer."]], o("Share.", "zakah.")),
    tf("Helping others is a good deed.", true, o("Yes.", "Yes.")),
  ],
};

const ramadan = {
  id: "ramadan", kind: "play", title: "The month of Ramadan",
  words: { sawm: "Fasting.", suhoor: "The meal before dawn.", iftar: "The meal at sunset." },
  stops: [
    ["Fasting", "In Ramadan adults **sawm**, which means fasting.", "**Suhoor** is before dawn. **Iftar** is at sunset.",
      [X("A day in Ramadan", "home", ["Dawn", "Suhoor before sunrise.", [["🌅", 30, 40], ["🥣", 40, 60]]], ["Day", "Fasting all day.", [["☀️", 55, 30]]], ["Sunset", "Iftar with dates and water.", [["🌇", 70, 40], ["🌴", 75, 65]]]),
       GAME("Match Ramadan pictures.", "memory_match", "Ramadan pairs", "Find the matching pairs.", ["🌙", "🕌", "🌴", "🥣", "🤲", "🏮"])],
      mc("The meal at sunset is...", "iftar", [["suhoor", "Before dawn."], ["lunch", "Fasting at noon."]], o("Sunset.", "iftar."))],
    ["Kindness", "Ramadan is also for patience and kindness.", "Young children need not fast all day.",
      [P(2, "Dates are a common food at sunset.", "A bowl of dates."), E("A crescent moon.", "🌙", "Ramadan begins.")],
      tf("Young children need not fast the whole day.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Fasting month", "Suhoor and iftar", "Patience and kindness"],
  mini: [
    mc("The meal before dawn is...", "suhoor", [["iftar", "At sunset."], ["dinner", "No."]], o("Before.", "suhoor.")),
    mc("Fasting is also called...", "sawm", [["salah", "Prayer."], ["zakah", "Charity."]], o("Fast.", "sawm.")),
    tf("Ramadan begins with the new crescent moon.", true, o("Yes.", "Yes.")),
  ],
};

const eid = {
  id: "eid", kind: "use", title: "Eid al-Fitr",
  words: { "Eid al-Fitr": "The celebration after Ramadan.", community: "People who live or worship together." },
  stops: [
    ["Celebration", "After Ramadan comes **Eid al-Fitr**.", "People pray together and share sweets.",
      [X("Eid day", "town", ["Prayer", "Families pray together.", [["🕌", 30, 55]]], ["Sweets", "Sweet treats are shared.", [["🍬", 55, 55]]], ["Gifts", "Children may get gifts.", [["🎁", 80, 55]]])],
      mc("What comes after Ramadan?", "Eid al-Fitr", [["Hajj", "Later."], ["summer holiday", "No."]], o("Feast.", "Eid al-Fitr."))],
    ["Together", "Eid is a time to include everyone.", "The **community** looks after people in need.",
      [E("Hands holding.", "🤲", "Sharing."), P(3, "Lanterns light up festive evenings.", "A glowing lantern.")],
      tf("Eid is a time to remember people in need.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Eid follows Ramadan", "Pray and share", "Include everyone"],
  mini: [
    mc("On Eid al-Fitr people...", "pray and celebrate", [["stay in bed all day", "No."], ["fast again", "No fasting on Eid."]], o("Joy.", "celebrate.")),
    mc("A community is...", "people who live or worship together", [["a kind of fruit", "No."], ["one person alone", "No."]], o("Together.", "people.")),
    tf("Eid al-Fitr is after Ramadan.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "general-knowledge-class-2-ramadan-and-the-five-pillars", subject: "general-knowledge", cls: 2, topic: 8, title: "Ramadan and the Five Pillars", unit: "World faiths",
  summary: "Learn the Five Pillars of Islam, Ramadan fasting and Eid al-Fitr.",
  objectives: ["Name the five pillars", "Explain zakah and Hajj", "Describe Ramadan", "Describe Eid al-Fitr"],
  can: ["I can name five pillars", "I can explain sharing", "I can tell suhoor from iftar", "I can talk about Eid"],
  real: "Families practise these in daily life and each year.",
  std: [NC("RE.KS2.I", "Understand key beliefs and practices of Islam, including the Five Pillars")],
  warm: [mc("Sumer wrote on...", "clay", [["paper", "Later."], ["screens", "No."]], o("Last topic.", "clay.")), mc("A kind act is...", "sharing", [["grabbing", "No."], ["shouting", "No."]], o("Give.", "sharing.")), tf("Muslims are people who follow Islam.", true, o("Yes.", "Yes."))],
  parts: [pillars, give, ramadan, eid],
  oak: { programme: "religious-education-primary-year-3", units: ["the-five-pillars-of-islam"], lessons: ["the-five-pillars", "ramadan-and-eid"], words: ["salah", "zakah", "Ramadan"],
    mis: [["Children may think Muslims eat nothing all month", ["q9", "q24"]], ["Children may mix up the two Eids", ["q11", "q22"]], ["Children may think children must always fast", ["q10", "q14"]]] },
  clip: { title: "Hana's first Eid sweets", caption: "Hana helps get ready for Eid.", backdrop: "home", scenes: [
    ["Moon.", "Hana looks for the new moon.", [["👧", 30, 55, "Hana"], ["🌙", 70, 30]]],
    ["Month.", "It is the month of Ramadan.", [["📅", 50, 55]]],
    ["Help.", "She sets dates on a plate.", [["🌴", 50, 55]]],
    ["Sunset.", "Ammi and Abbu break their fast.", [["👩", 30, 55], ["👨", 70, 55]]],
    ["Share.", "Hana takes food to a neighbour.", [["🍲", 50, 55], ["🤝", 75, 55]]],
    ["Eid.", "Then Eid morning arrives.", [["🎉", 50, 40]]],
    ["Joy.", "They pray and share sweets.", [["🍬", 50, 55], ["😊", 75, 55]]],
  ] },
  quiz: [
    Q("pillars", "recall", "p.fact", mc("The five main duties are called the...", "Five Pillars", [["Five Rivers", "No."], ["Five Colours", "No."]], o("Supports.", "Pillars.")), mc("The declaration of faith is the...", "shahadah", [["zakah", "Charity."], ["sawm", "Fasting."]], o("Faith.", "shahadah."))),
    Q("give", "recall", "g.fact", mc("Giving to those in need is...", "zakah", [["salah", "Prayer."], ["iftar", "Meal."]], o("Share.", "zakah.")), mc("The pilgrimage to Makkah is...", "Hajj", [["Eid", "Festival."], ["wudu", "Washing."]], o("Journey.", "Hajj."))),
    Q("ramadan", "recall", "r.fact", mc("Fasting is called...", "sawm", [["salah", "Prayer."], ["zakah", "Charity."]], o("Fast.", "sawm.")), mc("The meal eaten before dawn is...", "suhoor", [["iftar", "Sunset."], ["brunch", "No."]], o("Early.", "suhoor."))),
    Q("eid", "recall", "e.fact", mc("The festival after Ramadan is...", "Eid al-Fitr", [["Eid al-Adha", "During Hajj season."], ["Hajj", "Pilgrimage."]], o("Fitr.", "Eid al-Fitr.")), mc("People who worship together form a...", "community", [["library", "Books."], ["forest", "Trees."]], o("Together.", "community."))),
    Q("pillars", "recall", "p.fact2", mc("Which is the daily prayer?", "salah", [["Hajj", "Journey."], ["sawm", "Fast."]], o("Daily.", "salah.")), mc("Washing before prayer is...", "wudu", [["iftar", "Meal."], ["zakah", "Giving."]], o("Wash.", "wudu."))),
    Q("pillars", "reason", "r.why", mc("Why are they called pillars?", "they support a Muslim's faith", [["they are made of stone", "No."], ["they are tall", "No."]], o("Hold up.", "Support.")), mc("Why do Muslims wash before salah?", "to be clean and ready to pray", [["to get wet for fun", "No."], ["to sleep", "No."]], o("Clean.", "Ready."))),
    Q("give", "reason", "r.share", mc("Why is zakah important?", "it helps people in need", [["it makes money vanish", "No."], ["it is a game", "No."]], o("Help.", "Help.")), mc("Ali has extra toys. What fits sharing?", "give one to a child in need", [["hide them all", "No."], ["break them", "No."]], o("Give.", "Share."))),
    Q("give", "reason", "r.hajj", mc("Why do not all Muslims go on Hajj every year?", "it is once, for those who are able", [["Makkah is closed", "No."], ["it is only for children", "No."]], o("Able.", "Once.")), mc("Why do pilgrims travel far?", "Makkah is a holy place", [["to buy cars", "No."], ["to see snow", "No."]], o("Holy.", "Makkah."))),
    Q("ramadan", "reason", "r.meal", mc("Why eat suhoor?", "to have energy for the day's fast", [["to stop fasting", "No."], ["it is the sunset meal", "That is iftar."]], o("Energy.", "Before.")), mc("Why does Ramadan teach patience?", "waiting and fasting take self-control", [["it is very short", "No."], ["it has no rules", "No."]], o("Self-control.", "Waiting."))),
    Q("ramadan", "reason", "r.child", mc("Zainab is seven. Should she fast all day?", "no, young children need not", [["yes, always", "Children are not required."], ["only if it rains", "No."]], o("Young.", "No.")), mc("A sick person in Ramadan...", "does not have to fast", [["must fast anyway", "Health comes first."], ["must fast twice", "No."]], o("Care.", "Exempt."))),
    Q("eid", "reason", "r.eid", mc("Why is Eid a happy day?", "Ramadan is completed and people celebrate", [["school ends", "No."], ["it is winter", "No."]], o("Finish.", "Celebrate.")), mc("Why give to the needy before Eid prayer?", "so they can enjoy Eid too", [["to empty the house", "No."], ["to skip prayer", "No."]], o("Include.", "Share."))),
    Q("pillars", "reason", "p.pick", ms("Which are pillars? Pick two.", ["salah", "zakah"], ["football", "painting"], o("Duties.", "Two.")), ms("Which are about worship? Pick two.", ["prayer", "fasting"], ["shopping", "skipping"], o("Worship.", "Two."))),
    Q("ramadan", "reason", "r.pick", ms("Which happen in Ramadan? Pick two.", ["fasting", "sharing food"], ["ice skating", "planting snow"], o("Ramadan.", "Two.")), ms("Which are meals of Ramadan? Pick two.", ["suhoor", "iftar"], ["brunch", "teatime"], o("Fast meals.", "Two."))),
    Q("eid", "reason", "e.pick", ms("Which happen on Eid? Pick two.", ["prayer together", "sharing sweets"], ["fasting all day", "going to bed at noon"], o("Joy.", "Two.")), ms("Which are kind Eid acts? Pick two.", ["visit neighbours", "help the needy"], ["ignore elders", "keep it all"], o("Kind.", "Two."))),
    Q("pillars", "apply", "a.tf", tf("There are five pillars of Islam.", true, o("Yes.", "Yes.")), tf("Muslims pray only on Fridays.", false, o("Daily.", "No."))),
    Q("give", "apply", "b.tf", tf("Zakah helps people in need.", true, o("Yes.", "Yes.")), tf("Hajj is a journey to Makkah every week.", false, o("Once, if able.", "No."))),
    Q("ramadan", "apply", "c.tf", tf("Muslims can eat after sunset in Ramadan.", true, o("Iftar.", "Yes.")), tf("Suhoor is eaten at midday.", false, o("Before dawn.", "No."))),
    Q("pillars", "apply", "d.st", st("Type the daily prayer word.", ["salah", "salat"], o("s...", "salah.")), st("Type the washing before prayer.", ["wudu"], o("w...", "wudu."))),
    Q("ramadan", "apply", "e.st", st("Type the sunset meal.", ["iftar"], o("i...", "iftar.")), st("Type the pre-dawn meal.", ["suhoor", "sehri"], o("s...", "suhoor."))),
    Q("give", "apply", "f.st", st("Type the city of Hajj.", ["makkah", "mecca"], o("M...", "Makkah.")), st("Type the word for charity.", ["zakah", "zakat"], o("z...", "zakah."))),
    Q("pillars", "apply", "g.fill", fill("Finish the pillars.", "Faith, {b1}, charity, {b2}, pilgrimage.", [["prayer", "play", "paint"], ["fasting", "fishing", "farming"]], o("Order.", "prayer, fasting.")), fill("Finish the prayer fact.", "Muslims pray {b1} times a {b2}.", [["five", "two", "ten"], ["day", "year", "month"]], o("Daily.", "five, day."))),
    Q("ramadan", "apply", "h.fill", fill("Finish the Ramadan fact.", "{b1} is before dawn and {b2} is at sunset.", [["Suhoor", "Iftar", "Lunch"], ["iftar", "suhoor", "brunch"]], o("Meals.", "Suhoor, iftar.")), fill("Finish the festival fact.", "After {b1} comes {b2}.", [["Ramadan", "summer", "Monday"], ["Eid", "rain", "snow"]], o("Festival.", "Ramadan, Eid."))),
    Q("pillars", "apply", "i.match", mat("Match the pillar to its meaning.", [["salah", "prayer"], ["zakah", "charity"], ["sawm", "fasting"]], o("Pillars.", "Right pairs.")), mat("Match the word.", [["wudu", "washing"], ["Hajj", "pilgrimage"], ["shahadah", "faith"]], o("Words.", "Right pairs."))),
    Q("ramadan", "apply", "j.order", ord("Order a Ramadan day.", ["suhoor", "fasting", "iftar"], o("Dawn first.", "Right order.")), ord("Order the months and feast.", ["Ramadan", "Eid al-Fitr", "next month"], o("Ramadan first.", "Right order."))),
    Q("eid", "apply", "k.order", ord("Order Eid morning.", ["get ready", "pray", "share sweets"], o("Ready first.", "Right order.")), ord("Order by time.", ["new moon", "month of fasting", "celebration"], o("Moon first.", "Right order."))),
    Q("pillars", "apply", "l.hot", hot("Tap the prayer picture.", [["🤲", "prayer", 30, 50], ["⚽", "football", 70, 50]], ["prayer"], { ...o("Pray.", "prayer."), labels: true }), hot("Tap the Ramadan moon.", [["🌙", "crescent", 30, 50], ["☀️", "sun", 70, 50]], ["crescent"], { ...o("New month.", "crescent."), labels: true })),
    Q("give", "apply", "m.hot", hot("Tap the act of charity.", [["🤝", "giving food", 30, 50], ["🙈", "hiding food", 70, 50]], ["giving food"], { ...o("Give.", "give."), labels: true }), hot("Tap where pilgrims go.", [["🕋", "Makkah", 30, 50], ["🗼", "Paris", 70, 50]], ["Makkah"], { ...o("Hajj.", "Makkah."), labels: true })),
    Q("pillars", "apply", "n.slider", sld("Slide to the number of pillars.", { min: 0, max: 10, step: 1 }, 5, 0, o("Five.", "5.")), sld("Slide to the number of daily prayers.", { min: 0, max: 10, step: 1 }, 5, 0, o("Five.", "5."))),
    Q("eid", "apply", "o.slider", sld("Hana shares 8 sweets: 3 given to neighbours. Slide to the rest.", { min: 0, max: 10, step: 1 }, 5, 0, o("8−3.", "5.")), sld("Three families each get 2 dates. Slide to dates used.", { min: 0, max: 12, step: 1 }, 6, 0, o("3×2.", "6."))),
    Q("ramadan", "apply", "p.match", mat("Match the word to its meaning.", [["suhoor", "meal before dawn"], ["iftar", "meal at sunset"], ["Eid", "festival after Ramadan"]], o("Words.", "Right pairs.")), mat("Match the pillar to the action.", [["salah", "praying"], ["zakat", "giving to others"], ["sawm", "fasting"]], o("Pillars.", "Right pairs."))),
  ],
})];
