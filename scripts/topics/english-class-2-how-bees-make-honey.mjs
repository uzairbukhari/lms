// Class 2 English topic 8: explanation text (England Year 3).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const what = {
  id: "what", kind: "learn", title: "Explanation texts",
  words: { explanation: "Writing that tells how or why something happens.", process: "Steps that lead to a result.", sequence: "The order things happen." },
  stops: [
    ["How things work", "An **explanation** tells how or why.", "It shows a **process** in order.",
      [X("Sorting texts", "classroom", ["Story", "A story tells a tale.", [["📖", 30, 55]]], ["Explain", "An explanation tells how.", [["⚙️", 70, 55]]])],
      mc("An explanation tells you...", "how or why something happens", [["a made up tale", "Stories do."], ["your name", "No."]], o("How.", "How."))],
    ["Order words", "Words like first and next show **sequence**.", "Then and finally keep steps in line.",
      [P(1, "A bee visits flowers to find nectar.", "A bee on a flower."), E("Numbered steps.", "🔢", "1, 2, 3.")],
      tf("The word finally shows the last step.", true, o("End.", "Yes."))],
  ],
  sum: ["Explains how", "Steps in order", "Time words"],
  mini: [
    mc("Which starts a sequence?", "First", [["Finally", "That ends."], ["The end", "Ending."]], o("Start.", "First.")),
    mc("A process is...", "steps that lead to a result", [["a single word", "No."], ["a picture only", "No."]], o("Steps.", "steps.")),
    tf("Explanations should be clear.", true, o("Yes.", "Yes.")),
  ],
};

