// Class 5 Science topic 11: heart and circulation (England Year 6 content).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const pump = {
  id: "pump", kind: "learn", title: "The heart pump",
  words: { heart: "A muscle that pumps blood.", "blood vessel": "A tube that carries blood.", circulation: "Blood moving round the body." },
  stops: [
    ["A muscle pump", "The **heart** is a muscle.", "It pumps blood without you thinking.",
      [X("The pump", "lab", ["Heart", "It squeezes and relaxes.", [["❤️", 50, 45]]], ["Body", "Blood goes all round.", [["🧍", 80, 60]]])],
      mc("What is the heart's job?", "to pump blood", [["to digest food", "Stomach."], ["to make thoughts", "Brain."]], o("Pump.", "Blood."))],
    ["Tubes", "Blood travels in **blood vessel**s.", "This journey is **circulation**.",
      [P(1, "A doctor listens to the heart with a stethoscope.", "A stethoscope.")],
      tf("Blood flows through tubes.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Heart is a muscle", "It pumps blood", "Vessels carry it"],
  mini: [
    mc("Blood moving round the body is...", "circulation", [["digestion", "Food."], ["respiration only", "Cells."]], o("Round.", "Circulation.")),
    mc("A tube that carries blood is a...", "blood vessel", [["wind pipe", "Air."], ["nerve", "Signals."]], o("Tube.", "Vessel.")),
    tf("The heart is made of muscle.", true, o("Yes.", "Yes.")),
  ],
};

const vessels = {
  id: "vessels", kind: "try", title: "Arteries and veins",
  words: { artery: "A vessel carrying blood away from the heart.", vein: "A vessel carrying blood back to the heart.", capillary: "A tiny vessel where exchange happens." },
  stops: [
    ["Away and back", "An **artery** carries blood away.", "A **vein** carries it back.",
      [X("Two ways", "lab", ["Away", "Arteries go out.", [["➡️", 35, 40]]], ["Back", "Veins return.", [["⬅️", 65, 65]]])],
      mc("Which carries blood away from the heart?", "artery", [["vein", "Returns."], ["nerve", "Signals."]], o("Away.", "Artery."))],
    ["Tiny ones", "**Capillary** walls are very thin.", "Oxygen and food pass through them.",
      [HANDS("Feel with a grown-up.", "Find your pulse", ["A watch"], ["Put two fingers on your wrist.", "Count beats for 15 seconds.", "Multiply by 4.", "Compare after jumping."]), E("A wrist.", "✋", "Pulse.")],
      mc("Where does oxygen pass into body cells?", "through capillary walls", [["through your hair", "No."], ["through veins only", "No."]], o("Thin.", "Capillaries."))],
  ],
  sum: ["Arteries go away", "Veins come back", "Capillaries swap"],
  mini: [
    mc("A vessel that returns blood is a...", "vein", [["artery", "Away."], ["valve only", "No."]], o("Back.", "Vein.")),
    mc("The smallest vessels are...", "capillaries", [["arteries", "Big."], ["veins", "Bigger."]], o("Tiny.", "Capillaries.")),
    tf("You can feel a pulse at the wrist.", true, o("Yes.", "Yes.")),
  ],
};

const lungs = {
  id: "lungs", kind: "play", title: "Oxygen and waste",
  words: { oxygen: "A gas the body needs.", "carbon dioxide": "A waste gas we breathe out.", nutrient: "A useful part of food." },
  stops: [
    ["Lungs help", "In the lungs, blood picks up **oxygen**.", "It drops off **carbon dioxide**.",
      [X("Swap", "lab", ["In", "Oxygen goes in.", [["🫁", 40, 45]]], ["Out", "Waste gas leaves.", [["💨", 70, 40]]]),
       GAME("Match body ideas.", "memory_match", "Circulation pairs", "Find the matching pairs.", ["❤️", "🫁", "🩸", "💨", "🏃", "🍎"])],
      mc("Where does blood pick up oxygen?", "in the lungs", [["in the stomach", "Food."], ["in the toes", "No."]], o("Air.", "Lungs."))],
    ["Delivery", "Blood delivers **nutrient**s and water too.", "It carries waste away.",
      [P(2, "Fresh food gives nutrients that blood carries.", "Fresh vegetables."), E("A delivery van.", "🚚", "Delivery.")],
      tf("Blood carries food to cells.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Oxygen in the lungs", "Waste gas out", "Delivers nutrients"],
  mini: [
    mc("The waste gas we breathe out is...", "carbon dioxide", [["oxygen", "Needed."], ["helium", "No."]], o("Out.", "Carbon dioxide.")),
    mc("A useful part of food is a...", "nutrient", [["nail", "No."], ["needle", "No."]], o("Food.", "Nutrient.")),
    tf("Cells need oxygen.", true, o("Yes.", "Yes.")),
  ],
};

const healthy = {
  id: "healthy", kind: "use", title: "A healthy heart",
  words: { pulse: "The beat you feel as blood moves.", "exercise": "Activity that makes the body work harder." },
  stops: [
    ["Exercise", "During **exercise**, muscles need more oxygen.", "So the **pulse** speeds up.",
      [X("Beat", "farm", ["Rest", "A calm, slow beat.", [["😌", 30, 55]]], ["Run", "A faster beat.", [["🏃", 70, 55]]])],
      mc("Why does your heart beat faster when running?", "muscles need more oxygen", [["to make you shorter", "No."], ["to stop blood", "No."]], o("More.", "Oxygen."))],
    ["Care", "Active play and good food help.", "Smoking harms the heart and lungs.",
      [P(3, "Running and playing keep the heart strong.", "A child running in the grass."), E("A balanced plate.", "🥗", "Choose well.")],
      tf("Regular activity is good for the heart.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Exercise raises pulse", "Move every day", "Avoid smoke"],
  mini: [
    mc("The beat at your wrist is your...", "pulse", [["pause", "No."], ["palm", "No."]], o("Beat.", "Pulse.")),
    mc("Which helps the heart?", "active play", [["only sitting", "No."], ["breathing smoke", "Harmful."]], o("Move.", "Play.")),
    tf("Resting pulse is usually slower than after running.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "science-class-5-heart-and-circulation", subject: "science", cls: 5, topic: 11, title: "Heart and Circulation", unit: "The human body",
  summary: "Learn how the heart pumps blood, how vessels differ, and how oxygen, nutrients and waste travel.",
  objectives: ["Describe the heart", "Compare vessels", "Explain oxygen transport", "Link exercise and pulse"],
  can: ["I can explain circulation", "I can name vessels", "I can say what blood carries", "I can measure pulse"],
  real: "Doctors check pulse and listen to the heart.",
  std: [NC("6S2", "Identify and name the main parts of the human circulatory system and describe the functions of the heart, blood vessels and blood"), NC("6S2", "Recognise the impact of diet, exercise and lifestyle on the way their bodies function")],
  warm: [mc("Which organ helps you breathe?", "lungs", [["kidneys", "Filter."], ["stomach", "Food."]], o("Air.", "Lungs.")), mc("Food is broken down in the...", "digestive system", [["skeleton", "Frame."], ["skin", "Cover."]], o("Food.", "Digestion.")), tf("Muscles help us move.", true, o("Yes.", "Yes."))],
  parts: [pump, vessels, lungs, healthy],
  oak: { programme: "science-primary-year-6", units: ["circulatory-system"], lessons: ["the-human-heart"], words: ["artery", "vein", "capillary"],
    mis: [["Children may think blood in veins is blue", ["q6", "q17"]], ["Children may think the heart makes blood", ["q1", "q14"]], ["Children may think arteries always carry oxygen-rich blood", ["q9", "q19"]]] },
  clip: { title: "Red the blood cell", caption: "Follow a journey round the body.", backdrop: "lab", scenes: [
    ["Meet.", "Red is a tiny blood cell.", [["🔴", 45, 55, "Red"]]],
    ["Lungs.", "In the lungs Red grabs oxygen.", [["🫁", 55, 45]]],
    ["Pump.", "The heart squeezes Red along.", [["❤️", 55, 45]]],
    ["Artery.", "Red races down an artery.", [["➡️", 55, 55]]],
    ["Drop.", "Red gives oxygen to a muscle.", [["💪", 55, 55]]],
    ["Vein.", "Then Red rides back home.", [["⬅️", 55, 55]]],
    ["Again.", "Then the trip starts again.", [["🔁", 55, 45], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("pump", "recall", "p.fact", mc("The heart is made of...", "muscle", [["bone", "Hard."], ["skin", "Cover."]], o("Squeeze.", "Muscle.")), mc("Blood travels in tubes called...", "blood vessels", [["air sacs", "Lungs."], ["joints", "Bones."]], o("Tubes.", "Vessels."))),
    Q("vessels", "recall", "v.fact", mc("Which vessel brings blood back to the heart?", "vein", [["artery", "Away."], ["nerve", "Signal."]], o("Back.", "Vein.")), mc("Very thin, tiny vessels are...", "capillaries", [["arteries", "Thick."], ["windpipes", "Air."]], o("Swap.", "Capillaries."))),
    Q("lungs", "recall", "l.fact", mc("Which gas do cells need from blood?", "oxygen", [["carbon dioxide", "Waste."], ["neon", "No."]], o("Needed.", "Oxygen.")), mc("Which gas is removed from the blood in the lungs?", "carbon dioxide", [["oxygen", "Picked up."], ["hydrogen", "No."]], o("Waste.", "Carbon dioxide."))),
    Q("healthy", "recall", "h.fact", mc("The beat you can feel at your wrist is your...", "pulse", [["pitch", "Sound."], ["plasma", "Liquid."]], o("Beat.", "Pulse.")), mc("Which lifestyle choice harms the heart?", "smoking", [["walking", "Good."], ["eating vegetables", "Good."]], o("Harm.", "Smoking."))),
    Q("pump", "recall", "p.fact2", mc("The movement of blood round the body is called...", "circulation", [["rotation", "Earth."], ["evaporation", "Water."]], o("Round.", "Circulation.")), mc("Which organ pumps blood?", "heart", [["liver", "Cleans."], ["lung", "Breathes."]], o("Pump.", "Heart."))),
    Q("vessels", "reason", "r.wall", mc("Why are capillary walls thin?", "to let oxygen and food pass through", [["to make them loud", "No."], ["to stop blood", "No."]], o("Pass.", "Thin.")), mc("Why do arteries have thick walls?", "blood comes at high pressure from the heart", [["they hold air", "No."], ["they are bones", "No."]], o("Pressure.", "Thick."))),
    Q("vessels", "reason", "r.dir", mc("A vessel carries blood from the heart to the legs. It is an...", "artery", [["vein", "Returns."], ["airway", "Air."]], o("Away.", "Artery.")), mc("Blood going from legs back up is in a...", "vein", [["artery", "Away."], ["muscle", "Not vessel."]], o("Back.", "Vein."))),
    Q("lungs", "reason", "r.lung", mc("Why does blood go to the lungs?", "to collect oxygen and release waste gas", [["to eat food", "No."], ["to cool hair", "No."]], o("Swap.", "Gases.")), mc("Holding your breath for long, what do your cells miss?", "oxygen", [["bones", "No."], ["light", "No."]], o("Air.", "Oxygen."))),
    Q("lungs", "reason", "r.carry", mc("Why is blood like a delivery service?", "it takes food and oxygen to cells", [["it wears a uniform", "No."], ["it only takes letters", "No."]], o("Delivery.", "Carry.")), mc("Where do nutrients come from before blood carries them?", "digested food", [["the air", "Gas."], ["your clothes", "No."]], o("Food.", "Digestion."))),
    Q("healthy", "reason", "r.exer", mc("Why does breathing and pulse rise in exercise?", "muscles use more oxygen and energy", [["muscles sleep", "No."], ["blood stops", "No."]], o("More.", "Work.")), mc("A fit person's resting pulse is often...", "lower", [["always zero", "No."], ["the fastest", "No."]], o("Strong heart.", "Lower."))),
    Q("healthy", "reason", "r.test", mc("To compare pulse fairly you should...", "rest the same time and count the same way", [["run only once", "Unfair."], ["guess", "No."]], o("Same.", "Fair.")), mc("Why count pulse for 15 seconds then × 4?", "to find beats per minute", [["to find height", "No."], ["to find weight", "No."]], o("60 s.", "Per minute."))),
    Q("pump", "reason", "p.pick", ms("Which does the heart and blood system do? Pick two.", ["carries oxygen", "carries waste away"], ["makes bones bend", "writes memories"], o("Transport.", "Two.")), ms("Which are blood vessels? Pick two.", ["artery", "vein"], ["tendon", "rib"], o("Tubes.", "Two."))),
    Q("lungs", "reason", "l.pick", ms("Which does blood carry to cells? Pick two.", ["oxygen", "nutrients"], ["sunlight", "sound"], o("Supplies.", "Two.")), ms("Which happen in the lungs? Pick two.", ["oxygen goes in", "carbon dioxide leaves"], ["food is chewed", "bones are made"], o("Swap.", "Two."))),
    Q("healthy", "reason", "h.pick", ms("Which keep the heart healthy? Pick two.", ["active play", "balanced food"], ["breathing smoke", "never moving"], o("Good habits.", "Two.")), ms("Which raise pulse? Pick two.", ["running", "skipping"], ["sleeping", "sitting still"], o("Effort.", "Two."))),
    Q("pump", "apply", "a.tf", tf("The heart beats without you choosing.", true, o("Yes.", "Yes.")), tf("The heart is a type of bone.", false, o("Muscle.", "No."))),
    Q("vessels", "apply", "b.tf", tf("Capillaries are smaller than arteries.", true, o("Yes.", "Yes.")), tf("Veins carry blood away from the heart.", false, o("Back.", "No."))),
    Q("lungs", "apply", "c.tf", tf("We breathe out carbon dioxide.", true, o("Yes.", "Yes.")), tf("Blood in the body is blue inside veins.", false, o("It is red.", "No."))),
    Q("pump", "apply", "d.st", st("Type the organ that pumps blood.", ["heart"], o("h...", "heart.")), st("Type the word for blood moving round the body.", ["circulation"], o("circ...", "circulation."))),
    Q("vessels", "apply", "e.st", st("Type the vessel that carries blood away.", ["artery", "arteries"], o("art...", "artery.")), st("Type the vessel that brings blood back.", ["vein", "veins"], o("v...", "vein."))),
    Q("lungs", "apply", "f.st", st("Type the gas cells need.", ["oxygen"], o("o...", "oxygen.")), st("Type the organ where blood gets oxygen.", ["lungs", "lung"], o("l...", "lungs."))),
    Q("vessels", "apply", "g.fill", fill("Finish the fact.", "An {b1} takes blood {b2} the heart.", [["artery", "vein", "nerve"], ["away from", "towards", "under"]], o("Away.", "artery away.")), fill("Finish the fact too.", "A {b1} brings blood {b2} to the heart.", [["vein", "artery", "tube"], ["back", "away", "off"]], o("Back.", "vein back."))),
    Q("lungs", "apply", "h.fill", fill("Finish the lungs fact.", "Blood takes in {b1} and gives out {b2}.", [["oxygen", "soil", "salt"], ["carbon dioxide", "nutrients", "water only"]], o("Swap.", "oxygen CO2.")), fill("Finish the pulse sum.", "20 beats in 15 seconds is {b1} beats a {b2}.", [["80", "35", "60"], ["minute", "second", "hour"]], o("×4.", "80 minute."))),
    Q("vessels", "apply", "i.match", mat("Match vessel to job.", [["artery", "away from heart"], ["vein", "back to heart"], ["capillary", "exchange"]], o("Jobs.", "Right pairs.")), mat("Match gas to direction.", [["oxygen", "into blood at lungs"], ["carbon dioxide", "out of blood at lungs"], ["nutrients", "from food to cells"]], o("Swap.", "Right pairs."))),
    Q("healthy", "apply", "j.match", mat("Match activity to pulse.", [["sleeping", "slow"], ["walking", "medium"], ["sprinting", "fast"]], o("Effort.", "Right pairs.")), mat("Match habit to effect.", [["exercise", "stronger heart"], ["smoking", "harm"], ["rest", "recovery"]], o("Habits.", "Right pairs."))),
    Q("pump", "apply", "k.order", ord("Order blood's journey from the lungs.", ["lungs", "heart", "body"], o("Lungs first.", "Right order.")), ord("Order blood's trip back.", ["body", "heart", "lungs"], o("Body first.", "Right order."))),
    Q("healthy", "apply", "l.order", ord("Order finding pulse after running.", ["run", "feel wrist", "count beats"], o("Run first.", "Right order.")), ord("Order by pulse, slowest first.", ["asleep", "walking", "sprinting"], o("Calm first.", "Right order."))),
    Q("pump", "apply", "m.hot", hot("Tap the pump.", [["❤️", "heart", 25, 50], ["🦴", "bone", 75, 50]], ["heart"], { ...o("Pump.", "heart."), labels: true }), hot("Tap where oxygen enters.", [["🫁", "lungs", 25, 50], ["🦶", "foot", 75, 50]], ["lungs"], { ...o("Air.", "lungs."), labels: true })),
    Q("healthy", "apply", "n.hot", hot("Tap the heart-healthy choice.", [["🏃", "running", 25, 50], ["🚬", "smoking", 75, 50]], ["running"], { ...o("Move.", "running."), labels: true }), hot("Tap the pulse tool.", [["⌚", "watch", 25, 50], ["🪁", "kite", 75, 50]], ["watch"], { ...o("Count.", "watch."), labels: true })),
    Q("healthy", "apply", "o.slider", sld("18 beats in 15 seconds. Slide beats per minute.", { min: 0, max: 150, step: 2 }, 72, 0, o("×4.", "72.")), sld("25 beats in 15 seconds. Slide per minute.", { min: 0, max: 150, step: 10 }, 100, 0, o("×4.", "100."))),
    Q("pump", "apply", "p.slider", sld("Resting 80 beats, after play 120. Slide the rise.", { min: 0, max: 80, step: 5 }, 40, 0, o("120−80.", "40.")), sld("70 beats a minute for 2 minutes. Slide.", { min: 0, max: 200, step: 10 }, 140, 0, o("70×2.", "140."))),
  ],
})];
