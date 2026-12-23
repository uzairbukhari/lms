// Class 2 English topic 9: poems about small things (England Year 3).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const look = {
  id: "look", kind: "learn", title: "Look closely",
  words: { poem: "Writing that paints pictures with few words.", describe: "Say what something is like." },
  stops: [
    ["Poets look hard", "A **poem** can be about a tiny thing.", "A snail, a button or a raindrop.",
      [X("Zoom in", "meadow", ["Snail", "A small snail.", [["🐌", 50, 65]]], ["Close", "Look at its swirly shell.", [["🐌", 50, 55, "swirl"]]], ["Trail", "See its shiny path.", [["✨", 35, 70], ["🐌", 60, 65]]])],
      mc("A poem about a snail can...", "describe its shell and trail", [["only list its name", "Not enough."], ["be a bus timetable", "No."]], o("Look.", "Describe."))],
    ["Describe words", "**Describe** size, colour and feel.", "Tiny, shiny, smooth, slow.",
      [P(1, "A snail can be a poem topic.", "A snail on a leaf.")],
      tf("Words like smooth describe how things feel.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Look closely", "Choose describing words", "Small is beautiful"],
  mini: [
    mc("Which describes how a snail feels?", "slimy", [["Tuesday", "A day."], ["seven", "A number."]], o("Touch.", "Slimy.")),
    mc("Poets often...", "notice small details", [["skip details", "No."], ["only count", "No."]], o("Look.", "Notice.")),
    tf("A poem can be short.", true, o("Yes.", "Yes.")),
  ],
};

const sound = {
  id: "sound", kind: "try", title: "Sounds and senses",
  words: { alliteration: "Words near each other starting with the same sound.", senses: "Seeing, hearing, touching, smelling and tasting." },
  stops: [
    ["Same sound", "**Alliteration** repeats a first sound.", "Silly snail slides slowly.",
      [X("Sound play", "meadow", ["Sss", "Silly snail slides.", [["🐌", 50, 60]]], ["Bbb", "Busy bee buzzes.", [["🐝", 50, 45]]]),
       HANDS("Try this with a grown-up.", "Sense hunt", ["A small object", "Paper", "Pencil"], ["Hold the object.", "Say how it looks.", "Say how it feels.", "Say one sound word."])],
      mc("Which has alliteration?", "busy bee buzzing", [["red car", "Different sounds."], ["the old hat", "No."]], o("Same start.", "Busy bee."))],
    ["Use senses", "Poets use the **senses**.", "What can you see, hear or touch?",
      [E("Five senses.", "👂", "Listen carefully."), P(2, "A leaf feels smooth or rough.", "A green leaf close up.")],
      tf("Smell is one of the senses.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Same first sounds", "Use your senses", "Say it aloud"],
  mini: [
    mc("Alliteration is...", "words starting with the same sound", [["words that rhyme", "Rhyme is end sounds."], ["long words", "No."]], o("Start.", "Same start.")),
    mc("How many main senses are there?", "five", [["two", "Count."], ["ten", "Count."]], o("See, hear...", "Five.")),
    tf("Hearing is a sense.", true, o("Yes.", "Yes.")),
  ],
};

const rhyme = {
  id: "rhyme", kind: "play", title: "Rhyme and rhythm",
  words: { rhyme: "Words that sound the same at the end.", rhythm: "The beat in words." },
  stops: [
    ["Ends match", "**Rhyme** words end alike.", "Cat and hat. Bee and tree.",
      [X("Rhyme pairs", "meadow", ["One", "Bee and tree.", [["🐝", 35, 55], ["🌳", 65, 55]]], ["Two", "Star and car.", [["⭐", 35, 55], ["🚗", 65, 55]]]),
       GAME("Match the rhyming pictures.", "memory_match", "Rhyme pairs", "Find the matching pairs.", ["🐱", "🎩", "🐝", "🌳", "⭐", "🚗"])],
      mc("Which rhymes with tree?", "bee", [["ant", "Ends differently."], ["dog", "No."]], o("Ee sound.", "Bee."))],
    ["Beat", "Clap the **rhythm**.", "Tap each beat as you read.",
      [E("Clap hands.", "👏", "Keep the beat.")],
      tf("A poem must always rhyme.", false, o("Some do not.", "No."))],
  ],
  sum: ["Rhyme ends alike", "Clap the beat", "Not all rhyme"],
  mini: [
    mc("Which rhymes with hat?", "cat", [["cup", "No."], ["hen", "No."]], o("At sound.", "Cat.")),
    mc("The beat of words is...", "rhythm", [["rhyme", "End sounds."], ["title", "Name."]], o("Clap.", "Rhythm.")),
    tf("Star and car rhyme.", true, o("Yes.", "Yes.")),
  ],
};

const write = {
  id: "write", kind: "use", title: "Write your poem",
  words: { line: "One row of words in a poem.", verse: "A group of lines." },
  stops: [
    ["Build lines", "Write one **line** for each idea.", "Small ladybird, red and round.",
      [X("Four lines", "meadow", ["Name", "Small ladybird.", [["🐞", 50, 55]]], ["Look", "Red with black dots.", [["🐞", 50, 55, "dots"]]], ["Move", "Crawling on a leaf.", [["🍃", 55, 65], ["🐞", 45, 55]]])],
      mc("A single row in a poem is a...", "line", [["paragraph", "Prose."], ["title", "Name."]], o("Row.", "Line."))],
    ["Read aloud", "A group of lines is a **verse**.", "Read slowly and use your voice.",
      [E("A speaking voice.", "🗣️", "Perform it.")],
      tf("Reading aloud helps you hear rhythm.", true, o("Yes.", "Yes."))],
  ],
  sum: ["One idea per line", "Lines make verses", "Read it aloud"],
  mini: [
    mc("A group of lines is a...", "verse", [["vase", "Holds flowers."], ["voice", "Speaking."]], o("Group.", "Verse.")),
    mc("Before writing, you should...", "look closely at your thing", [["shut your eyes always", "No."], ["skip planning", "No."]], o("Notice.", "Look.")),
    tf("A title can tell what the poem is about.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "english-class-2-poems-about-small-things", subject: "english", cls: 2, topic: 9, title: "Poems About Small Things", unit: "Poetry",
  summary: "Look closely, use the senses, try alliteration and rhyme, then write a short poem.",
  objectives: ["Describe with care", "Use alliteration", "Find rhymes", "Write and perform a poem"],
  can: ["I can describe small things", "I can use alliteration", "I can find rhymes", "I can read my poem aloud"],
  real: "Poems help us notice the tiny wonders around us.",
  std: [NC("3R3", "Prepare poems to read aloud and perform"), NC("3W1", "Plan writing by discussing and recording ideas")],
  warm: [mc("Which is a naming word?", "snail", [["slowly", "How."], ["run", "Action."]], o("Thing.", "Snail.")), mc("Which word describes?", "tiny", [["jump", "Action."], ["the", "No."]], o("Size.", "Tiny.")), tf("A sentence starts with a capital.", true, o("Yes.", "Yes."))],
  parts: [look, sound, rhyme, write],
  oak: { programme: "english-primary-year-3", units: ["poetry-inspired-by-big-and-small-objects-understanding-form"], lessons: ["writing-poems-about-small-things"], words: ["poem", "alliteration", "rhythm"],
    mis: [["Children may think all poems must rhyme", ["q9", "q16"]], ["Children may think alliteration means rhyme", ["q7", "q11"]], ["Children may write long sentences instead of lines", ["q13", "q24"]]] },
  clip: { title: "Hana and the ladybird", caption: "Hana finds a poem in the garden.", backdrop: "meadow", scenes: [
    ["Garden.", "Hana sits very still.", [["👧", 30, 55, "Hana"]]],
    ["Bug.", "A ladybird walks on a leaf.", [["🐞", 60, 55], ["🍃", 60, 70]]],
    ["Look.", "She counts its black spots.", [["🔍", 55, 45], ["🐞", 60, 55]]],
    ["Words.", "Red, round, tiny and slow.", [["💭", 40, 30]]],
    ["Write.", "She writes four short lines.", [["✏️", 50, 55], ["📄", 60, 60]]],
    ["Read.", "She reads it to Ammi.", [["👧", 35, 55], ["👩", 65, 55]]],
    ["Smile.", "Ammi smiles and claps.", [["👏", 50, 45], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("look", "recall", "k.fact", mc("Writing that paints pictures with few words is a...", "poem", [["list", "No."], ["map", "No."]], o("Pictures.", "Poem.")), mc("To say what something is like is to...", "describe it", [["erase it", "No."], ["count it", "No."]], o("Tell.", "Describe."))),
    Q("sound", "recall", "s.fact", mc("Words starting with the same sound make...", "alliteration", [["rhyme", "End sounds."], ["verse", "Group of lines."]], o("Start.", "Alliteration.")), mc("Which sense uses your nose?", "smell", [["sight", "Eyes."], ["hearing", "Ears."]], o("Nose.", "Smell."))),
    Q("rhyme", "recall", "r.fact", mc("Which pair rhymes?", "fox and box", [["fox and fish", "No."], ["box and bag", "No."]], o("Ox sound.", "Fox, box.")), mc("The beat in words is called...", "rhythm", [["spelling", "No."], ["margin", "No."]], o("Beat.", "Rhythm."))),
    Q("write", "recall", "w.fact", mc("A row of words in a poem is a...", "line", [["lane", "Road."], ["lid", "No."]], o("Row.", "Line.")), mc("Several lines together form a...", "verse", [["vest", "Clothes."], ["vote", "No."]], o("Group.", "Verse."))),
    Q("sound", "recall", "s.fact2", mc("How do you use your ears?", "to hear sounds", [["to see colours", "Eyes."], ["to taste food", "Tongue."]], o("Listen.", "Hear.")), mc("Which sense uses your fingers?", "touch", [["smell", "Nose."], ["sight", "Eyes."]], o("Feel.", "Touch."))),
    Q("look", "reason", "r.small", mc("Why look closely before writing?", "to find exact words", [["to make it long", "No."], ["to forget details", "No."]], o("Notice.", "Exact words.")), mc("Why is 'tiny speckled egg' better than 'egg'?", "it gives a clear picture", [["it is shorter", "No."], ["it rhymes", "No."]], o("Picture.", "Clear."))),
    Q("sound", "reason", "r.allit", mc("Why use alliteration?", "it makes lines fun to say", [["it makes words disappear", "No."], ["it fixes spelling", "No."]], o("Sound.", "Fun to say.")), mc("Which line uses alliteration?", "Seven slow snails", [["Big grey rock", "Mixed sounds."], ["A tall old tree", "Not the same."]], o("Sss.", "Seven slow snails."))),
    Q("rhyme", "reason", "r.rhyme", mc("Does every poem need rhyme?", "no, many do not", [["yes, always", "No."], ["only long ones", "No."]], o("Free.", "No.")), mc("Why clap while reading?", "to feel the beat", [["to wake the room", "No."], ["to spell words", "No."]], o("Beat.", "Rhythm."))),
    Q("write", "reason", "r.line", mc("Why put one idea on each line?", "so each picture stands out", [["to waste paper", "No."], ["to hide words", "No."]], o("Clear.", "Stands out.")), mc("Why read your poem aloud?", "to hear if it sounds right", [["to make it longer", "No."], ["to erase rhymes", "No."]], o("Listen.", "Hear."))),
    Q("look", "reason", "r.title", mc("Why give a poem a title?", "it tells the reader what to expect", [["it ends the poem", "No."], ["it is required to rhyme", "No."]], o("Start.", "Expect.")), mc("Which title fits a poem about a button?", "The Little Button", [["The Big Ocean", "Wrong topic."], ["My Holiday", "Wrong topic."]], o("Match.", "Button."))),
    Q("sound", "reason", "r.sense", mc("Which line uses touch?", "The stone feels cold and smooth.", [["The bird sings high.", "Hearing."], ["The soup smells nice.", "Smell."]], o("Feel.", "Cold, smooth.")), mc("Which line uses hearing?", "The rain taps the window.", [["The rose is red.", "Sight."], ["The pebble is rough.", "Touch."]], o("Sound.", "Taps."))),
    Q("look", "reason", "l.pick", ms("Which describe size? Pick two.", ["tiny", "huge"], ["green", "noisy"], o("Big or small.", "Two.")), ms("Which describe colour? Pick two.", ["crimson", "golden"], ["bumpy", "loud"], o("See.", "Two."))),
    Q("rhyme", "reason", "r.pick", ms("Which rhyme with cat? Pick two.", ["mat", "bat"], ["dog", "cup"], o("At.", "Mat, bat.")), ms("Which rhyme with sun? Pick two.", ["run", "fun"], ["sit", "moon"], o("Un.", "Run, fun."))),
    Q("write", "reason", "w.pick", ms("Which help a poem? Pick two.", ["describing words", "a clear title"], ["a shopping receipt", "a blank page"], o("Craft.", "Two.")), ms("Which are good ways to perform? Pick two.", ["speak clearly", "use your voice"], ["mumble", "rush"], o("Clear.", "Two."))),
    Q("look", "apply", "a.tf", tf("A raindrop can be a poem topic.", true, o("Yes.", "Yes.")), tf("Poems may only be about big things.", false, o("Small too.", "No."))),
    Q("sound", "apply", "b.tf", tf("'Funny frog' is alliteration.", true, o("F and f.", "Yes.")), tf("'Blue sky' is alliteration.", false, o("B and s.", "No."))),
    Q("rhyme", "apply", "c.tf", tf("'Night' and 'light' rhyme.", true, o("Yes.", "Yes.")), tf("'Sun' and 'sand' rhyme.", false, o("Ends differ.", "No."))),
    Q("sound", "apply", "d.st", st("Type the sense for your eyes.", ["sight", "seeing", "see"], o("s...", "sight.")), st("Type the sense for your ears.", ["hearing", "hear"], o("h...", "hearing."))),
    Q("rhyme", "apply", "e.st", st("Type a word that rhymes with bee, starting with tr.", ["tree"], o("tr...", "tree.")), st("Type a word that rhymes with cake, starting with l.", ["lake"], o("l...", "lake."))),
    Q("write", "apply", "f.st", st("Type the word for a group of lines.", ["verse"], o("v...", "verse.")), st("Type the word for one row in a poem.", ["line"], o("l...", "line."))),
    Q("sound", "apply", "g.fill", fill("Finish the alliteration.", "{b1} {b2} hops.", [["Freddie", "Apple", "Kite"], ["frog", "snake", "bear"]], o("F sound.", "Freddie frog.")), fill("Finish the snake line.", "Slippery {b1} {b2} silently.", [["snake", "goat", "bear"], ["slides", "jumps", "runs"]], o("S sound.", "snake slides."))),
    Q("rhyme", "apply", "h.fill", fill("Finish the rhyme.", "The little {b1} sat on a {b2}.", [["cat", "dog", "cow"], ["mat", "box", "bed"]], o("At sound.", "cat, mat.")), fill("Finish this rhyme.", "I saw a {b1} up in a {b2}.", [["bee", "fly", "ant"], ["tree", "bush", "nest"]], o("Ee sound.", "bee, tree."))),
    Q("look", "apply", "i.match", mat("Match the thing to the word.", [["feather", "soft"], ["rock", "hard"], ["ice", "cold"]], o("Feel.", "Right pairs.")), mat("Match the sense to the body.", [["sight", "eyes"], ["smell", "nose"], ["taste", "tongue"]], o("Body.", "Right pairs."))),
    Q("write", "apply", "j.match", mat("Match the word to meaning.", [["verse", "group of lines"], ["rhythm", "the beat"], ["title", "name of poem"]], o("Words.", "Right pairs.")), mat("Match the pair.", [["star", "car"], ["cat", "hat"], ["dog", "log"]], o("Rhymes.", "Right pairs."))),
    Q("write", "apply", "k.order", ord("Order the writing steps.", ["look closely", "list words", "write lines"], o("Look first.", "Right order.")), ord("Order these to perform.", ["practise", "stand up", "read aloud"], o("Practise first.", "Right order."))),
    Q("rhyme", "apply", "l.order", ord("Order the lines to make sense.", ["I find a snail", "I watch it slide", "I wave goodbye"], o("Find first.", "Right order.")), ord("Order by size, smallest first.", ["seed", "apple", "tree"], o("Small first.", "Right order."))),
    Q("look", "apply", "m.hot", hot("Tap the smallest thing.", [["🐜", "ant", 25, 50], ["🐘", "elephant", 75, 50]], ["ant"], { ...o("Tiny.", "ant."), labels: true }), hot("Tap what buzzes.", [["🐝", "bee", 25, 50], ["🐌", "snail", 75, 50]], ["bee"], { ...o("Bzz.", "bee."), labels: true })),
    Q("sound", "apply", "n.hot", hot("Tap the word that starts like sun.", [["🐍", "snake", 25, 50], ["🐱", "cat", 75, 50]], ["snake"], { ...o("S sound.", "snake."), labels: true }), hot("Tap the thing you can smell.", [["🌹", "rose", 25, 50], ["🪨", "stone", 75, 50]], ["rose"], { ...o("Sweet.", "rose."), labels: true })),
    Q("write", "apply", "o.slider", sld("A poem has 2 verses of 4 lines. Slide lines.", { min: 0, max: 12, step: 1 }, 8, 0, o("4+4.", "8.")), sld("A verse has 4 lines. You wrote 3. Slide lines left.", { min: 0, max: 6, step: 1 }, 1, 0, o("4−3.", "1."))),
    Q("sound", "apply", "p.slider", sld("Slide the number of senses.", { min: 0, max: 8, step: 1 }, 5, 0, o("Five.", "5.")), sld("Count the beats: snail, snail, go. Slide.", { min: 0, max: 6, step: 1 }, 3, 0, o("Three.", "3."))),
  ],
})];
