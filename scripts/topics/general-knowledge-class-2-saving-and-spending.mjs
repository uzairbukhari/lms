// Class 2 GK topic 11: saving and spending (money sense).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const money = {
  id: "money", kind: "learn", title: "What is money for?",
  words: { money: "Coins and notes used to buy things.", earn: "Get money by doing work." },
  stops: [
    ["Buying", "We use **money** to buy things.", "Shops give goods for money.",
      [X("Shop", "town", ["Pay", "You pay at the till.", [["💵", 30, 55]]], ["Get", "You get the bread.", [["🍞", 70, 55]]])],
      mc("Why do we use money?", "to buy things", [["to make rain", "No."], ["to grow taller", "No."]], o("Buy.", "Buy."))],
    ["Earning", "Grown-ups **earn** money by working.", "Doctors, drivers and farmers work.",
      [E("A farmer.", "🧑‍🌾", "Work.")],
      tf("Money is often earned by working.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Money buys things", "Work earns money", "Shops sell goods"],
  mini: [
    mc("Coins and notes are...", "money", [["marbles", "No."], ["mittens", "No."]], o("Pay.", "Money.")),
    mc("Getting money for work is to...", "earn", [["eat", "No."], ["erase", "No."]], o("Work.", "Earn.")),
    tf("Money grows on trees.", false, o("Work earns it.", "No.")),
  ],
};

const needs = {
  id: "needs", kind: "try", title: "Needs and wants",
  words: { need: "Something we must have to live well.", want: "Something nice but not essential." },
  stops: [
    ["Must have", "Food and water are **need**s.", "So are a home and clothes.",
      [P(1, "Fresh food is something we need.", "Bread and fruit on a board."), E("A house.", "🏠", "Shelter.")],
      mc("Which is a need?", "water", [["a toy car", "A want."], ["a sticker", "A want."]], o("Live.", "Water."))],
    ["Nice to have", "A new toy is a **want**.", "Needs come first.",
      [X("Choose", "home", ["Need", "Lunch comes first.", [["🍛", 30, 55]]], ["Want", "The toy can wait.", [["🧸", 70, 55]]]),
       HANDS("Sort with a grown-up.", "Need or want", ["Paper", "Pictures"], ["Make two boxes.", "Cut out pictures.", "Sort need or want.", "Say why."])],
      tf("A toy is usually a want.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Needs first", "Wants can wait", "Think before buying"],
  mini: [
    mc("Something we must have is a...", "need", [["nest", "No."], ["note", "No."]], o("Must.", "Need.")),
    mc("Something nice but not essential is a...", "want", [["wall", "No."], ["wind", "No."]], o("Nice.", "Want.")),
    tf("We need a place to live.", true, o("Yes.", "Yes.")),
  ],
};

const save = {
  id: "save", kind: "play", title: "Saving up",
  words: { save: "Keep money for later.", goal: "Something you are working towards." },
  stops: [
    ["Keep some", "**Save** some money for later.", "A jar or bank keeps it safe.",
      [X("Jar", "home", ["One", "Put a coin in.", [["🪙", 30, 45], ["🫙", 55, 60]]], ["Many", "Soon the jar fills.", [["🫙", 70, 60]]]),
       GAME("Match money pictures.", "memory_match", "Money pairs", "Find the matching pairs.", ["🪙", "💵", "🫙", "🏦", "🧸", "🍞"])],
      mc("What does it mean to save?", "keep money for later", [["spend it all now", "No."], ["throw it away", "No."]], o("Later.", "Keep."))],
    ["A goal", "A **goal** helps you save.", "'I want a book.'",
      [E("A flag.", "🚩", "Goal.")],
      tf("Having a goal can help us save.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Save for later", "Set a goal", "Watch it grow"],
  mini: [
    mc("Keeping money for later is to...", "save", [["spend", "Use it."], ["sing", "No."]], o("Keep.", "Save.")),
    mc("A thing you work towards is a...", "goal", [["goat", "Animal."], ["gate", "No."]], o("Aim.", "Goal.")),
    tf("Saving means spending everything.", false, o("Keeping.", "No.")),
  ],
};

const spend = {
  id: "spend", kind: "use", title: "Spend and share",
  words: { spend: "Use money to buy.", charity: "Giving to help others." },
  stops: [
    ["Compare first", "Before you **spend**, compare prices.", "Is it worth it?",
      [X("Compare", "town", ["Shop A", "A pencil costs ten rupees.", [["✏️", 30, 55, "Rs 10"]]], ["Shop B", "Same pencil, eight rupees.", [["✏️", 70, 55, "Rs 8"]]])],
      mc("Pencil costs Rs 10 or Rs 8. Which saves money?", "Rs 8", [["Rs 10", "Costs more."], ["both the same", "No."]], o("Less.", "8."))],
    ["Share", "Some money helps others.", "**Charity** is kind giving.",
      [P(2, "A jar can hold coins we save.", "Coins in a jar."), P(3, "Helping others is a kind choice.", "A person holding a gift."), E("A heart.", "❤️", "Give.")],
      tf("Giving to help others is kind.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Compare prices", "Spend wisely", "Share with others"],
  mini: [
    mc("To use money to buy is to...", "spend", [["sleep", "No."], ["spin", "No."]], o("Buy.", "Spend.")),
    mc("Giving to help people is...", "charity", [["chess", "Game."], ["chalk", "No."]], o("Help.", "Charity.")),
    tf("Comparing prices can save money.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "general-knowledge-class-2-saving-and-spending", subject: "general-knowledge", cls: 2, topic: 11, title: "Saving and Spending", unit: "Money and choices",
  summary: "Understand money, needs and wants, saving for goals, spending wisely and sharing.",
  objectives: ["Know why we use money", "Sort needs and wants", "Save for a goal", "Spend and share wisely"],
  can: ["I can explain money", "I can sort needs and wants", "I can save for a goal", "I can compare prices"],
  real: "Every family makes choices about money.",
  std: [NC("3P1", "Understand that money can be earned, saved and spent"), NC("3P2", "Make choices between needs and wants")],
  warm: [mc("5 rupees + 5 rupees = ?", "10 rupees", [["5 rupees", "Add both."], ["55 rupees", "No."]], o("5+5.", "10.")), mc("Where do we buy bread?", "a shop", [["a river", "No."], ["a cloud", "No."]], o("Buy.", "Shop.")), tf("We pay for things in shops.", true, o("Yes.", "Yes."))],
  parts: [money, needs, save, spend],
  oak: { programme: "citizenship-primary-year-3", units: ["money-choices"], lessons: ["needs-and-wants"], words: ["save", "spend", "need"],
    mis: [["Children may think wants are needs", ["q7", "q12"]], ["Children may think money is free", ["q1", "q6"]], ["Children may think saving is never spending", ["q9", "q18"]]] },
  clip: { title: "Ali saves for a kite", caption: "Ali saves a little each week.", backdrop: "home", scenes: [
    ["Wish.", "Ali wants a red kite.", [["👦", 30, 55, "Ali"], ["🪁", 70, 35]]],
    ["Jar.", "He gets a jar.", [["🫙", 55, 60]]],
    ["Coin.", "Each week he adds coins.", [["🪙", 55, 40]]],
    ["Treat.", "He skips the sweets.", [["🍬", 55, 55], ["🙅", 75, 55]]],
    ["Grow.", "The jar gets full.", [["🫙", 55, 55]]],
    ["Buy.", "He buys the kite.", [["🏬", 40, 55], ["🪁", 70, 40]]],
    ["Fly.", "It flies high!", [["🪁", 60, 20], ["😄", 35, 60]]],
  ] },
  quiz: [
    Q("money", "recall", "m.fact", mc("Coins and paper notes are both...", "money", [["paint", "No."], ["plants", "No."]], o("Pay.", "Money.")), mc("To get money by working is to...", "earn it", [["find it in rain", "No."], ["draw it", "No."]], o("Work.", "Earn."))),
    Q("needs", "recall", "n.fact", mc("Food is a...", "need", [["game", "No."], ["joke", "No."]], o("Must.", "Need.")), mc("A new doll is usually a...", "want", [["need", "No."], ["job", "No."]], o("Nice.", "Want."))),
    Q("save", "recall", "s.fact", mc("To keep money for later is to...", "save it", [["spend it", "Use."], ["lose it", "No."]], o("Keep.", "Save.")), mc("Something you save up for is your...", "goal", [["game show", "No."], ["glove", "No."]], o("Aim.", "Goal."))),
    Q("spend", "recall", "p.fact", mc("Using money to buy is to...", "spend", [["sow", "Seeds."], ["sail", "Boat."]], o("Buy.", "Spend.")), mc("Giving money or things to help others is...", "charity", [["cheating", "No."], ["chasing", "No."]], o("Help.", "Charity."))),
    Q("money", "recall", "m.fact2", mc("Where is money kept safely?", "a bank", [["a puddle", "No."], ["a cloud", "No."]], o("Safe.", "Bank.")), mc("Which job earns money?", "a baker", [["sleeping", "No."], ["daydreaming", "No."]], o("Work.", "Baker."))),
    Q("money", "reason", "r.work", mc("Why do parents go to work?", "to earn money for the family", [["to hide money", "No."], ["to make coins sleep", "No."]], o("Earn.", "Family.")), mc("Why can't we buy everything we see?", "money is limited", [["shops are too small", "No."], ["coins are heavy", "No."]], o("Limit.", "Limited."))),
    Q("needs", "reason", "r.first", mc("Why do needs come first?", "we cannot live well without them", [["they are more colourful", "No."], ["they cost nothing", "No."]], o("Life.", "Need.")), mc("You have Rs 50. Food or a new sticker?", "food", [["sticker", "Food first."], ["neither is ever needed", "No."]], o("Need.", "Food."))),
    Q("needs", "reason", "r.sort", mc("Which is a want?", "a video game", [["clean water", "Need."], ["a warm coat in winter", "Need."]], o("Fun.", "Game.")), mc("Which is a need in winter?", "a warm coat", [["a balloon", "Want."], ["a toy drum", "Want."]], o("Warm.", "Coat."))),
    Q("save", "reason", "r.why", mc("Why save some money?", "for something later or a surprise cost", [["to make it vanish", "No."], ["so shops close", "No."]], o("Later.", "Later.")), mc("Why set a goal?", "it helps you keep saving", [["it spends money", "No."], ["it breaks the jar", "No."]], o("Aim.", "Keep."))),
    Q("save", "reason", "r.jar", mc("Ali saves Rs 10 a week. After 4 weeks?", "Rs 40", [["Rs 14", "Times 4."], ["Rs 10", "Just one week."]], o("4×10.", "40.")), mc("A book costs Rs 30. You save Rs 10 weekly. How many weeks?", "3", [["1", "That is 10."], ["30", "No."]], o("30÷10.", "3."))),
    Q("spend", "reason", "r.comp", mc("Why compare prices?", "to pay less for the same thing", [["to make it heavier", "No."], ["to change the colour", "No."]], o("Less.", "Save.")), mc("A cheap toy breaks in a day. What next time?", "check quality too", [["buy ten of them", "No."], ["buy the dearest always", "Not needed."]], o("Think.", "Quality."))),
    Q("needs", "reason", "n.pick", ms("Which are needs? Pick two.", ["water", "food"], ["a toy robot", "a balloon"], o("Life.", "Two.")), ms("Which are wants? Pick two.", ["a new game", "a football poster"], ["drinking water", "a home"], o("Nice.", "Two."))),
    Q("save", "reason", "s.pick", ms("Where can you keep savings? Pick two.", ["a jar", "a bank"], ["a gutter", "a fire"], o("Safe.", "Two.")), ms("Which help you save? Pick two.", ["set a goal", "skip some sweets"], ["buy everything", "lose the coins"], o("Plan.", "Two."))),
    Q("spend", "reason", "p.pick", ms("Which are wise before spending? Pick two.", ["compare prices", "ask if you need it"], ["grab the first thing", "buy with eyes shut"], o("Think.", "Two.")), ms("Which are kind uses of money? Pick two.", ["helping a neighbour", "giving to a food bank"], ["wasting it", "tearing notes"], o("Help.", "Two."))),
    Q("money", "apply", "a.tf", tf("We can pay with coins or notes.", true, o("Yes.", "Yes.")), tf("Shops give things away without money always.", false, o("We pay.", "No."))),
    Q("needs", "apply", "b.tf", tf("A home is a need.", true, o("Yes.", "Yes.")), tf("Every want is also a need.", false, o("Different.", "No."))),
    Q("save", "apply", "c.tf", tf("Small savings can add up.", true, o("Yes.", "Yes.")), tf("Saving means losing money.", false, o("Keeping.", "No."))),
    Q("money", "apply", "d.st", st("Type the word for coins and notes.", ["money"], o("m...", "money.")), st("Type the word for getting money by work.", ["earn"], o("e...", "earn."))),
    Q("save", "apply", "e.st", st("Type the word for keeping money for later.", ["save", "saving"], o("s...", "save.")), st("Type the word for something you aim for.", ["goal"], o("g...", "goal."))),
    Q("spend", "apply", "f.st", st("Type the word for using money to buy.", ["spend", "spending"], o("sp...", "spend.")), st("Type the word for giving to help others.", ["charity"], o("cha...", "charity."))),
    Q("needs", "apply", "g.fill", fill("Finish the fact.", "A {b1} is a must; a {b2} is nice.", [["need", "net", "nap"], ["want", "wall", "wing"]], o("Sort.", "need want.")), fill("Finish the advice.", "Buy {b1} first, then {b2}.", [["needs", "nets", "nuts"], ["wants", "walls", "waves"]], o("Order.", "needs wants."))),
    Q("save", "apply", "h.fill", fill("Finish the plan.", "{b1} money each week to reach your {b2}.", [["Save", "Spill", "Sink"], ["goal", "gate", "goat"]], o("Aim.", "Save goal.")), fill("Finish the sum.", "Rs 5 for 4 weeks makes Rs {b1}, then spend {b2}.", [["20", "9", "54"], ["wisely", "sadly", "never"]], o("5×4.", "20 wisely."))),
    Q("needs", "apply", "i.match", mat("Match to need or want.", [["water", "need"], ["drum", "want"], ["school", "important"]], o("Sort.", "Right pairs.")), mat("Match word to meaning.", [["save", "keep"], ["spend", "use"], ["earn", "work for"]], o("Words.", "Right pairs."))),
    Q("spend", "apply", "j.match", mat("Match item to price.", [["pencil", "Rs 10"], ["bicycle", "Rs 15000"], ["banana", "Rs 20"]], o("Size.", "Right pairs.")), mat("Match action to type.", [["buy milk", "spending"], ["put in jar", "saving"], ["give clothes", "sharing"]], o("Types.", "Right pairs."))),
    Q("save", "apply", "k.order", ord("Order saving for a book.", ["set a goal", "save coins", "buy the book"], o("Goal first.", "Right order.")), ord("Order by amount saved, least first.", ["Rs 10", "Rs 20", "Rs 30"], o("Small first.", "Right order."))),
    Q("money", "apply", "l.order", ord("Order what happens.", ["work", "earn money", "buy food"], o("Work first.", "Right order.")), ord("Order buying at a shop.", ["choose item", "pay money", "take it home"], o("Choose first.", "Right order."))),
    Q("money", "apply", "m.hot", hot("Tap money.", [["💵", "note", 25, 50], ["🍃", "leaf", 75, 50]], ["note"], { ...o("Pay.", "note."), labels: true }), hot("Tap where money is kept safe.", [["🏦", "bank", 25, 50], ["🌊", "sea", 75, 50]], ["bank"], { ...o("Safe.", "bank."), labels: true })),
    Q("needs", "apply", "n.hot", hot("Tap the need.", [["🥛", "milk", 25, 50], ["🎮", "game", 75, 50]], ["milk"], { ...o("Food.", "milk."), labels: true }), hot("Tap the want.", [["🧸", "teddy", 25, 50], ["🏠", "house", 75, 50]], ["teddy"], { ...o("Toy.", "teddy."), labels: true })),
    Q("save", "apply", "o.slider", sld("You save Rs 5 for 3 weeks. Slide rupees.", { min: 0, max: 30, step: 5 }, 15, 0, o("5×3.", "15.")), sld("Goal Rs 50, saved Rs 30. Slide what is left.", { min: 0, max: 50, step: 10 }, 20, 0, o("50−30.", "20."))),
    Q("spend", "apply", "p.slider", sld("Rs 20, spend Rs 12. Slide what is left.", { min: 0, max: 20, step: 1 }, 8, 0, o("20−12.", "8.")), sld("Two pens at Rs 6 each. Slide cost.", { min: 0, max: 20, step: 1 }, 12, 0, o("6+6.", "12."))),
  ],
})];
