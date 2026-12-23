// Class 2 English topic 10: writing an adventure story (England Year 3).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const plan = {
  id: "plan", kind: "learn", title: "Story shape",
  words: { setting: "Where and when a story happens.", character: "A person or animal in a story.", adventure: "An exciting journey or event." },
  stops: [
    ["Who and where", "An **adventure** needs a **character**.", "And a **setting**: where it happens.",
      [X("Story start", "forest", ["Hero", "A brave girl.", [["👧", 35, 60]]], ["Place", "A deep green forest.", [["🌲", 60, 55], ["🌳", 80, 55]]])],
      mc("What is a setting?", "where and when a story happens", [["a person", "Character."], ["the title", "Name."]], o("Place.", "Setting."))],
    ["Beginning, middle, end", "Stories have three parts.", "A problem appears in the middle.",
      [P(1, "A path can lead a hero into an adventure.", "A path through a forest.")],
      tf("A good story has a beginning, middle and end.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Character", "Setting", "Three parts"],
  mini: [
    mc("A person in a story is a...", "character", [["chapter", "A part."], ["cover", "Outside."]], o("Person.", "Character.")),
    mc("Which part comes first?", "beginning", [["end", "Last."], ["middle", "Second."]], o("Start.", "Beginning.")),
    tf("An adventure can be exciting.", true, o("Yes.", "Yes.")),
  ],
};

const problem = {
  id: "problem", kind: "try", title: "A problem to solve",
  words: { problem: "Something that goes wrong.", solution: "How the problem is fixed." },
  stops: [
    ["Something goes wrong", "A **problem** makes a story exciting.", "The bridge breaks. The map is lost.",
      [X("Trouble", "mountain", ["Map", "The map blows away.", [["🗺️", 40, 45], ["💨", 60, 40]]], ["Bridge", "The bridge is broken.", [["🌉", 50, 65]]])],
      mc("What makes a story exciting?", "a problem", [["a shopping list", "No."], ["a page number", "No."]], o("Trouble.", "Problem."))],
    ["Fix it", "The hero finds a **solution**.", "Brave, kind and clever choices help.",
      [HANDS("Plan a story with a grown-up.", "Story mountain", ["Paper", "Pencil"], ["Draw a mountain shape.", "Write the start at the bottom.", "Write the problem at the top.", "Write the ending down the side."]), E("A key opens a door.", "🔑", "A way out.")],
      tf("The solution fixes the problem.", true, o("Yes.", "Yes."))],
  ],
  sum: ["A problem appears", "Hero tries", "A solution ends it"],
  mini: [
    mc("How a problem is fixed is the...", "solution", [["sentence", "Words."], ["setting", "Place."]], o("Fix.", "Solution.")),
    mc("Which is a story problem?", "a lost map", [["a nice breakfast", "No trouble."], ["a soft pillow", "No trouble."]], o("Trouble.", "Map.")),
    tf("Problems can be solved with clever ideas.", true, o("Yes.", "Yes.")),
  ],
};

const words = {
  id: "words", kind: "play", title: "Exciting words",
  words: { verb: "An action word.", adjective: "A describing word.", suddenly: "Quickly, without warning." },
  stops: [
    ["Strong verbs", "Use strong **verb**s.", "He dashed, leapt and crawled.",
      [X("Action", "forest", ["Dash", "He dashed along the path.", [["🏃", 35, 60]]], ["Leap", "She leapt over a log.", [["🦘", 60, 45], ["🪵", 60, 70]]]),
       GAME("Match the story words.", "memory_match", "Word pairs", "Find the matching pairs.", ["🏃", "🌲", "🗺️", "🔑", "🌉", "⭐"])],
      mc("Which is a strong verb?", "dashed", [["table", "Thing."], ["blue", "Describes."]], o("Action.", "Dashed."))],
    ["Surprise words", "**Suddenly** shows a surprise.", "Add an **adjective** to paint pictures.",
      [E("A spooky sound.", "🦉", "Hoo!")],
      tf("'Suddenly' can make readers curious.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Verbs show action", "Adjectives paint", "Surprise the reader"],
  mini: [
    mc("An action word is a...", "verb", [["noun", "Naming."], ["comma", "Mark."]], o("Do.", "Verb.")),
    mc("A describing word is an...", "adjective", [["author", "Writer."], ["adventure", "Story."]], o("Describe.", "Adjective.")),
    tf("'Leapt' is an action.", true, o("Yes.", "Yes.")),
  ],
};

const write = {
  id: "write", kind: "use", title: "Write and check",
  words: { "speech marks": "Marks around words someone says.", edit: "Check and improve your writing." },
  stops: [
    ["People talk", "Use **speech marks** for spoken words.", "'Look out!' shouted Ali.",
      [X("Talking", "forest", ["Warning", "Look out, says Ali.", [["👦", 30, 55], ["💬", 45, 35, "Look out!"]]], ["Reply", "Thanks, says Hana.", [["👧", 70, 55], ["💬", 55, 35, "Thanks!"]]])],
      mc("Which marks go around spoken words?", "speech marks", [["full stops", "End sentences."], ["commas only", "No."]], o("Talk.", "Speech marks."))],
    ["Read it back", "**Edit**: check capitals and full stops.", "Read it aloud to find mistakes.",
      [P(2, "Writers improve their work by checking it.", "A person writing in a notebook."), E("A pencil.", "✏️", "Fix it.")],
      tf("Editing helps make writing better.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Use speech marks", "Check punctuation", "Read it aloud"],
  mini: [
    mc("To check and improve is to...", "edit", [["eat", "No."], ["erase all", "No."]], o("Fix.", "Edit.")),
    mc("A sentence should start with...", "a capital letter", [["a comma", "No."], ["a full stop", "End."]], o("Start.", "Capital.")),
    tf("Speech marks show someone talking.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "english-class-2-writing-an-adventure", subject: "english", cls: 2, topic: 10, title: "Writing an Adventure", unit: "Story writing",
  summary: "Plan a character, setting and problem, then write an exciting adventure.",
  objectives: ["Plan a story", "Create a problem and solution", "Use strong verbs", "Punctuate speech"],
  can: ["I can plan a story", "I can write a problem", "I can use action words", "I can use speech marks"],
  real: "Stories help us imagine and share ideas.",
  std: [NC("3W2", "Plan writing by discussing and recording ideas"), NC("3W3", "Organise paragraphs and narrative settings, characters and plot")],
  warm: [mc("Which is a naming word?", "forest", [["quickly", "How."], ["leap", "Action."]], o("Thing.", "Forest.")), mc("A sentence ends with...", "a full stop", [["a capital", "Start."], ["nothing", "No."]], o("Stop.", "Full stop.")), tf("A story can have animals in it.", true, o("Yes.", "Yes."))],
  parts: [plan, problem, words, write],
  oak: { programme: "english-primary-year-3", units: ["adventure-stories"], lessons: ["planning-an-adventure-story"], words: ["character", "setting", "adjective"],
    mis: [["Children may skip the problem", ["q6", "q9"]], ["Children may write one long sentence", ["q11", "q24"]], ["Children may forget speech marks", ["q13", "q18"]]] },
  clip: { title: "Omar and the lost map", caption: "Omar hunts for a map.", backdrop: "forest", scenes: [
    ["Start.", "Omar enters a quiet forest.", [["👦", 30, 60, "Omar"], ["🌲", 70, 55]]],
    ["Map.", "He studies a treasure map.", [["🗺️", 55, 45]]],
    ["Gust.", "Suddenly, the wind grabs it!", [["💨", 55, 40]]],
    ["Chase.", "He dashes after it.", [["🏃", 55, 60]]],
    ["Owl.", "An owl shows him a branch.", [["🦉", 55, 30]]],
    ["Found.", "The map is stuck there.", [["🌿", 55, 45], ["🗺️", 65, 45]]],
    ["Home.", "Omar is very happy.", [["🏠", 50, 55], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("plan", "recall", "p.fact", mc("Where a story happens is the...", "setting", [["spelling", "No."], ["sequel", "Next book."]], o("Place.", "Setting.")), mc("An exciting journey or event is an...", "adventure", [["address", "No."], ["advert", "No."]], o("Exciting.", "Adventure."))),
    Q("problem", "recall", "q.fact", mc("Something that goes wrong in a story is the...", "problem", [["present", "Gift."], ["picture", "No."]], o("Trouble.", "Problem.")), mc("The fix for a story problem is the...", "solution", [["summary", "Short telling."], ["sentence", "Words."]], o("Fix.", "Solution."))),
    Q("words", "recall", "w.fact", mc("Which word shows surprise?", "suddenly", [["always", "Every time."], ["tomorrow", "Time."]], o("Surprise.", "Suddenly.")), mc("Which word is a verb?", "crawled", [["green", "Describes."], ["rock", "Thing."]], o("Action.", "Crawled."))),
    Q("write", "recall", "r.fact", mc("Words said aloud go inside...", "speech marks", [["brackets only", "No."], ["a box", "No."]], o("Talk.", "Speech.")), mc("Checking and improving writing is called...", "editing", [["erasing", "Removing."], ["eating", "No."]], o("Fix.", "Editing."))),
    Q("plan", "recall", "p.fact2", mc("Which is the hero in 'Ali crossed the river'?", "Ali", [["the river", "Setting."], ["crossed", "Verb."]], o("Who.", "Ali.")), mc("Which part ends the story?", "the ending", [["the title", "Start."], ["the setting", "Place."]], o("Last.", "Ending."))),
    Q("plan", "reason", "r.set", mc("Why describe the setting?", "so readers can picture the place", [["to fill the page", "No."], ["to hide the hero", "No."]], o("Picture.", "See it.")), mc("Which describes a setting best?", "A cold, dark cave.", [["Sara ran.", "Action."], ["Suddenly!", "Surprise."]], o("Place.", "Cave."))),
    Q("problem", "reason", "r.prob", mc("Why add a problem?", "it makes readers want to know more", [["it makes the story shorter", "No."], ["it removes characters", "No."]], o("Curious.", "Want more.")), mc("The boat has a hole. What might a hero do?", "patch it with cloth", [["ignore it", "It sinks."], ["paint it pink", "No."]], o("Fix.", "Patch."))),
    Q("words", "reason", "r.verb", mc("Why use 'sprinted' not 'went'?", "it shows how someone moved", [["it is longer only", "No."], ["it rhymes", "No."]], o("Picture.", "How.")), mc("Which sentence is most exciting?", "The dragon roared and leapt!", [["The dragon was there.", "Plain."], ["It is a dragon.", "Plain."]], o("Verbs.", "Roared."))),
    Q("words", "reason", "r.adj", mc("Why add adjectives?", "they paint clear pictures", [["they make verbs", "No."], ["they end sentences", "No."]], o("Describe.", "Picture.")), mc("Choose the best adjective for a cave.", "gloomy", [["jumping", "Verb."], ["yesterday", "Time."]], o("Describe.", "Gloomy."))),
    Q("write", "reason", "r.talk", mc("Why use speech marks?", "to show who is speaking", [["to make words louder", "No."], ["to end the story", "No."]], o("Talk.", "Speaker.")), mc("Which is punctuated well?", "\"Run!\" shouted Ben.", [["run shouted ben", "Missing marks."], ["Run! Shouted ben", "Missing marks."]], o("Marks and capital.", "Run."))),
    Q("write", "reason", "r.edit", mc("Why read your story aloud?", "to hear missing words", [["to make it longer", "No."], ["to hide mistakes", "No."]], o("Listen.", "Hear.")), mc("Which needs editing?", "the cat sat on the mat", [["The cat sat on the mat.", "Correct."], ["A dog barked.", "Correct."]], o("Capital and stop.", "Fix."))),
    Q("problem", "reason", "q.pick", ms("Which are story problems? Pick two.", ["a locked door", "a broken bridge"], ["a sunny picnic", "a warm bed"], o("Trouble.", "Two.")), ms("Which help solve problems? Pick two.", ["a clever idea", "a helpful friend"], ["giving up", "doing nothing"], o("Fix.", "Two."))),
    Q("words", "reason", "w.pick", ms("Which are verbs? Pick two.", ["jump", "climb"], ["soft", "tree"], o("Do.", "Two.")), ms("Which are adjectives? Pick two.", ["tiny", "shiny"], ["run", "boat"], o("Describe.", "Two."))),
    Q("plan", "reason", "p.pick", ms("Which could be settings? Pick two.", ["a desert", "a castle"], ["quickly", "laughed"], o("Place.", "Two.")), ms("Which could be characters? Pick two.", ["a fox", "a sailor"], ["a morning", "a mountain"], o("Who.", "Two."))),
    Q("plan", "apply", "a.tf", tf("A character can be an animal.", true, o("Yes.", "Yes.")), tf("The setting is the name of the writer.", false, o("The place.", "No."))),
    Q("problem", "apply", "b.tf", tf("A solution ends the trouble.", true, o("Yes.", "Yes.")), tf("Good stories have no problem at all.", false, o("Problems help.", "No."))),
    Q("write", "apply", "c.tf", tf("'I am ready,' said Zoya, uses speech.", true, o("Yes.", "Yes.")), tf("Editing means crossing out everything.", false, o("Improve.", "No."))),
    Q("plan", "apply", "d.st", st("Type the word for where a story happens.", ["setting"], o("s...", "setting.")), st("Type the word for a person in a story.", ["character"], o("ch...", "character."))),
    Q("problem", "apply", "e.st", st("Type the word for the fix.", ["solution"], o("so...", "solution.")), st("Type the word for trouble in a story.", ["problem"], o("pr...", "problem."))),
    Q("words", "apply", "f.st", st("Type the word for an action word.", ["verb"], o("v...", "verb.")), st("Type the surprise word: s...", ["suddenly"], o("sud...", "suddenly."))),
    Q("words", "apply", "g.fill", fill("Finish the sentence.", "The {b1} fox {b2} across the snow.", [["quick", "slowly", "leap"], ["dashed", "tree", "blue"]], o("Describe, act.", "quick dashed.")), fill("Finish this one too.", "A {b1} owl {b2} softly.", [["sleepy", "run", "hill"], ["hooted", "green", "table"]], o("Describe, act.", "sleepy hooted."))),
    Q("write", "apply", "h.fill", fill("Finish the speech.", "\"{b1} out!\" shouted {b2}.", [["Look", "Eat", "Sit"], ["Sana", "pebble", "slowly"]], o("Name and word.", "Look, Sana.")), fill("Finish the rule.", "Start with a {b1} and end with a {b2} stop.", [["capital", "comma", "dot"], ["full", "half", "quick"]], o("Punctuate.", "capital, full."))),
    Q("plan", "apply", "i.match", mat("Match story part.", [["beginning", "meet the hero"], ["middle", "a problem"], ["ending", "it is solved"]], o("Shape.", "Right pairs.")), mat("Match term to meaning.", [["character", "who"], ["setting", "where"], ["plot", "what happens"]], o("Words.", "Right pairs."))),
    Q("words", "apply", "j.match", mat("Match plain to strong verb.", [["went", "raced"], ["said", "whispered"], ["got", "grabbed"]], o("Stronger.", "Right pairs.")), mat("Match noun to adjective.", [["cave", "gloomy"], ["river", "rushing"], ["map", "torn"]], o("Fit.", "Right pairs."))),
    Q("plan", "apply", "k.order", ord("Order the story shape.", ["beginning", "problem", "ending"], o("Start first.", "Right order.")), ord("Order how to write.", ["plan", "write", "edit"], o("Plan first.", "Right order."))),
    Q("problem", "apply", "l.order", ord("Order this adventure.", ["map blows away", "hero chases", "map is found"], o("Lose first.", "Right order.")), ord("Order by excitement, calmest first.", ["a quiet morning", "a strange noise", "a dragon appears"], o("Calm first.", "Right order."))),
    Q("plan", "apply", "m.hot", hot("Tap the setting.", [["🌲", "forest", 25, 50], ["👧", "girl", 75, 50]], ["forest"], { ...o("Place.", "forest."), labels: true }), hot("Tap the character.", [["🌲", "forest", 25, 50], ["👧", "girl", 75, 50]], ["girl"], { ...o("Who.", "girl."), labels: true })),
    Q("words", "apply", "n.hot", hot("Tap the action picture.", [["🏃", "running", 25, 50], ["🪨", "rock", 75, 50]], ["running"], { ...o("Verb.", "running."), labels: true }), hot("Tap the surprise.", [["💥", "bang", 25, 50], ["🛏️", "bed", 75, 50]], ["bang"], { ...o("Sudden.", "bang."), labels: true })),
    Q("plan", "apply", "o.slider", sld("A story has how many main parts? Slide.", { min: 0, max: 6, step: 1 }, 3, 0, o("Three.", "3.")), sld("You wrote 2 sentences, then 4 more. Slide.", { min: 0, max: 12, step: 1 }, 6, 0, o("2+4.", "6."))),
    Q("write", "apply", "p.slider", sld("A speaker needs how many speech marks? Slide.", { min: 0, max: 5, step: 1 }, 2, 0, o("Open and close.", "2.")), sld("Fix 3 capitals, then 2 more. Slide the total.", { min: 0, max: 10, step: 1 }, 5, 0, o("3+2.", "5."))),
  ],
})];