const honey = {
  id: "honey", kind: "try", title: "From flower to honey",
  words: { nectar: "Sweet juice bees collect.", hive: "The home of honey bees.", honeycomb: "Wax cells that hold honey." },
  stops: [
    ["Collecting", "A bee sips **nectar** from flowers.", "It carries it home to the **hive**.",
      [X("Bee to hive", "meadow", ["Sip", "The bee sips.", [["🐝", 40, 45], ["🌼", 40, 65]]], ["Fly", "It flies home.", [["🐝", 60, 40]]], ["Home", "It reaches the hive.", [["🛖", 75, 55]]])],
      mc("Where do bees carry nectar?", "to the hive", [["to the sea", "No."], ["to a shop", "No."]], o("Home.", "hive."))],
    ["Making honey", "Bees pass nectar and fan it dry.", "Honey is stored in **honeycomb** cells.",
      [E("Wax cells.", "🍯", "Stored honey."), HANDS("Act out the bees with a grown-up.", "Bee relay", ["Cups", "Water", "Paper fans"], ["Fill one cup.", "Pour into the next.", "Fan it gently.", "Say the steps aloud."])],
      tf("Honeycomb is made of wax cells.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Collect nectar", "Fan it dry", "Store in cells"],
  mini: [
    mc("Honey is stored in...", "honeycomb", [["a shoe", "No."], ["petals", "No."]], o("Cells.", "comb.")),
    mc("Why do bees fan nectar?", "to dry it into honey", [["to cool the Sun", "No."], ["to make snow", "No."]], o("Water leaves.", "dry.")),
    tf("Bees live in a hive.", true, o("Home.", "Yes.")),
  ],
};

const lang = {
  id: "lang", kind: "play", title: "Explaining words",
  words: { because: "A word that gives a reason.", so: "A word that shows a result." },
  stops: [
    ["Because and so", "**Because** gives a reason.", "Bees dry nectar **so** it keeps well.",
      [X("Join ideas", "classroom", ["Reason", "Because it is cold.", [["❄️", 35, 55]]], ["Result", "So we wear coats.", [["🧥", 65, 55]]]),
       GAME("Match bee words to pictures.", "memory_match", "Bee pairs", "Find the matching pairs.", ["🐝", "🌼", "🍯", "🛖", "👑", "🕯️"])],
      mc("Bees fan nectar ___ it dries.", "so", [["but", "Not a result."], ["or", "No."]], o("Result.", "so."))],
    ["Present tense", "Explanations use the present tense.", "Bees make honey every summer.",
      [E("A clock and a bee.", "⏰", "Always true.")],
      tf("'Bees make honey' is present tense.", true, o("Now.", "Yes."))],
  ],
  sum: ["Because = reason", "So = result", "Present tense"],
  mini: [
    mc("Which gives a reason?", "because", [["then", "Order."], ["first", "Order."]], o("Why.", "because.")),
    mc("Which is present tense?", "Bees collect nectar.", [["The bee collected it.", "Past."], ["It will have.", "Future."]], o("Now.", "collect.")),
    tf("So can show a result.", true, o("Yes.", "Yes.")),
  ],
};

const write = {
  id: "write", kind: "use", title: "Write an explanation",
  words: { title: "The name of a piece of writing.", diagram: "A simple labelled picture." },
  stops: [
    ["Plan", "Choose a **title** like a question.", "How do bees make honey?",
      [X("Plan it", "home", ["Title", "Ask the question.", [["❓", 30, 55]]], ["Steps", "List the steps.", [["📝", 55, 55]]], ["End", "Say the result.", [["🍯", 80, 55]]])],
      mc("Which title fits an explanation?", "How do bees make honey?", [["My sad day", "A diary."], ["The talking bee", "A story."]], o("How.", "How."))],
    ["Add a diagram", "A **diagram** helps readers see steps.", "Draw arrows and label each part.",
      [P(2, "Honey is made and stored in wax cells.", "Honeycomb filled with honey."), E("Arrows.", "➡️", "Steps.")],
      tf("A diagram can help explain.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Question title", "Numbered steps", "Diagram with labels"],
  mini: [
    mc("A diagram is...", "a labelled picture", [["a long story", "No."], ["a song", "No."]], o("Picture.", "picture.")),
    mc("What goes first?", "the title", [["the last step", "Ends."], ["a full stop", "No."]], o("Name.", "title.")),
    tf("Labels help diagrams.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "english-class-2-how-bees-make-honey", subject: "english", cls: 2, topic: 8, title: "How Bees Make Honey", unit: "Non-fiction writing",
  summary: "Read and write an explanation of how bees make honey.",
  objectives: ["Know explanation features", "Sequence a process", "Use because and so", "Write with a diagram"],
  can: ["I can explain in order", "I can use because", "I can label a diagram", "I can write steps"],
  real: "Recipes and science books explain how things work.",
  std: [NC("Y3W2", "In non-narrative material, use simple organisational devices"), NC("Y3R4", "Retrieve and record information from non-fiction")],
  warm: [mc("A report gives...", "facts", [["jokes", "No."], ["dreams", "No."]], o("Last topic.", "facts.")), mc("Which word joins ideas?", "and", [["run", "Verb."], ["big", "Describes."]], o("Join.", "and.")), tf("A heading is a title for a part.", true, o("Yes.", "Yes."))],
  parts: [what, honey, lang, write],
  oak: { programme: "english-primary-year-3", units: ["how-bees-make-honey-explanation-text"], lessons: ["features-of-an-explanation-text", "sequencing-a-process"], words: ["explanation", "process", "nectar"],
    mis: [["Children may retell a story instead of explaining", ["q1", "q9"]], ["Children may use past tense", ["q22", "q9"]], ["Children may miss out steps", ["q10", "q29"]]] },
  clip: { title: "Fatima's honey toast", caption: "Fatima finds out where honey comes from.", backdrop: "kitchen", scenes: [
    ["Toast.", "Fatima spreads honey on toast.", [["👧", 30, 55, "Fatima"], ["🍯", 65, 55]]],
    ["Ask.", "She asks where honey comes from.", [["❓", 50, 40]]],
    ["Bee.", "Abbu shows her a busy bee.", [["👨", 35, 55, "Abbu"], ["🐝", 65, 45]]],
    ["Sip.", "The bee sips nectar.", [["🐝", 50, 45], ["🌼", 50, 65]]],
    ["Hive.", "It flies back to the hive.", [["🛖", 60, 55]]],
    ["Dry.", "Bees fan it until it thickens.", [["🌬️", 50, 55]]],
    ["Taste.", "Now it is golden honey.", [["🍯", 50, 55], ["😋", 75, 55]]],
  ] },
  quiz: [
    Q("what", "recall", "w.fact", mc("A text telling how or why is an...", "explanation", [["invitation", "Asks you."], ["joke", "No."]], o("How.", "explanation.")), mc("Steps leading to a result is a...", "process", [["poem", "No."], ["list of toys", "No."]], o("Steps.", "process."))),
    Q("honey", "recall", "h.fact", mc("Bees gather sweet...", "nectar", [["soil", "No."], ["snow", "No."]], o("Sweet.", "nectar.")), mc("A home for honey bees is a...", "hive", [["nest of fish", "No."], ["den", "Foxes."]], o("Home.", "hive."))),
    Q("lang", "recall", "l.fact", mc("Which word gives a reason?", "because", [["next", "Order."], ["finally", "Order."]], o("Why.", "because.")), mc("Which word shows a result?", "so", [["first", "Order."], ["once", "Story."]], o("Result.", "so."))),
    Q("write", "recall", "r.fact", mc("A labelled picture is a...", "diagram", [["diary", "Daily notes."], ["drama", "Play."]], o("Picture.", "diagram.")), mc("The name of a piece of writing is its...", "title", [["tail", "No."], ["period", "No."]], o("Name.", "title."))),
    Q("what", "recall", "w.fact2", mc("The order things happen is the...", "sequence", [["sentence", "Words."], ["season", "No."]], o("Order.", "sequence.")), mc("Which shows the last step?", "finally", [["first", "Start."], ["next", "Middle."]], o("End.", "finally."))),
    Q("what", "reason", "r.how", mc("Why is this not a story?", "it explains a real process", [["it has bees", "Stories can too."], ["it is short", "Not why."]], o("Real.", "Explain.")), mc("Which would need an explanation?", "how rain falls", [["a party invite", "Invitation."], ["a shopping list", "List."]], o("How.", "rain."))),
    Q("what", "reason", "r.order", mc("Why keep the steps in order?", "so readers can follow", [["to make it rhyme", "No."], ["to use more ink", "No."]], o("Follow.", "Follow.")), mc("Which order is right?", "collect, carry, store", [["store, collect, carry", "Jumbled."], ["carry, store, collect", "Jumbled."]], o("Start.", "Collect."))),
    Q("honey", "reason", "r.dry", mc("Why do bees fan their honey?", "to remove water", [["to add water", "Opposite."], ["to cool the flowers", "No."]], o("Dry.", "Water.")), mc("Why are honeycomb cells useful?", "they store food safely", [["they make noise", "No."], ["they grow flowers", "No."]], o("Store.", "Store."))),
    Q("honey", "reason", "r.why", mc("Why do bees collect nectar in summer?", "flowers are plentiful", [["flowers vanish then", "Opposite."], ["it is dark", "No."]], o("Flowers.", "Lots.")), mc("Why might no honey be made?", "there are no flowers", [["it is a Tuesday", "No."], ["bees wear hats", "No."]], o("Need nectar.", "None."))),
    Q("lang", "reason", "r.bec", mc("Plants grow ___ they get water.", "because", [["so", "Gives result."], ["or", "Choice."]], o("Reason.", "because.")), mc("It rained, ___ the ground is wet.", "so", [["because", "Gives reason."], ["or", "No."]], o("Result.", "so."))),
    Q("write", "reason", "r.title", mc("Why use a question title?", "it shows what will be explained", [["it hides the topic", "No."], ["it ends the text", "No."]], o("Shows.", "Topic.")), mc("Why add arrows to a diagram?", "to show the order", [["to decorate only", "No."], ["to remove labels", "No."]], o("Order.", "Arrows."))),
    Q("honey", "reason", "h.pick", ms("Which are part of making honey? Pick two.", ["collecting nectar", "fanning it dry"], ["baking bread", "painting cells"], o("Bees.", "Two.")), ms("Which live in or make a hive? Pick two.", ["a queen bee", "worker bees"], ["a cat", "a fish"], o("Bees.", "Two."))),
    Q("what", "reason", "w.pick", ms("Which are explanation topics? Pick two.", ["how plants grow", "why leaves fall"], ["my pet's name", "a birthday wish"], o("How, why.", "Two.")), ms("Which are time order words? Pick two.", ["next", "finally"], ["blue", "happy"], o("Order.", "Two."))),
    Q("write", "reason", "r.pick", ms("Which help a reader? Pick two.", ["a diagram", "short sentences"], ["mixed up order", "no labels"], o("Clear.", "Two.")), ms("Which belong in a good plan? Pick two.", ["a question title", "a list of steps"], ["a ghost", "a magic wand"], o("Plan.", "Two."))),
    Q("what", "apply", "a.tf", tf("Explanations tell how things happen.", true, o("Yes.", "Yes.")), tf("An explanation is always a fairy tale.", false, o("No.", "No."))),
    Q("honey", "apply", "b.tf", tf("Bees turn nectar into honey.", true, o("Yes.", "Yes.")), tf("Honeycomb is made of stone.", false, o("Wax.", "No."))),
    Q("lang", "apply", "c.tf", tf("'Because' gives a reason.", true, o("Yes.", "Yes.")), tf("'Bees made' is present tense.", false, o("Past.", "No."))),
    Q("honey", "apply", "d.st", st("Type the sweet juice bees collect.", ["nectar"], o("n...", "nectar.")), st("Type the home of bees.", ["hive"], o("h...", "hive."))),
    Q("honey", "apply", "e.st", st("Type the food bees make.", ["honey"], o("h...", "honey.")), st("Type the wax cells word.", ["honeycomb"], o("h...", "honeycomb."))),
    Q("lang", "apply", "f.st", st("Type the word that gives a reason: b...", ["because"], o("Why.", "because.")), st("Type the two letter result word.", ["so"], o("s...", "so."))),
    Q("honey", "apply", "g.fill", fill("Finish the sentence about bees.", "Bees sip {b1} and take it to the {b2}.", [["nectar", "soil", "sand"], ["hive", "house", "hat"]], o("Bee.", "nectar, hive.")), fill("Finish the sentence about storing.", "Honey is kept in {b1} made of {b2}.", [["honeycomb", "petals", "stones"], ["wax", "wood", "glass"]], o("Cells.", "comb, wax."))),
    Q("lang", "apply", "h.fill", fill("Finish the reason.", "Bees dry it {b1} it keeps, {b2} they eat it in winter.", [["so", "but", "or"], ["and", "not", "if"]], o("Join.", "so, and.")), fill("Finish the order.", "{b1} bees collect, {b2} they store.", [["First", "Finally", "Never"], ["then", "first", "before"]], o("Order.", "First, then."))),
    Q("write", "apply", "i.match", mat("Match the word to meaning.", [["title", "name of text"], ["diagram", "labelled picture"], ["sequence", "order"]], o("Words.", "Right pairs.")), mat("Match the bee word.", [["nectar", "sweet juice"], ["hive", "home"], ["comb", "wax cells"]], o("Bee.", "Right pairs."))),
    Q("what", "apply", "j.order", ord("Order the honey steps.", ["collect nectar", "fan it dry", "store it"], o("Collect first.", "Right order.")), ord("Order writing steps.", ["choose a title", "write steps", "add a diagram"], o("Title first.", "Right order."))),
    Q("honey", "apply", "k.order", ord("Order the bee's day.", ["leaves hive", "visits flower", "returns home"], o("Leave first.", "Right order.")), ord("Order these words in a sentence.", ["Bees", "make", "honey"], o("Who does what.", "Right order."))),
    Q("honey", "apply", "l.hot", hot("Tap the hive.", [["🛖", "hive", 25, 50], ["🌼", "flower", 75, 50]], ["hive"], { ...o("Home.", "hive."), labels: true }), hot("Tap what bees sip from.", [["🛖", "hive", 25, 50], ["🌼", "flower", 75, 50]], ["flower"], { ...o("Nectar.", "flower."), labels: true })),
    Q("lang", "apply", "m.hot", hot("Tap the reason word.", [["⭐", "because", 25, 50], ["⭐", "next", 75, 50]], ["because"], { ...o("Why.", "because."), labels: true }), hot("Tap the last step word.", [["⭐", "finally", 25, 50], ["⭐", "first", 75, 50]], ["finally"], { ...o("End.", "finally."), labels: true })),
    Q("what", "apply", "n.slider", sld("Three steps: collect, fan, store. Slide to how many.", { min: 0, max: 6, step: 1 }, 3, 0, o("Three.", "3.")), sld("Labels on a diagram: bee, flower, hive, honey. Slide.", { min: 0, max: 6, step: 1 }, 4, 0, o("Four.", "4."))),
    Q("honey", "apply", "o.slider", sld("A bee visits 6 flowers, then 4 more. Slide.", { min: 0, max: 15, step: 1 }, 10, 0, o("6+4.", "10.")), sld("How many sides does a honeycomb cell have?", { min: 0, max: 10, step: 1 }, 6, 0, o("Hexagon.", "6."))),
    Q("lang", "apply", "p.match", mat("Match the word to its job.", [["because", "gives a reason"], ["so", "shows a result"], ["finally", "shows the end"]], o("Jobs.", "Right pairs.")), mat("Match the time word.", [["first", "start"], ["next", "middle"], ["last", "end"]], o("Order.", "Right pairs."))),
  ],
})];
