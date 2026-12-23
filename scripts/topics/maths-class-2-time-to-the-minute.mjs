// Class 2 Maths topic 10: telling time to the minute (England Year 3).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const hands = {
  id: "hands", kind: "learn", title: "Hour and minute hands",
  words: { hour: "Sixty minutes.", minute: "A small part of an hour." },
  stops: [
    ["Two hands", "The short hand shows the **hour**.", "The long hand shows the **minute**.",
      [X("Clock parts", "classroom", ["Short", "The short hand points at the hour.", [["🕒", 50, 55]]], ["Long", "The long hand moves round for minutes.", [["🕞", 50, 55]]])],
      mc("Which hand shows the hour?", "the short hand", [["the long hand", "That shows minutes."], ["no hand", "No."]], o("Short.", "Short."))],
    ["Sixty minutes", "One **hour** has 60 **minute**s.", "Each number on the face is five minutes.",
      [E("Count in fives.", "🖐️", "Five, ten, fifteen.")],
      tf("There are 60 minutes in one hour.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Short is hour", "Long is minute", "60 minutes an hour"],
  mini: [
    mc("The long hand at 3 means...", "15 minutes past", [["3 minutes past", "Count in fives."], ["30 minutes past", "That is 6."]], o("3×5.", "15.")),
    mc("How many minutes does each clock number show?", "5", [["1", "Each tick is 1."], ["10", "No."]], o("Fives.", "5.")),
    tf("The minute hand is the long one.", true, o("Yes.", "Yes.")),
  ],
};

const past = {
  id: "past", kind: "try", title: "Past and to",
  words: { past: "Minutes after the hour.", to: "Minutes before the next hour.", quarter: "Fifteen minutes." },
  stops: [
    ["Minutes past", "Up to half: say **past**.", "7:12 is 12 minutes past seven.",
      [X("After the hour", "home", ["Start", "Seven o'clock.", [["🕖", 50, 55]]], ["Later", "Twelve minutes later.", [["🕖", 50, 55, "7:12"]]]),
       HANDS("Make a clock with a grown-up.", "Paper plate clock", ["Paper plate", "Card hands", "Split pin"], ["Write 1 to 12.", "Fix both hands.", "Set 7:15.", "Say the time."])],
      mc("7:15 is...", "quarter past seven", [["quarter to seven", "That is 6:45."], ["half past seven", "7:30."]], o("15.", "Quarter past."))],
    ["Minutes to", "After half: say **to**.", "7:45 is a **quarter** to eight.",
      [E("Near the next hour.", "🕗", "Count what is left."), P(1, "A clock helps us plan our day.", "A wall clock.")],
      tf("7:50 is ten minutes to eight.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Past up to half", "To after half", "Quarter is 15"],
  mini: [
    mc("7:30 is...", "half past seven", [["half to eight", "Say past."], ["quarter past seven", "7:15."]], o("30.", "Half past.")),
    mc("8:40 is...", "20 minutes to nine", [["40 minutes to nine", "That is 8:20."], ["20 minutes past nine", "No."]], o("60−40.", "20 to.")),
    tf("Quarter to means 15 minutes before the hour.", true, o("Yes.", "Yes.")),
  ],
};

const digital = {
  id: "digital", kind: "play", title: "Digital and 24 hour",
  words: { digital: "A clock that shows numbers.", "a.m.": "From midnight to midday.", "p.m.": "From midday to midnight." },
  stops: [
    ["Numbers clock", "A **digital** clock shows 3:25.", "Three hours and 25 minutes.",
      [X("Match the clocks", "classroom", ["Face", "Hands show 3:25.", [["🕞", 30, 55]]], ["Digital", "The screen shows 3:25.", [["📱", 70, 55, "3:25"]]]),
       GAME("Match clocks and times.", "memory_match", "Clock pairs", "Find the matching pairs.", ["🕐", "🕒", "🕕", "🕘", "⏰", "📱"])],
      mc("3:25 is...", "25 minutes past three", [["25 minutes to three", "That is 2:35."], ["three minutes past 25", "No."]], o("Past.", "25 past."))],
    ["Morning or night", "**a.m.** is morning. **p.m.** is after midday.", "School starts at 8 a.m.",
      [E("Sun and moon.", "🌞", "Day and night.")],
      tf("8 p.m. is in the evening.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Digital shows numbers", "a.m. is morning", "p.m. is later"],
  mini: [
    mc("Which is morning time?", "7 a.m.", [["7 p.m.", "Evening."], ["9 p.m.", "Night."]], o("a.m.", "Morning.")),
    mc("Midday is...", "12 noon", [["12 at night", "Midnight."], ["6 a.m.", "Early."]], o("Noon.", "12.")),
    tf("p.m. comes after midday.", true, o("Yes.", "Yes.")),
  ],
};

const durations = {
  id: "durations", kind: "use", title: "How long?",
  words: { duration: "How long something takes.", start: "When something begins." },
  stops: [
    ["Count on", "A **duration** is the time between.", "A show from 4:10 to 4:35 lasts 25 minutes.",
      [X("Number line", "home", ["Start", "It begins at 4:10.", [["▶️", 20, 60, "4:10"]]], ["End", "It ends at 4:35.", [["⏹️", 80, 60, "4:35"]]])],
      mc("2:00 to 2:20 lasts...", "20 minutes", [["2 minutes", "No."], ["40 minutes", "No."]], o("Count.", "20."))],
    ["Seconds too", "A minute has 60 seconds.", "A sneeze takes about a second.",
      [E("A stopwatch.", "⏱️", "Seconds.")],
      tf("A minute has 60 seconds.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Count on to find how long", "60 seconds a minute", "Check start and end"],
  mini: [
    mc("How long something takes is its...", "duration", [["direction", "Where."], ["distance", "How far."]], o("Time.", "Duration.")),
    mc("A lesson from 9:00 to 9:45 lasts...", "45 minutes", [["9 minutes", "No."], ["54 minutes", "No."]], o("Count.", "45.")),
    tf("A second is shorter than a minute.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "maths-class-2-time-to-the-minute", subject: "maths", cls: 2, topic: 10, title: "Time to the Minute", unit: "Measurement",
  summary: "Read clocks to the minute, use past and to, and find how long things take.",
  objectives: ["Read the hour and minute hands", "Use past and to", "Use a.m. and p.m.", "Find durations"],
  can: ["I can read to the minute", "I can say past and to", "I can tell morning from evening", "I can find how long"],
  real: "Buses, prayer times and school all run on clocks.",
  std: [NC("3M6", "Tell and write the time from an analogue clock, including 12-hour and 24-hour clocks"), NC("3M7", "Estimate and read time with increasing accuracy to the nearest minute")],
  warm: [mc("Count in fives: 5, 10, 15, ...", "20", [["16", "Fives."], ["25", "Next one first."]], o("+5.", "20.")), mc("Which is longer, a day or an hour?", "a day", [["an hour", "Shorter."], ["the same", "No."]], o("24 hours.", "Day.")), tf("A half hour is 30 minutes.", true, o("Yes.", "Yes."))],
  parts: [hands, past, digital, durations],
  oak: { programme: "maths-primary-year-3", units: ["tell-the-time-to-the-nearest-minute-and-compare-units-of-time"], lessons: ["read-time-to-the-minute", "calculate-durations"], words: ["minute", "duration", "quarter"],
    mis: [["Children may read the hour hand as minutes", ["q1", "q6"]], ["Children may count the numbers as single minutes", ["q7", "q10"]], ["Children may think 100 minutes make an hour", ["q9", "q24"]]] },
  clip: { title: "Zainab's morning", caption: "Zainab follows the clock.", backdrop: "home", scenes: [
    ["Wake.", "Zainab wakes at seven.", [["👧", 35, 55, "Zainab"], ["🕖", 65, 40]]],
    ["Wash.", "At seven ten she washes.", [["🚰", 55, 55]]],
    ["Eat.", "Breakfast starts at quarter past.", [["🥣", 55, 55]]],
    ["Bag.", "She packs her bag.", [["🎒", 55, 55]]],
    ["Shoes.", "Shoes go on at quarter to eight.", [["👟", 55, 55]]],
    ["Bus.", "The bus comes at eight.", [["🚌", 55, 60]]],
    ["Done.", "She is on time!", [["✅", 50, 45], ["😊", 70, 55]]],
  ] },
  quiz: [
    Q("hands", "recall", "h.fact", mc("The minute hand is...", "longer", [["shorter", "Hour hand."], ["missing", "No."]], o("Long.", "Longer.")), mc("One full turn of the minute hand takes...", "60 minutes", [["12 minutes", "No."], ["24 hours", "No."]], o("Hour.", "60."))),
    Q("hands", "recall", "h.fact2", mc("The long hand at 12 means...", "o'clock", [["half past", "At 6."], ["quarter past", "At 3."]], o("Top.", "o'clock.")), mc("The long hand at 6 means...", "half past", [["o'clock", "At 12."], ["quarter to", "At 9."]], o("Bottom.", "Half."))),
    Q("past", "recall", "p.fact", mc("Quarter past means...", "15 minutes after", [["45 minutes after", "No."], ["25 minutes after", "No."]], o("Quarter.", "15.")), mc("Ten past four is...", "4:10", [["3:50", "Ten to four."], ["4:50", "Ten to five."]], o("Past.", "4:10."))),
    Q("digital", "recall", "d.fact", mc("A clock showing numbers is...", "digital", [["analogue", "Hands."], ["a sundial", "Shadow."]], o("Numbers.", "Digital.")), mc("Lunch is usually in the...", "middle of the day", [["middle of the night", "No."], ["early morning", "Breakfast."]], o("Noon.", "Midday."))),
    Q("durations", "recall", "u.fact", mc("A stopwatch can time...", "seconds", [["weeks only", "No."], ["months", "No."]], o("Quick.", "Seconds.")), mc("60 seconds make one...", "minute", [["hour", "60 minutes."], ["day", "No."]], o("Sixty.", "Minute."))),
    Q("hands", "reason", "r.five", mc("Why count the clock numbers in fives?", "each gap is five minutes", [["there are five hands", "No."], ["clocks are old", "No."]], o("Gap.", "Five.")), mc("The long hand points at 8. How many minutes past?", "40", [["8", "Count in fives."], ["20", "That is 4."]], o("8×5.", "40."))),
    Q("past", "reason", "r.to", mc("Why is 7:55 called five to eight?", "eight is only five minutes away", [["it is after eight", "No."], ["7 is bigger", "No."]], o("Next hour.", "Close.")), mc("Which time is closest to nine?", "8:58", [["8:30", "Far."], ["9:30", "Past."]], o("2 away.", "8:58."))),
    Q("past", "reason", "r.half", mc("Why do we switch from past to to?", "after half past, the next hour is nearer", [["the clock breaks", "No."], ["the hour hand stops", "No."]], o("Nearer.", "Next hour.")), mc("Which is 'to' time?", "3:40", [["3:05", "Past."], ["3:20", "Past."]], o("After half.", "3:40."))),
    Q("digital", "reason", "r.ampm", mc("Why say a.m. or p.m.?", "the same number comes twice a day", [["to add minutes", "No."], ["to hide the hour", "No."]], o("Twice.", "Two 8s.")), mc("Bilal eats breakfast at 8. Which fits?", "8 a.m.", [["8 p.m.", "Evening."], ["noon", "No."]], o("Morning.", "a.m."))),
    Q("durations", "reason", "r.count", mc("How do you find a duration?", "count on from start to end", [["add the two clocks", "No."], ["ignore the start", "No."]], o("Count on.", "Start to end.")), mc("A game starts at 5:30 and lasts 30 minutes. It ends at...", "6:00", [["5:60", "Write 6:00."], ["5:00", "Earlier."]], o("30+30.", "6:00."))),
    Q("durations", "reason", "r.unit", mc("Which would you time in seconds?", "a jump", [["a school day", "Hours."], ["a holiday", "Days."]], o("Quick.", "Jump.")), mc("Which takes about an hour?", "a long lesson", [["a blink", "Seconds."], ["a week", "Days."]], o("60.", "Lesson."))),
    Q("past", "reason", "p.pick", ms("Which mean 2:30? Pick two.", ["half past two", "30 minutes past two"], ["half to two", "quarter past two"], o("30.", "Two.")), ms("Which are 'past' times? Pick two.", ["6:05", "6:25"], ["6:45", "6:55"], o("Before half.", "Two."))),
    Q("digital", "reason", "d.pick", ms("Which happen in the morning? Pick two.", ["waking up", "breakfast"], ["moonrise at night", "bedtime"], o("a.m.", "Two.")), ms("Which are p.m.? Pick two.", ["after lunch", "evening play"], ["sunrise", "early breakfast"], o("Later.", "Two."))),
    Q("hands", "reason", "h.pick", ms("Which show 15 minutes past? Pick two.", ["long hand on 3", "quarter past"], ["long hand on 9", "half past"], o("Quarter.", "Two.")), ms("Which have 45 minutes? Pick two.", ["long hand on 9", "quarter to the next"], ["long hand on 3", "long hand on 12"], o("9×5.", "Two."))),
    Q("hands", "apply", "a.tf", tf("The short hand moves slower than the long hand.", true, o("Yes.", "Yes.")), tf("There are 100 minutes in an hour.", false, o("60.", "No."))),
    Q("past", "apply", "b.tf", tf("4:45 is quarter to five.", true, o("Yes.", "Yes.")), tf("4:05 is five minutes to five.", false, o("Past four.", "No."))),
    Q("durations", "apply", "c.tf", tf("9:15 to 9:30 is 15 minutes.", true, o("Yes.", "Yes.")), tf("1:00 to 2:00 is 100 minutes.", false, o("60.", "No."))),
    Q("hands", "apply", "d.st", st("Type the minutes in half an hour.", ["30"], o("Half.", "30.")), st("Type the minutes in a quarter of an hour.", ["15", "fifteen"], o("Quarter.", "15."))),
    Q("past", "apply", "e.st", st("Type the time: quarter past three (like 3:15).", ["3:15"], o("15.", "3:15.")), st("Type the time: half past nine.", ["9:30"], o("30.", "9:30."))),
    Q("durations", "apply", "f.st", st("Type the minutes from 6:10 to 6:40.", ["30"], o("Count on.", "30.")), st("Type the minutes from 7:00 to 7:05.", ["5", "five"], o("Count.", "5."))),
    Q("hands", "apply", "g.fill", fill("Finish the clock facts.", "The {b1} hand shows hours and the {b2} shows minutes.", [["short", "long", "red"], ["long", "short", "thin"]], o("Size.", "short, long.")), fill("Finish this one.", "One hour is {b1} minutes and one minute is {b2} seconds.", [["60", "30", "100"], ["60", "12", "24"]], o("Sixty.", "60, 60."))),
    Q("past", "apply", "h.fill", fill("Finish the time.", "9:45 is a quarter {b1} {b2}.", [["to", "past", "half"], ["ten", "nine", "eight"]], o("Next.", "to ten.")), fill("Finish this time.", "5:30 is {b1} past {b2}.", [["half", "quarter", "ten"], ["five", "six", "three"]], o("30.", "half five."))),
    Q("hands", "apply", "i.match", mat("Match the hand position to minutes.", [["long on 1", "5 minutes"], ["long on 4", "20 minutes"], ["long on 11", "55 minutes"]], o("×5.", "Right pairs.")), mat("Match the words.", [["o'clock", "long on 12"], ["half past", "long on 6"], ["quarter past", "long on 3"]], o("Places.", "Right pairs."))),
    Q("digital", "apply", "j.match", mat("Match words to digital.", [["ten past two", "2:10"], ["twenty to three", "2:40"], ["half past five", "5:30"]], o("Minutes.", "Right pairs.")), mat("Match event to time.", [["wake up", "7 a.m."], ["lunch", "1 p.m."], ["bedtime", "8 p.m."]], o("Day.", "Right pairs."))),
    Q("durations", "apply", "k.order", ord("Order from shortest to longest.", ["a second", "a minute", "an hour"], o("Small first.", "Right order.")), ord("Order these durations.", ["10 minutes", "30 minutes", "2 hours"], o("Small first.", "Right order."))),
    Q("past", "apply", "l.order", ord("Order the times, earliest first.", ["7:05", "7:30", "7:50"], o("Count up.", "Right order.")), ord("Order the day.", ["breakfast", "school", "dinner"], o("Morning first.", "Right order."))),
    Q("hands", "apply", "m.hot", hot("Tap the clock showing 3 o'clock.", [["🕒", "three", 25, 50], ["🕕", "six", 75, 50]], ["three"], { ...o("Short on 3.", "three."), labels: true }), hot("Tap the clock showing 6 o'clock.", [["🕒", "three", 25, 50], ["🕕", "six", 75, 50]], ["six"], { ...o("Short on 6.", "six."), labels: true })),
    Q("digital", "apply", "n.hot", hot("Tap the morning picture.", [["🌅", "sunrise", 25, 50], ["🌙", "night", 75, 50]], ["sunrise"], { ...o("a.m.", "sunrise."), labels: true }), hot("Tap the night picture.", [["🌅", "sunrise", 25, 50], ["🌙", "night", 75, 50]], ["night"], { ...o("p.m.", "night."), labels: true })),
    Q("durations", "apply", "o.slider", sld("A walk is 20 minutes. Do it twice. Slide minutes.", { min: 0, max: 60, step: 5 }, 40, 0, o("20+20.", "40.")), sld("Play lasts 45 minutes. 15 are gone. Slide left.", { min: 0, max: 60, step: 5 }, 30, 0, o("45−15.", "30."))),
    Q("hands", "apply", "p.slider", sld("Long hand on 7. Slide the minutes past.", { min: 0, max: 60, step: 5 }, 35, 0, o("7×5.", "35.")), sld("Long hand on 2. Slide the minutes past.", { min: 0, max: 60, step: 5 }, 10, 0, o("2×5.", "10."))),
  ],
})];
