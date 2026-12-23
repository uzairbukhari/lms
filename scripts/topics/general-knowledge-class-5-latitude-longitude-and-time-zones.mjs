// Class 5 General Knowledge topic 12: latitude, longitude and time zones (England Year 5 geography).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const lat = {
  id: "lat", kind: "learn", title: "Latitude",
  words: { latitude: "How far north or south of the Equator.", equator: "The line round the middle of Earth.", tropic: "Lines near the Equator where the Sun can be overhead." },
  stops: [
    ["Across", "**Latitude** lines go around like belts.", "The **Equator** is 0 degrees.",
      [X("Globe", "space", ["Middle", "The Equator circles the middle.", [["🌍", 50, 50]]], ["North", "North Pole is ninety north.", [["⬆️", 50, 20, "90°N"]]])],
      mc("The latitude of the Equator is...", "0°", [["90°", "Poles."], ["180°", "Longitude."]], o("Middle.", "0."))],
    ["Tropics", "Two **tropic** lines sit near the middle.", "Cancer is north, Capricorn is south.",
      [E("A sun.", "☀️", "Warm belt.")],
      tf("The Tropic of Cancer is north of the Equator.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Latitude: north-south", "Equator 0°", "Poles 90°"],
  mini: [
    mc("The line around the middle of Earth is the...", "Equator", [["Prime Meridian", "Longitude."], ["Arctic Circle", "Far north."]], o("Middle.", "Equator.")),
    mc("The North Pole is at...", "90°N", [["0°", "Equator."], ["180°E", "Longitude."]], o("Top.", "90N.")),
    tf("Latitude measures how far north or south you are.", true, o("Yes.", "Yes.")),
  ],
};

const lon = {
  id: "lon", kind: "try", title: "Longitude",
  words: { longitude: "How far east or west of the Prime Meridian.", "prime meridian": "The 0° line through Greenwich." },
  stops: [
    ["Pole to pole", "**Longitude** lines run from pole to pole.", "The **Prime Meridian** is 0 degrees.",
      [X("Lines", "map", ["Zero", "Greenwich, London.", [["📍", 45, 45, "0°"]]], ["East", "East of Greenwich.", [["➡️", 75, 45]]])],
      mc("The 0° longitude line passes through...", "Greenwich", [["Karachi", "About 67°E."], ["Tokyo", "Far east."]], o("London.", "Greenwich."))],
    ["Find places", "Give latitude first, then longitude.", "Lahore is about 32°N, 74°E.",
      [HANDS("Explore with a grown-up.", "Globe hunt", ["A globe or atlas", "Paper"], ["Find the Equator.", "Find Greenwich.", "Find your city.", "Write its latitude and longitude."]), E("A compass.", "🧭", "Find.")],
      tf("A place can be given by two numbers.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Longitude: east-west", "Greenwich is 0°", "Latitude first"],
  mini: [
    mc("How far east or west is measured by...", "longitude", [["latitude", "North-south."], ["altitude", "Height."]], o("East-west.", "Longitude.")),
    mc("Lahore is in which hemisphere?", "northern", [["southern", "No."], ["neither", "No."]], o("N.", "North.")),
    tf("Greenwich is at 0° longitude.", true, o("Yes.", "Yes.")),
  ],
};

const spin = {
  id: "spin", kind: "play", title: "Why times differ",
  words: { rotation: "Earth spinning on its axis.", "time zone": "A region that shares the same clock time." },
  stops: [
    ["Spinning", "Earth's **rotation** takes 24 hours.", "That is 15 degrees each hour.",
      [X("Spin", "space", ["Day", "One side faces the Sun.", [["☀️", 15, 45], ["🌍", 55, 50]]], ["Night", "The other side is dark.", [["🌙", 85, 45]]]),
       GAME("Match world ideas.", "memory_match", "World pairs", "Find the matching pairs.", ["🌍", "🧭", "🕒", "☀️", "🌙", "📍"])],
      mc("Earth turns how many degrees in one hour?", "15", [["24", "Hours."], ["90", "Six hours."]], o("360÷24.", "15."))],
    ["Zones", "A **time zone** shares one clock.", "East is ahead of west.",
      [E("Clocks.", "🕒", "Different times.")],
      tf("Places to the east are usually ahead in time.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Spin causes day and night", "15° each hour", "East is ahead"],
  mini: [
    mc("The spinning of Earth is...", "rotation", [["revolution round the Sun", "A year."], ["reflection", "Light."]], o("Spin.", "Rotation.")),
    mc("A region with the same clock time is a...", "time zone", [["climate zone", "Weather."], ["mountain range", "No."]], o("Clock.", "Time zone.")),
    tf("It can be day in one country and night in another.", true, o("Yes.", "Yes.")),
  ],
};

const calc = {
  id: "calc", kind: "use", title: "Work out the time",
  words: { gmt: "Greenwich Mean Time, the time at 0°.", ahead: "Later on the clock." },
  stops: [
    ["Add hours", "Pakistan is 5 hours **ahead** of **GMT**.", "Noon GMT is 5 p.m. in Lahore.",
      [X("Clocks", "map", ["London", "Noon in London.", [["🕛", 30, 50]]], ["Lahore", "Five in Lahore.", [["🕔", 70, 50]]])],
      mc("It is 8 a.m. GMT. Time in Pakistan?", "1 p.m.", [["3 a.m.", "Wrong way."], ["8 a.m.", "Ahead."]], o("+5.", "1 p.m."))],
    ["Think east", "Add hours going east, subtract going west.", "Summer time can change UK clocks by one hour.",
      [P(1, "A globe shows lines of latitude and longitude.", "A globe."), P(2, "The Royal Observatory at Greenwich marks 0°.", "An observatory."), P(3, "Clocks around the world show different times.", "Wall clocks."), E("Arrows.", "↔️", "East and west.")],
      tf("Going east, you usually add hours.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Add going east", "Subtract going west", "Watch summer time"],
  mini: [
    mc("The time at 0° longitude is called...", "GMT", [["AM", "Morning."], ["CM", "Centimetre."]], o("Greenwich.", "GMT.")),
    mc("Noon GMT in Pakistan (GMT+5) is...", "5 p.m.", [["7 a.m.", "Wrong way."], ["noon", "Differs."]], o("+5.", "5 p.m.")),
    tf("All countries share one clock time.", false, o("Time zones.", "No.")),
  ],
};

export const topics = [topic({
  slug: "general-knowledge-class-5-latitude-longitude-and-time-zones", subject: "general-knowledge", cls: 5, topic: 12, title: "Latitude, Longitude and Time Zones", unit: "Geography",
  summary: "Read latitude and longitude, see why times differ and work out time in other places.",
  objectives: ["Read latitude", "Read longitude", "Explain time zones", "Calculate times"],
  can: ["I can find the Equator", "I can use coordinates", "I can explain day and night", "I can work out other times"],
  real: "Pilots, sailors and families abroad use these.",
  std: [NC("Ge2/1.1", "Identify the position and significance of latitude, longitude, Equator, hemispheres, tropics and time zones"), NC("Ge2/3", "Use maps, atlases and globes to locate countries")],
  warm: [mc("The Sun rises in the...", "east", [["west", "Sets."], ["north", "No."]], o("Rise.", "East.")), mc("A full turn is how many degrees?", "360", [["180", "Half."], ["90", "Quarter."]], o("Full.", "360.")), tf("Earth is shaped like a ball, roughly.", true, o("Yes.", "Yes."))],
  parts: [lat, lon, spin, calc],
  oak: { programme: "geography-primary-year-5", units: ["latitude-longitude-and-time-zones"], lessons: ["understanding-time-zones"], words: ["latitude", "longitude", "time zone"],
    mis: [["Children may swap latitude and longitude", ["q6", "q12"]], ["Children may subtract hours going east", ["q11", "q22"]], ["Children may think the Sun moves round Earth daily", ["q8", "q15"]]] },
  clip: { title: "Zoya calls Dada", caption: "Zoya works out the time for a video call.", backdrop: "home", scenes: [
    ["Call.", "Zoya wants to call Dada.", [["👧", 30, 55, "Zoya"], ["📱", 65, 55]]],
    ["Far.", "Dada lives in Lahore.", [["👴", 55, 55]]],
    ["London.", "Zoya is in London.", [["🏙️", 55, 45]]],
    ["Ahead.", "Lahore is five hours ahead.", [["🕔", 55, 45]]],
    ["Add.", "Noon here means five there.", [["➕", 55, 45]]],
    ["Ring.", "Perfect time to ring.", [["📞", 55, 55]]],
    ["Smile.", "Dada picks up!", [["😄", 45, 45], ["👴", 70, 55]]],
  ] },
  quiz: [
    Q("lat", "recall", "l.fact", mc("Latitude tells how far a place is...", "north or south", [["east or west", "Longitude."], ["up or down", "Altitude."]], o("N-S.", "North-south.")), mc("The 0° latitude line is the...", "Equator", [["Meridian", "Longitude."], ["tropic", "23°."]], o("Middle.", "Equator."))),
    Q("lon", "recall", "o.fact", mc("Longitude lines meet at the...", "poles", [["Equator", "No."], ["tropics", "No."]], o("Top, bottom.", "Poles.")), mc("The Prime Meridian passes through...", "Greenwich", [["Cairo", "About 31°E."], ["Delhi", "About 77°E."]], o("London.", "Greenwich."))),
    Q("spin", "recall", "s.fact", mc("One full rotation of Earth takes about...", "24 hours", [["1 hour", "No."], ["365 days", "Orbit."]], o("Day.", "24 h.")), mc("Countries in one region share a...", "time zone", [["time machine", "No."], ["tide table", "No."]], o("Clock.", "Zone."))),
    Q("calc", "recall", "c.fact", mc("GMT stands for Greenwich Mean...", "Time", [["Turn", "No."], ["Tide", "No."]], o("Time.", "Time.")), mc("Pakistan's clocks are GMT plus...", "5 hours", [["12 hours", "No."], ["1 hour", "No."]], o("Five.", "5."))),
    Q("lat", "recall", "l.fact2", mc("The South Pole is at...", "90°S", [["90°N", "North."], ["0°", "Equator."]], o("Bottom.", "90S.")), mc("The Tropic of Capricorn is...", "south of the Equator", [["north of the Equator", "Cancer."], ["at the North Pole", "No."]], o("South.", "South."))),
    Q("lat", "reason", "r.lat", mc("Why is it usually warmer near the Equator?", "sunlight hits more directly", [["it is nearer the Sun by miles", "Not the reason."], ["there is no night", "No."]], o("Direct.", "Direct.")), mc("Which place is likely colder?", "70°N", [["10°N", "Warm."], ["the Equator", "Hot."]], o("High latitude.", "70N."))),
    Q("lon", "reason", "r.order", mc("How do you write a place's position?", "latitude then longitude", [["only longitude", "Incomplete."], ["height then weight", "No."]], o("Lat first.", "Lat, lon.")), mc("31°N, 74°E: which number is north-south?", "31°N", [["74°E", "East."], ["both", "No."]], o("N.", "31."))),
    Q("spin", "reason", "r.day", mc("Why do we get day and night?", "Earth spins, so sides face the Sun", [["the Sun switches off", "No."], ["clouds cover all", "No."]], o("Spin.", "Spin.")), mc("Why are time zones needed?", "noon should be near midday everywhere", [["to sell clocks", "No."], ["to slow Earth", "No."]], o("Midday.", "Noon."))),
    Q("spin", "reason", "r.deg", mc("30° of longitude is about how many hours?", "2", [["30", "Degrees."], ["15", "No."]], o("30÷15.", "2.")), mc("90° of longitude is about...", "6 hours", [["9 hours", "No."], ["90 hours", "No."]], o("90÷15.", "6."))),
    Q("calc", "reason", "r.add", mc("Why add hours going east?", "the Sun rises there earlier", [["it is colder", "No."], ["clocks spin faster", "No."]], o("Earlier.", "Earlier.")), mc("It is 3 p.m. in Lahore (GMT+5). GMT time?", "10 a.m.", [["8 p.m.", "Added."], ["3 p.m.", "Differs."]], o("−5.", "10 a.m."))),
    Q("calc", "reason", "r.call", mc("London noon. Lahore GMT+5. Best call time there?", "5 p.m.", [["7 a.m.", "Subtracted."], ["midnight", "No."]], o("+5.", "5 p.m.")), mc("Why check summer time before a call?", "UK clocks move by one hour", [["Earth stops", "No."], ["Lahore moves", "No."]], o("BST.", "Clocks move."))),
    Q("lat", "reason", "l.pick", ms("Which are lines of latitude? Pick two.", ["Equator", "Tropic of Cancer"], ["Prime Meridian", "180° meridian"], o("Around.", "Two.")), ms("Which are in the northern hemisphere? Pick two.", ["London", "Lahore"], ["Antarctica", "Cape Town"], o("North.", "Two."))),
    Q("lon", "reason", "o.pick", ms("Which describe longitude? Pick two.", ["measured east or west", "lines run pole to pole"], ["parallel to Equator", "zero at the Equator"], o("Meridians.", "Two.")), ms("Which are east of Greenwich? Pick two.", ["Lahore", "Dubai"], ["New York", "Brazil"], o("East.", "Two."))),
    Q("spin", "reason", "s.pick", ms("Which are true of rotation? Pick two.", ["it causes day and night", "it takes about a day"], ["it takes a year", "it causes seasons alone"], o("Spin.", "Two.")), ms("Which are about time zones? Pick two.", ["east is usually ahead", "clocks differ between places"], ["all places share noon GMT", "west is always ahead"], o("Zones.", "Two."))),
    Q("lat", "apply", "a.tf", tf("The Equator divides north from south.", true, o("Yes.", "Yes.")), tf("Latitude lines run pole to pole.", false, o("Longitude does.", "No."))),
    Q("lon", "apply", "b.tf", tf("Longitude can be east or west.", true, o("Yes.", "Yes.")), tf("Longitude goes up to 90° only.", false, o("Up to 180.", "No."))),
    Q("calc", "apply", "c.tf", tf("Pakistan is ahead of London.", true, o("Yes.", "Yes.")), tf("Going west you add hours.", false, o("Subtract.", "No."))),
    Q("lat", "apply", "d.st", st("Type the name of the 0° latitude line.", ["equator", "the equator"], o("eq...", "Equator.")), st("Type the word for north-south position.", ["latitude"], o("lat...", "latitude."))),
    Q("lon", "apply", "e.st", st("Type the word for east-west position.", ["longitude"], o("long...", "longitude.")), st("Type where 0° longitude is.", ["greenwich", "london"], o("Gr...", "Greenwich."))),
    Q("spin", "apply", "f.st", st("Type the degrees Earth turns per hour.", ["15", "15°"], o("360÷24.", "15.")), st("Type hours in one rotation.", ["24"], o("A day.", "24."))),
    Q("calc", "apply", "g.fill", fill("Finish the time.", "Noon GMT is {b1} p.m. in Pakistan because it is {b2} ahead.", [["5", "7", "2"], ["5 hours", "1 hour", "12 hours"]], o("+5.", "5.")), fill("Finish this rule.", "Go east: {b1} hours. Go west: {b2} hours.", [["add", "keep", "halve"], ["subtract", "double", "add"]], o("Rule.", "add subtract."))),
    Q("lat", "apply", "h.fill", fill("Finish the fact.", "The North Pole is {b1} and the Equator is {b2}.", [["90°N", "0°", "180°"], ["0°", "90°", "45°"]], o("Lines.", "90N 0.")), fill("Finish the lines.", "{b1} is north and {b2} is south of the Equator.", [["Cancer", "Capricorn", "Greenwich"], ["Capricorn", "Cancer", "Arctic"]], o("Tropics.", "Cancer Capricorn."))),
    Q("lon", "apply", "i.match", mat("Match line to direction.", [["latitude", "north-south"], ["longitude", "east-west"], ["altitude", "height"]], o("Words.", "Right pairs.")), mat("Match line to degrees.", [["Equator", "0° lat"], ["North Pole", "90°N"], ["Greenwich", "0° long"]], o("Degrees.", "Right pairs."))),
    Q("calc", "apply", "j.match", mat("Match GMT+5 times.", [["7 a.m. GMT", "12 noon"], ["10 a.m. GMT", "3 p.m."], ["1 p.m. GMT", "6 p.m."]], o("+5.", "Right pairs.")), mat("Match degrees to hours.", [["15°", "1 hour"], ["45°", "3 hours"], ["180°", "12 hours"]], o("÷15.", "Right pairs."))),
    Q("lat", "apply", "k.order", ord("Order from north to south.", ["North Pole", "Equator", "South Pole"], o("Top first.", "Right order.")), ord("Order by latitude, lowest first.", ["0°", "23°", "90°"], o("Small first.", "Right order."))),
    Q("calc", "apply", "l.order", ord("Order by clock time when noon in London.", ["London", "Dubai", "Lahore"], o("East later.", "Right order.")), ord("Order working out a time.", ["find the difference", "add or subtract", "check the answer"], o("Difference first.", "Right order."))),
    Q("lon", "apply", "m.hot", hot("Tap the tool that shows the whole Earth.", [["🌍", "globe", 25, 50], ["📏", "ruler", 75, 50]], ["globe"], { ...o("Earth.", "globe."), labels: true }), hot("Tap the direction tool.", [["🧭", "compass", 25, 50], ["🍴", "fork", 75, 50]], ["compass"], { ...o("Direction.", "compass."), labels: true })),
    Q("spin", "apply", "n.hot", hot("Tap what gives daylight.", [["☀️", "Sun", 25, 50], ["🌙", "Moon", 75, 50]], ["Sun"], { ...o("Light.", "Sun."), labels: true }), hot("Tap what tells clock time.", [["🕒", "clock", 25, 50], ["🧦", "sock", 75, 50]], ["clock"], { ...o("Time.", "clock."), labels: true })),
    Q("calc", "apply", "o.slider", sld("Slide the hours Pakistan is ahead of GMT.", { min: 0, max: 12, step: 1 }, 5, 0, o("Five.", "5.")), sld("Slide hours between 0° and 60°E.", { min: 0, max: 12, step: 1 }, 4, 0, o("60÷15.", "4."))),
    Q("lat", "apply", "p.slider", sld("Slide the latitude of the North Pole.", { min: 0, max: 180, step: 10 }, 90, 0, o("Top.", "90.")), sld("Slide the latitude of the Equator.", { min: 0, max: 90, step: 5 }, 0, 0, o("Middle.", "0."))),
  ],
})];
