// Class 5 Data & AI topic 8: binary numbers.
import { topic, P, Q, o, X, E, HANDS, GAME, CSTA, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const bits = {
  id: "bits", kind: "learn", title: "Bits and bytes",
  words: { binary: "A number system with only 0 and 1.", bit: "One binary digit, 0 or 1.", byte: "A group of eight bits." },
  stops: [
    ["On and off", "Computers use **binary**.", "Each **bit** is 0 for off or 1 for on.",
      [X("Switches", "lab", ["Off", "Switch off means 0.", [["⚫", 40, 55, "0"]]], ["On", "Switch on means 1.", [["💡", 60, 55, "1"]]])],
      mc("How many digits does binary use?", "two", [["ten", "That is decimal."], ["eight", "No."]], o("0 and 1.", "two."))],
    ["A byte", "Eight bits make one **byte**.", "A byte can stand for a letter.",
      [P(1, "Computer chips are full of tiny switches.", "A close view of a circuit board."), E("Eight boxes.", "🟦", "8 bits.")],
      tf("A byte has 8 bits.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Binary uses 0 and 1", "One bit is one switch", "8 bits make a byte"],
  mini: [
    mc("One binary digit is a...", "bit", [["byte", "Eight bits."], ["bite", "Food."]], o("Short.", "bit.")),
    mc("In binary, 'on' is...", "1", [["0", "Off."], ["2", "Not used."]], o("On.", "1.")),
    tf("Binary uses the digit 2.", false, o("Only 0 and 1.", "No.")),
  ],
};

const place = {
  id: "place", kind: "try", title: "Place values",
  words: { "place value": "The value a digit has because of its position.", decimal: "Our usual base ten system." },
  stops: [
    ["Double each step", "Binary **place value**s are 8, 4, 2, 1.", "Each place is twice the one on its right.",
      [X("Card values", "classroom", ["Cards", "Eight, four, two, one.", [["8", 25, 55], ["4", 45, 55], ["2", 65, 55], ["1", 85, 55]]], ["Add", "Add the cards that are on.", [["➕", 50, 40]]])],
      mc("The place left of 4 is worth...", "8", [["5", "Double, not add one."], ["16", "That is the next."]], o("Double.", "8."))],
    ["Read a number", "1010 is 8 plus 2, which is 10.", "**Decimal** is what we count with normally.",
      [E("Four cards.", "🃏", "1010."), HANDS("Make binary cards with a grown-up.", "Binary cards", ["Four cards", "Marker"], ["Write 8, 4, 2, 1.", "Flip cards on or off.", "Add the on values.", "Make 5, 9 and 13."])],
      tf("Binary 0101 is decimal 5.", true, o("4 + 1.", "Yes."))],
  ],
  sum: ["8, 4, 2, 1", "Add the on places", "0101 is 5"],
  mini: [
    mc("Binary 0011 equals...", "3", [["11", "Read in binary."], ["2", "2 + 1."]], o("2+1.", "3.")),
    mc("Binary 1000 equals...", "8", [["1000", "That is decimal."], ["4", "Fourth place is 8."]], o("First card.", "8.")),
    tf("Each place doubles going left.", true, o("Yes.", "Yes.")),
  ],
};

const make = {
  id: "make", kind: "play", title: "Make numbers",
  words: { convert: "Change from one form to another.", maximum: "The biggest possible." },
  stops: [
    ["Write in binary", "To **convert** 6, use 4 and 2.", "Six is 0110.",
      [X("Build six", "lab", ["Four", "Turn on four.", [["💡", 45, 55, "4"]]], ["Two", "Turn on two.", [["💡", 65, 55, "2"]]], ["Total", "That is six.", [["6", 55, 35]]]),
       GAME("Match pictures of switches.", "memory_match", "Switch pairs", "Find the matching pairs.", ["💡", "⚫", "🔌", "💻", "🔢", "🧮"])],
      mc("6 in 4-bit binary is...", "0110", [["1100", "That is 12."], ["0101", "That is 5."]], o("4+2.", "0110."))],
    ["Biggest number", "With four bits the **maximum** is 1111.", "8 + 4 + 2 + 1 = 15.",
      [E("All lights on.", "💡", "15.")],
      tf("Four bits can reach 15.", true, o("8+4+2+1.", "Yes."))],
  ],
  sum: ["Pick the cards", "Add the values", "Max of 4 bits is 15"],
  mini: [
    mc("Binary 1111 equals...", "15", [["4", "Adds the values."], ["16", "That needs five bits."]], o("8+4+2+1.", "15.")),
    mc("What is 9 in binary?", "1001", [["1010", "That is 10."], ["0111", "That is 7."]], o("8+1.", "1001.")),
    tf("Binary 0000 is zero.", true, o("All off.", "Yes.")),
  ],
};

const use = {
  id: "use", kind: "use", title: "Binary in real life",
  words: { pixel: "A tiny dot in a picture.", data: "Information a computer stores." },
  stops: [
    ["Pictures and letters", "Computers store **data** as bits.", "A black and white **pixel** can be 0 or 1.",
      [X("Pixel art", "classroom", ["Grid", "A grid of dots.", [["⬜", 35, 55], ["⬛", 50, 55], ["⬜", 65, 55]]], ["Code", "0 1 0.", [["010", 50, 40]]])],
      mc("A black or white pixel needs...", "one bit", [["one byte only", "A bit is enough."], ["ten bits", "Too many."]], o("Two choices.", "1 bit."))],
    ["Letters too", "Each letter has a number code.", "The code is kept in binary.",
      [P(2, "Screens show pictures made of tiny dots.", "A screen showing colourful pixels."), E("A letter A.", "🅰️", "Has a code.")],
      tf("Text is stored as numbers.", true, o("Codes.", "Yes."))],
  ],
  sum: ["Bits store data", "Pixels can be bits", "Letters have codes"],
  mini: [
    mc("A picture is made of...", "pixels", [["petals", "No."], ["words only", "No."]], o("Dots.", "pixels.")),
    mc("Data in a computer is stored as...", "bits", [["ink", "No."], ["pebbles", "No."]], o("0 and 1.", "bits.")),
    tf("A sound file is also stored as binary.", true, o("All data.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "data-ai-class-5-binary-counting-in-0-and-1", subject: "data-ai", cls: 5, topic: 8, title: "Binary: Counting in 0 and 1", unit: "Computing systems",
  summary: "Read and write 4-bit binary numbers and see how computers store data.",
  objectives: ["Know bits and bytes", "Use place values", "Convert to and from binary", "Explain data storage"],
  can: ["I can read 4-bit binary", "I can write numbers in binary", "I can explain a byte", "I can describe pixels"],
  real: "Every photo, message and song is stored in binary.",
  std: [CSTA("1B-DA-06", "Represent data in different formats"), CSTA("2-DA-07", "Represent data using multiple encoding schemes")],
  warm: [mc("A video is made of...", "shots", [["stones", "No."], ["leaves", "No."]], o("Last topic.", "shots.")), mc("What is 8 + 2?", "10", [["82", "Join is not adding."], ["6", "No."]], o("Add.", "10.")), tf("Doubling 4 gives 8.", true, o("Yes.", "Yes."))],
  parts: [bits, place, make, use],
  oak: { programme: "computing-primary-year-5", units: ["data-representation"], lessons: ["binary-digits", "convert-binary-to-decimal"], words: ["binary", "bit", "byte"],
    mis: [["Pupils may read binary as decimal", ["q6", "q9"]], ["Pupils may mix up place values", ["q7", "q17"]], ["Pupils may think a byte is one bit", ["q1", "q5"]]] },
  clip: { title: "Ali's light code", caption: "Ali sends a number with torches.", backdrop: "home", scenes: [
    ["Code.", "Ali wants to send Sara a number.", [["👦", 30, 55, "Ali"], ["👧", 70, 55, "Sara"]]],
    ["Torch.", "He has four torches.", [["🔦", 30, 55], ["🔦", 45, 55], ["🔦", 60, 55], ["🔦", 75, 55]]],
    ["Values.", "They are worth 8, 4, 2 and 1.", [["🔢", 50, 40]]],
    ["On.", "He lights the four and the one.", [["💡", 45, 55], ["💡", 75, 55]]],
    ["Read.", "Sara adds four and one.", [["➕", 50, 55]]],
    ["Five.", "She shouts five.", [["5️⃣", 50, 55]]],
    ["Win.", "They have their own binary code.", [["🎉", 50, 40]]],
  ] },
  quiz: [
    Q("bits", "recall", "b.fact", mc("A number system with 0 and 1 is...", "binary", [["decimal", "Ten digits."], ["Roman", "Letters."]], o("Two.", "binary.")), mc("Eight bits make a...", "byte", [["bit", "One."], ["pixel", "Dot."]], o("Eight.", "byte."))),
    Q("place", "recall", "p.fact", mc("The value from a digit's position is its...", "place value", [["colour", "No."], ["speed", "No."]], o("Position.", "place value.")), mc("Our usual base ten system is...", "decimal", [["binary", "Base two."], ["Roman", "No."]], o("Ten.", "decimal."))),
    Q("make", "recall", "m.fact", mc("Changing from one form to another is to...", "convert", [["delete", "No."], ["charge", "No."]], o("Change.", "convert.")), mc("The biggest possible is the...", "maximum", [["minimum", "Smallest."], ["middle", "No."]], o("Most.", "maximum."))),
    Q("use", "recall", "u.fact", mc("A tiny dot in a picture is a...", "pixel", [["byte", "Eight bits."], ["pencil", "No."]], o("Dot.", "pixel.")), mc("Information stored by a computer is...", "data", [["dust", "No."], ["dates", "No."]], o("Info.", "data."))),
    Q("bits", "recall", "b.fact2", mc("How many bits are in a byte?", "8", [["2", "Digits in binary."], ["4", "Half a byte."]], o("Eight.", "8.")), mc("In binary 0 usually means...", "off", [["on", "That is 1."], ["ten", "No."]], o("Off.", "off."))),
    Q("place", "reason", "r.val", mc("Why is the next place left of 8 worth 16?", "each place doubles", [["add 1 each time", "No."], ["it is random", "No."]], o("Double.", "x2.")), mc("Why is 0010 equal to 2?", "only the twos place is on", [["two digits are zero", "No."], ["the ones place is on", "That would be 1."]], o("Twos.", "Twos."))),
    Q("place", "reason", "r.read", mc("Why is 1001 not one thousand and one?", "binary places are 8, 4, 2, 1", [["computers cannot count", "No."], ["zeros disappear", "No."]], o("Places.", "Binary.")), mc("Which is bigger, 1000 or 0111?", "1000", [["0111", "7 < 8."], ["equal", "No."]], o("8 vs 7.", "8."))),
    Q("make", "reason", "r.conv", mc("To make 13, which cards are on?", "8, 4 and 1", [["8, 4 and 2", "That is 14."], ["4, 2 and 1", "That is 7."]], o("8+4+1.", "13.")), mc("To make 11, which cards are on?", "8, 2 and 1", [["8 and 4", "12."], ["4, 2 and 1", "7."]], o("8+2+1.", "11."))),
    Q("make", "reason", "r.max", mc("Why can't 16 fit in 4 bits?", "four bits reach only 15", [["16 is odd", "No."], ["bits hold letters only", "No."]], o("Max 15.", "15.")), mc("How many different numbers can 4 bits show?", "16", [["4", "That is bit count."], ["15", "Plus zero."]], o("0 to 15.", "16."))),
    Q("use", "reason", "r.pix", mc("Why can a black and white pixel be one bit?", "there are only two choices", [["pixels are big", "No."], ["bits are colours", "No."]], o("Two.", "Two choices.")), mc("A colour picture needs more bits because...", "there are many colours to store", [["it is louder", "No."], ["bits fall off", "No."]], o("Choices.", "More."))),
    Q("bits", "reason", "r.why", mc("Why do computers use two states?", "switches are easy to make on or off", [["ten is too big for us", "No."], ["two is lucky", "No."]], o("Switch.", "On/off.")), mc("A light is on, off, on. What bits?", "101", [["010", "Opposite."], ["111", "All on."]], o("1 is on.", "101."))),
    Q("bits", "reason", "b.pick", ms("Which are true about binary? Pick two.", ["uses 0 and 1", "used by computers"], ["uses ten digits", "has no zero"], o("Binary.", "Two.")), ms("Which are stored as bits? Pick two.", ["photos", "text"], ["real trees", "clouds"], o("Data.", "Two."))),
    Q("place", "reason", "p.pick", ms("Which equal 5 in binary place values? Pick two.", ["4 and 1 on", "0101"], ["2 and 1 on", "0110"], o("5.", "Two.")), ms("Which equal 12? Pick two.", ["8 and 4 on", "1100"], ["1010", "8 and 2 on"], o("12.", "Two."))),
    Q("make", "reason", "m.pick", ms("Which are odd numbers? Pick two.", ["0111", "1011"], ["1000", "0110"], o("Ones place on.", "Two.")), ms("Which are even? Pick two.", ["0100", "1010"], ["0001", "0011"], o("Ones off.", "Two."))),
    Q("bits", "apply", "a.tf", tf("Binary has two digits.", true, o("Yes.", "Yes.")), tf("A byte is 10 bits.", false, o("8.", "No."))),
    Q("place", "apply", "c.tf", tf("Binary 0100 is 4.", true, o("Yes.", "Yes.")), tf("Binary 0001 is 8.", false, o("1.", "No."))),
    Q("make", "apply", "d.tf", tf("Binary 1010 is 10.", true, o("8+2.", "Yes.")), tf("Binary 0111 is 8.", false, o("7.", "No."))),
    Q("make", "apply", "e.st", st("Type 3 in 4-bit binary.", ["0011"], o("2+1.", "0011.")), st("Type 12 in 4-bit binary.", ["1100"], o("8+4.", "1100."))),
    Q("place", "apply", "f.st", st("Type the decimal value of 0110.", ["6"], o("4+2.", "6.")), st("Type the decimal value of 1110.", ["14"], o("8+4+2.", "14."))),
    Q("use", "apply", "g.st", st("Type the word for a tiny picture dot.", ["pixel"], o("p...", "pixel.")), st("Type the word for one binary digit.", ["bit"], o("b...", "bit."))),
    Q("place", "apply", "h.fill", fill("Finish the place values.", "8, {b1}, 2, {b2}.", [["4", "6", "3"], ["1", "0", "10"]], o("Halves.", "4, 1.")), fill("Finish the sum.", "1011 is {b1} + {b2} + 1.", [["8", "4", "6"], ["2", "3", "4"]], o("Cards.", "8, 2."))),
    Q("make", "apply", "i.match", mat("Match binary to decimal.", [["0001", "1"], ["0010", "2"], ["0100", "4"]], o("Cards.", "Right pairs.")), mat("Match more.", [["0101", "5"], ["1001", "9"], ["1111", "15"]], o("Add.", "Right pairs."))),
    Q("use", "apply", "j.match", mat("Match the word.", [["bit", "one digit"], ["byte", "eight bits"], ["pixel", "picture dot"]], o("Words.", "Right pairs.")), mat("Match the data.", [["letter", "code number"], ["picture", "pixels"], ["sound", "samples"]], o("Data.", "Right pairs."))),
    Q("place", "apply", "k.order", ord("Order from smallest.", ["0010", "0101", "1000"], o("2, 5, 8.", "Right order.")), ord("Order from biggest.", ["1111", "1001", "0110"], o("15, 9, 6.", "Right order."))),
    Q("make", "apply", "l.order", ord("Order converting 7.", ["choose 4", "add 2", "add 1"], o("Big first.", "Right order.")), ord("Order places left to right.", ["8", "4", "2"], o("Big left.", "Right order."))),
    Q("bits", "apply", "m.hot", hot("Tap the bit that is on.", [["⚫", "0", 30, 50], ["💡", "1", 70, 50]], ["1"], { ...o("On.", "1."), labels: true }), hot("Tap the bit that is off.", [["⚫", "0", 30, 50], ["💡", "1", 70, 50]], ["0"], { ...o("Off.", "0."), labels: true })),
    Q("make", "apply", "n.hot", hot("Tap the binary for 10.", [["🔢", "1010", 30, 50], ["🔢", "1100", 70, 50]], ["1010"], { ...o("8+2.", "1010."), labels: true }), hot("Tap the binary for 7.", [["🔢", "1000", 30, 50], ["🔢", "0111", 70, 50]], ["0111"], { ...o("4+2+1.", "0111."), labels: true })),
    Q("place", "apply", "o.slider", sld("Slide to the value of 1101.", { min: 0, max: 16, step: 1 }, 13, 0, o("8+4+1.", "13.")), sld("Slide to the value of 0111.", { min: 0, max: 16, step: 1 }, 7, 0, o("4+2+1.", "7."))),
    Q("use", "apply", "p.slider", sld("Black and white 4 by 2 picture. Slide to bits needed.", { min: 0, max: 12, step: 1 }, 8, 0, o("8 pixels.", "8.")), sld("2 bytes is how many bits?", { min: 0, max: 24, step: 1 }, 16, 0, o("2×8.", "16."))),
    Q("bits", "apply", "r.fill", fill("Finish the bit facts.", "A bit is {b1} or {b2}.", [["0", "5", "9"], ["1", "7", "8"]], o("Two.", "0 or 1.")), fill("Finish the byte fact.", "A {b1} is {b2} bits.", [["byte", "pixel", "bit"], ["8", "2", "10"]], o("Group.", "byte, 8."))),
  ],
})];
