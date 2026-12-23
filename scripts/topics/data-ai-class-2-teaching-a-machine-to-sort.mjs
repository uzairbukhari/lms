// Class 2 Data & AI topic 9: teaching a machine to sort (CSTA / AI4K12).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, CSTA, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const sort = {
  id: "sort", kind: "learn", title: "Sorting by features",
  words: { sort: "Put things into groups.", feature: "Something you can notice, like colour or shape." },
  stops: [
    ["Groups", "We **sort** things by **feature**s.", "Red fruit in one basket. Yellow in another.",
      [X("Fruit sorting", "kitchen", ["Mixed", "Fruit is all mixed.", [["🍎", 40, 55], ["🍌", 60, 55]]], ["Sorted", "Red here, yellow there.", [["🍎", 25, 55, "red"], ["🍌", 75, 55, "yellow"]]])],
      mc("Which is a feature of a banana?", "it is yellow", [["it sleeps", "No."], ["it can read", "No."]], o("Look.", "Yellow."))],
    ["Many features", "Size, colour and shape are features.", "One thing can have many.",
      [P(1, "We can sort fruit by colour and shape.", "A bowl of mixed fruit.")],
      tf("Shape is a feature we can use to sort.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Group things", "Look for features", "Colour, size, shape"],
  mini: [
    mc("To sort means to...", "put things in groups", [["throw things", "No."], ["paint things", "No."]], o("Groups.", "Group.")),
    mc("Which is a feature of a ball?", "round", [["Monday", "A day."], ["quietly", "No."]], o("Shape.", "Round.")),
    tf("Colour can be a feature.", true, o("Yes.", "Yes.")),
  ],
};

const examples = {
  id: "examples", kind: "try", title: "Show examples",
  words: { example: "One thing that shows what a group is like.", label: "A name tag for a group." },
  stops: [
    ["Teach with examples", "Show the computer many **example**s.", "Give each one a **label**, like 'cat' or 'dog'.",
      [X("Cat or dog", "home", ["Cats", "Many cat pictures, each labelled cat.", [["🐱", 30, 55, "cat"], ["🐱", 45, 55]]], ["Dogs", "Many dog pictures, labelled dog.", [["🐶", 65, 55, "dog"], ["🐶", 80, 55]]])],
      mc("What does a label do?", "names the group", [["colours the picture", "No."], ["hides the picture", "No."]], o("Name.", "Name."))],
    ["Be the machine", "Play: learn from cards, then guess.", "The computer finds what examples share.",
      [HANDS("Play with a grown-up.", "Sorting robot", ["Picture cards", "Two boxes"], ["Show five apple cards.", "Show five banana cards.", "Hide the labels.", "Let the robot guess the box."]), E("A robot sorting.", "🤖", "Practice.")],
      tf("Examples help a machine learn.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Many examples", "Label each one", "Machine finds patterns"],
  mini: [
    mc("A picture used to teach is an...", "example", [["elbow", "No."], ["engine", "No."]], o("Show.", "Example.")),
    mc("For a cat picture the label is...", "cat", [["blue", "Colour."], ["run", "Action."]], o("Name.", "Cat.")),
    tf("A machine learns better with more examples.", true, o("Yes.", "Yes.")),
  ],
};

const test = {
  id: "test", kind: "play", title: "Test the sorter",
  words: { test: "Check with new things.", mistake: "A wrong answer." },
  stops: [
    ["New things", "**Test** with things it has not seen.", "Then count right guesses and **mistake**s.",
      [X("Guess time", "classroom", ["Guess", "The robot guesses 'apple'.", [["🤖", 35, 55], ["🍎", 65, 55]]], ["Wrong", "It calls a red ball an apple.", [["🤖", 35, 55], ["🔴", 65, 55]]]),
       GAME("Match the sorting pictures.", "memory_match", "Sort pairs", "Find the matching pairs.", ["🍎", "🍌", "🐱", "🐶", "⚽", "🤖"])],
      mc("How do we test a sorter?", "use new things it has not seen", [["use the same card again", "Too easy."], ["shut it off", "No."]], o("New.", "New things."))],
    ["Fix it", "More varied examples help.", "Add red balls labelled 'ball'.",
      [E("Magnifying glass.", "🔍", "Check again.")],
      tf("Mistakes can teach us what to fix.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Test new things", "Count mistakes", "Add better examples"],
  mini: [
    mc("A wrong answer is a...", "mistake", [["magnet", "No."], ["menu", "No."]], o("Wrong.", "Mistake.")),
    mc("The sorter mixes up balls and apples. What helps?", "more ball examples", [["fewer examples", "Worse."], ["hide the balls", "Does not teach."]], o("Show more.", "More balls.")),
    tf("Testing helps find errors.", true, o("Yes.", "Yes.")),
  ],
};

const fair = {
  id: "fair", kind: "use", title: "Fair examples",
  words: { fair: "Treating all kinds equally.", variety: "Many different kinds." },
  stops: [
    ["Include all", "Use a **variety** of examples.", "Big dogs, small dogs, brown and white.",
      [X("All sorts of dogs", "meadow", ["Some", "Only brown dogs taught.", [["🐕", 40, 55, "brown"]]], ["All", "Add white and spotted dogs.", [["🐕", 25, 55], ["🐩", 55, 55], ["🐶", 80, 55]]])],
      mc("Why teach with many kinds of dog?", "so it knows all dogs", [["to be louder", "No."], ["to use more paper", "No."]], o("All.", "All dogs."))],
    ["Be fair", "A **fair** sorter does not leave anyone out.", "People check that it works for everyone.",
      [P(2, "People check the computer together.", "People working on a computer."), E("A balance.", "⚖️", "Fair.")],
      tf("A fair tool works for many kinds of people.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Use variety", "Check for fairness", "People look too"],
  mini: [
    mc("Many different kinds is called...", "variety", [["village", "Place."], ["valley", "Land."]], o("Kinds.", "Variety.")),
    mc("Who should check a sorter?", "people", [["only the computer", "Check too."], ["nobody", "No."]], o("Humans.", "People.")),
    tf("A sorter taught only one kind may be unfair.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "data-ai-class-2-teaching-a-machine-to-sort", subject: "data-ai", cls: 2, topic: 9, title: "Teaching a Machine to Sort", unit: "Artificial Intelligence",
  summary: "Sort by features, teach with labelled examples, test and check fairness.",
  objectives: ["Sort by features", "Use labelled examples", "Test for mistakes", "Think about fairness"],
  can: ["I can sort by features", "I can label examples", "I can test and fix", "I can say why variety matters"],
  real: "Photo apps learn to find cats from many labelled pictures.",
  std: [CSTA("1B-AP-09", "Create programs that use variables to store and modify data"), CSTA("1B-DA-07", "Use data to highlight or propose cause-and-effect relationships, predict outcomes, or communicate an idea")],
  warm: [mc("Which is a robot?", "a machine that follows instructions", [["a flower", "Living."], ["a rock", "No."]], o("Machine.", "Robot.")), mc("Which group does a mango belong to?", "fruit", [["tools", "No."], ["animals", "No."]], o("Food.", "Fruit.")), tf("Computers follow instructions.", true, o("Yes.", "Yes."))],
  parts: [sort, examples, test, fair],
  oak: { programme: "computing-primary-year-3", units: ["sequences-in-music"], lessons: ["sorting-and-grouping-data"], words: ["sort", "label", "test"],
    mis: [["Children may think machines see like people", ["q6", "q9"]], ["Children may think one example is enough", ["q7", "q14"]], ["Children may think computers are always right", ["q10", "q19"]]] },
  clip: { title: "Zoya's sorting robot", caption: "Zoya teaches a toy robot to sort.", backdrop: "home", scenes: [
    ["Robot.", "Zoya has a toy robot.", [["👧", 30, 55, "Zoya"], ["🤖", 65, 55]]],
    ["Apples.", "She shows it apple cards.", [["🍎", 55, 45]]],
    ["Bananas.", "Then banana cards too.", [["🍌", 55, 45]]],
    ["Ball.", "It calls a red ball an apple.", [["🔴", 55, 55]]],
    ["Fix.", "She shows many ball cards.", [["⚽", 55, 55]]],
    ["Test.", "Now it gets the ball right.", [["✅", 55, 40]]],
    ["Happy.", "Zoya and the robot celebrate.", [["🎉", 50, 40], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("sort", "recall", "s.fact", mc("Putting things into groups is...", "sorting", [["singing", "No."], ["sleeping", "No."]], o("Groups.", "Sorting.")), mc("Colour, size and shape are...", "features", [["furniture", "No."], ["friends", "No."]], o("Notice.", "Features."))),
    Q("examples", "recall", "e.fact", mc("The word written on a group of cards is its...", "label", [["lamp", "No."], ["leaf", "No."]], o("Name.", "Label.")), mc("A sample card that teaches the machine is an...", "example picture", [["empty box", "No."], ["echo", "Sound."]], o("Show.", "Example."))),
    Q("test", "recall", "t.fact", mc("Checking with new things is called a...", "test", [["tent", "No."], ["toast", "No."]], o("Check.", "Test.")), mc("When the sorter guesses wrongly, it made a...", "mistake", [["meal", "No."], ["map", "No."]], o("Wrong.", "Mistake."))),
    Q("fair", "recall", "f.fact", mc("Many different kinds is...", "variety", [["silence", "No."], ["a ladder", "No."]], o("Kinds.", "Variety.")), mc("Treating all kinds equally is being...", "fair", [["fast", "Speed."], ["funny", "No."]], o("Equal.", "Fair."))),
    Q("sort", "recall", "s.fact2", mc("Which group fits a car and a bus?", "vehicles", [["fruit", "No."], ["clothes", "No."]], o("Ride.", "Vehicles.")), mc("Which belongs with socks and hats?", "a coat", [["a spoon", "Kitchen."], ["a pencil", "School."]], o("Wear.", "Coat."))),
    Q("sort", "reason", "r.feat", mc("Why pick a feature before sorting?", "so we know what to look for", [["to make it slower", "No."], ["to make noise", "No."]], o("Plan.", "What to look for.")), mc("Apples and balls are both round. To tell them apart, use...", "colour or stem", [["only roundness", "Both round."], ["the day", "No."]], o("Other feature.", "Stem."))),
    Q("examples", "reason", "r.many", mc("Why show many examples, not one?", "one example does not show all kinds", [["one is too big", "No."], ["machines like noise", "No."]], o("Kinds.", "More kinds.")), mc("Why label each picture?", "so the machine knows the right group", [["to make it colourful", "No."], ["to hide it", "No."]], o("Answer.", "Group."))),
    Q("examples", "reason", "r.wrong", mc("A label says 'dog' on a cat picture. What happens?", "the machine learns wrongly", [["nothing changes ever", "No."], ["it becomes a dog", "No."]], o("Wrong label.", "Learns wrongly.")), mc("Why hide the label when testing?", "so the machine has to guess", [["to save ink", "No."], ["it is pretty", "No."]], o("Guess.", "Guess."))),
    Q("test", "reason", "r.new", mc("Why test with new pictures?", "to see if it really learned", [["to show off", "No."], ["to use paper", "No."]], o("Real.", "Learned.")), mc("A sorter is right 2 times out of 10. It is...", "not ready yet", [["perfect", "No."], ["finished", "No."]], o("Few right.", "Not ready."))),
    Q("fair", "reason", "r.bias", mc("A sorter saw only brown dogs. A white dog may be...", "missed", [["always right", "No."], ["sorted first", "No."]], o("Not seen.", "Missed.")), mc("How can we make a sorter fairer?", "add more kinds of examples", [["remove examples", "Worse."], ["never test", "No."]], o("Variety.", "More kinds."))),
    Q("fair", "reason", "r.check", mc("Why should people check a machine?", "machines can make mistakes", [["machines are alive", "No."], ["machines are always right", "No."]], o("Errors.", "Mistakes.")), mc("A photo app misses a child's face. What next?", "test more and add examples", [["do nothing", "No."], ["blame the child", "Unfair."]], o("Improve.", "Add examples."))),
    Q("sort", "reason", "s.pick", ms("Which are features? Pick two.", ["size", "colour"], ["Friday", "quickly"], o("Look.", "Size, colour.")), ms("Which sort by shape? Pick two.", ["round group", "square group"], ["tasty group", "loud group"], o("Shape.", "Round, square."))),
    Q("examples", "reason", "e.pick", ms("Which help teach cats? Pick two.", ["cat photos", "the label cat"], ["a blank page", "a wrong label"], o("Teach.", "Two.")), ms("Which are good examples for fruit? Pick two.", ["apple picture", "mango picture"], ["a shoe", "a chair"], o("Fruit.", "Two."))),
    Q("test", "reason", "t.pick", ms("Which help after a mistake? Pick two.", ["add examples", "test again"], ["ignore it", "switch labels randomly"], o("Fix.", "Two.")), ms("Which are good tests? Pick two.", ["new apple photo", "new banana photo"], ["the same card", "no pictures"], o("New.", "Two."))),
    Q("sort", "apply", "a.tf", tf("A thing can have more than one feature.", true, o("Yes.", "Yes.")), tf("You can only sort by colour.", false, o("Shape and size too.", "No."))),
    Q("examples", "apply", "b.tf", tf("Labels tell the machine the right group.", true, o("Yes.", "Yes.")), tf("Machines learn best with no examples.", false, o("Need examples.", "No."))),
    Q("fair", "apply", "c.tf", tf("A variety of examples helps fairness.", true, o("Yes.", "Yes.")), tf("Computers can never be unfair.", false, o("They copy gaps.", "No."))),
    Q("sort", "apply", "d.st", st("Type the word for putting into groups.", ["sort", "sorting"], o("s...", "sort.")), st("Type a feature word meaning 'how big'.", ["size"], o("s...", "size."))),
    Q("examples", "apply", "e.st", st("Type the name tag word: l...", ["label"], o("l...", "label.")), st("Type the word for a helper machine that sorts.", ["robot", "computer"], o("r...", "robot."))),
    Q("test", "apply", "f.st", st("Type the word for checking with new things.", ["test", "testing"], o("t...", "test.")), st("Type the word for a wrong guess.", ["mistake", "error"], o("m...", "mistake."))),
    Q("examples", "apply", "g.fill", fill("Finish the teaching fact.", "We give each {b1} a {b2}.", [["example", "biscuit", "cloud"], ["label", "hat", "song"]], o("Teach.", "example, label.")), fill("Finish the learning fact.", "A machine learns from many {b1} and finds {b2}.", [["examples", "naps", "snacks"], ["patterns", "shoes", "rain"]], o("Learn.", "examples, patterns."))),
    Q("test", "apply", "h.fill", fill("Finish the testing fact.", "We {b1} with {b2} pictures.", [["test", "sleep", "paint"], ["new", "old", "blank"]], o("Check.", "test, new.")), fill("Finish the fixing fact.", "A {b1} shows what we should {b2}.", [["mistake", "sandwich", "kite"], ["fix", "eat", "throw"]], o("Improve.", "mistake, fix."))),
    Q("sort", "apply", "i.match", mat("Match item to group.", [["apple", "fruit"], ["sock", "clothes"], ["bus", "vehicle"]], o("Group.", "Right pairs.")), mat("Match the feature.", [["banana", "yellow"], ["ball", "round"], ["elephant", "big"]], o("Look.", "Right pairs."))),
    Q("fair", "apply", "j.match", mat("Match word to meaning.", [["variety", "many kinds"], ["fair", "treats all equally"], ["test", "check"]], o("Words.", "Right pairs.")), mat("Match problem to fix.", [["only brown dogs", "add white dogs"], ["wrong label", "correct it"], ["not tested", "try new photos"]], o("Fix.", "Right pairs."))),
    Q("examples", "apply", "k.order", ord("Order teaching a sorter.", ["show examples", "test it", "fix mistakes"], o("Teach first.", "Right order.")), ord("Order the steps.", ["choose groups", "label pictures", "let it guess"], o("Groups first.", "Right order."))),
    Q("test", "apply", "l.order", ord("Order by how much it learned from.", ["1 picture", "10 pictures", "100 pictures"], o("Fewest first.", "Right order.")), ord("Order after a mistake.", ["notice the mistake", "add examples", "test again"], o("Notice first.", "Right order."))),
    Q("sort", "apply", "m.hot", hot("Tap the fruit.", [["🍎", "apple", 25, 50], ["🚗", "car", 75, 50]], ["apple"], { ...o("Food.", "apple."), labels: true }), hot("Tap the animal.", [["🐱", "cat", 25, 50], ["🧦", "sock", 75, 50]], ["cat"], { ...o("Living.", "cat."), labels: true })),
    Q("fair", "apply", "n.hot", hot("Tap the more varied group.", [["🐕", "only one dog", 25, 50], ["🐩", "many dog kinds", 75, 50]], ["many dog kinds"], { ...o("Variety.", "many."), labels: true }), hot("Tap who should check.", [["🧑", "a person", 25, 50], ["📦", "a box", 75, 50]], ["a person"], { ...o("Human.", "person."), labels: true })),
    Q("test", "apply", "o.slider", sld("The robot got 8 of 10 right. Slide mistakes.", { min: 0, max: 10, step: 1 }, 2, 0, o("10−8.", "2.")), sld("It got 3 wrong out of 10. Slide right guesses.", { min: 0, max: 10, step: 1 }, 7, 0, o("10−3.", "7."))),
    Q("examples", "apply", "p.slider", sld("5 cat cards and 5 dog cards. Slide total.", { min: 0, max: 15, step: 1 }, 10, 0, o("5+5.", "10.")), sld("Add 4 more cards to 10. Slide total.", { min: 0, max: 20, step: 1 }, 14, 0, o("10+4.", "14."))),
  ],
})];
