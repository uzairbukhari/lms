// Class 5 General Knowledge topic 8: electricity and energy around the world.
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const make = {
  id: "make", kind: "learn", title: "Making electricity",
  words: { generator: "A machine that turns movement into electricity.", turbine: "Blades that spin when pushed.", electricity: "Energy that powers our devices." },
  stops: [
    ["Spinning", "Most **electricity** comes from spinning.", "A **turbine** turns a **generator**.",
      [X("Power station", "town", ["Push", "Steam or water pushes blades.", [["💨", 30, 55]]], ["Spin", "The turbine spins.", [["⚙️", 55, 55]]], ["Power", "The generator makes power.", [["⚡", 80, 55]]])],
      mc("What turns in a generator?", "a turbine", [["a cloud", "No."], ["a pipe only", "No."]], o("Spin.", "turbine."))],
    ["Solar is different", "Solar panels make electricity from light.", "They have no spinning parts.",
      [P(1, "Panels turn sunlight into electricity.", "Solar panels in sunlight."), E("A sun.", "☀️", "Light to power.")],
      tf("Solar panels have no spinning turbine.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Turbines spin", "Generators make power", "Solar uses light"],
  mini: [
    mc("A generator turns movement into...", "electricity", [["water", "No."], ["sand", "No."]], o("Power.", "electricity.")),
    mc("Which needs no turbine?", "a solar panel", [["a dam", "Uses turbines."], ["a wind farm", "Uses turbines."]], o("Light.", "solar.")),
    tf("A turbine can be pushed by wind.", true, o("Yes.", "Yes.")),
  ],
};

const mix = {
  id: "mix", kind: "try", title: "Sources around the world",
  words: { grid: "A network of wires that carries electricity.", hydroelectric: "Power from moving water.", nuclear: "Power from splitting atoms." },
  stops: [
    ["Many sources", "Countries use a mix of power.", "Pakistan has large **hydroelectric** dams.",
      [X("The mix", "map", ["Water", "Dams use rivers.", [["💧", 30, 55]]], ["Wind", "Windy coasts.", [["🌬️", 55, 55]]], ["Nuclear", "Splitting atoms.", [["⚛️", 80, 55]]])],
      mc("Power from moving water is...", "hydroelectric", [["nuclear", "Atoms."], ["solar", "Sun."]], o("Water.", "hydroelectric."))],
    ["The grid", "Power travels along the **grid**.", "Some energy is lost along long wires.",
      [E("Power lines.", "🔌", "The grid."), P(3, "Tall pylons carry power lines.", "Power lines on pylons."), HANDS("Trace power at home with a grown-up.", "Home power map", ["Paper", "Pencil"], ["Draw your home.", "Mark sockets.", "List devices used.", "Circle ones you can switch off."])],
      tf("A grid carries electricity to homes.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Countries mix sources", "Dams and wind", "Grid carries power"],
  mini: [
    mc("The network of wires is the...", "grid", [["garden", "No."], ["gas", "No."]], o("Network.", "grid.")),
    mc("Nuclear power uses...", "splitting atoms", [["burning paper", "No."], ["falling leaves", "No."]], o("Atoms.", "atoms.")),
    tf("A country can use more than one power source.", true, o("Yes.", "Yes.")),
  ],
};

const compare = {
  id: "compare", kind: "play", title: "Weighing the choices",
  words: { emissions: "Gases sent into the air.", reliable: "Works when needed.", cost: "How much money something needs." },
  stops: [
    ["Trade offs", "No source is perfect.", "Think about **cost**, **emissions** and being **reliable**.",
      [X("Scales", "classroom", ["Coal", "Reliable but dirty.", [["🏭", 30, 55]]], ["Wind", "Clean but changes.", [["🌬️", 55, 55]]], ["Balance", "A mix helps.", [["⚖️", 80, 55]]]),
       GAME("Match power pictures.", "memory_match", "Power pairs", "Find the matching pairs.", ["☀️", "💧", "🌬️", "🏭", "⚛️", "🔋"])],
      mc("Which produces most carbon dioxide?", "coal", [["wind", "Very little."], ["solar", "Very little."]], o("Burning.", "coal."))],
    ["Storing", "Batteries store power for later.", "That helps when the Sun sets.",
      [E("A battery.", "🔋", "Store.")],
      tf("Batteries can store electricity.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Cost and emissions", "Reliability matters", "Storage helps"],
  mini: [
    mc("Why add batteries to solar?", "to use power at night", [["to make sunlight", "No."], ["to use coal", "No."]], o("Store.", "night.")),
    mc("A reliable source...", "works when needed", [["only in spring", "No."], ["is always free", "No."]], o("Dependable.", "works.")),
    tf("Every source has advantages and downsides.", true, o("Yes.", "Yes.")),
  ],
};

const save = {
  id: "save", kind: "use", title: "Saving power",
  words: { efficient: "Using less energy for the same job.", appliance: "A machine used at home." },
  stops: [
    ["Use less", "**Efficient** bulbs use less energy.", "Turn off an **appliance** you are not using.",
      [X("Home checks", "home", ["Bulb", "Use LED bulbs.", [["💡", 30, 55]]], ["Plug", "Unplug chargers.", [["🔌", 55, 55]]], ["Fan", "Switch off when you leave.", [["🌀", 80, 55]]])],
      mc("Which saves energy?", "using LED bulbs", [["leaving lights on", "Wastes."], ["opening the fridge often", "Wastes."]], o("LED.", "LED."))],
    ["Everyone helps", "Saving energy saves money.", "It also reduces emissions.",
      [P(2, "Wind turbines turn in open countryside.", "Wind turbines on a hill."), E("A leaf.", "🍃", "Cleaner air.")],
      tf("Using less energy can lower bills.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Efficient devices", "Switch off", "Save money and air"],
  mini: [
    mc("Efficient means...", "using less energy for the same job", [["working faster only", "No."], ["costing more always", "No."]], o("Less.", "less.")),
    mc("A home machine is an...", "appliance", [["apple", "No."], ["atlas", "No."]], o("Machine.", "appliance.")),
    tf("Switching off unused devices saves energy.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "general-knowledge-class-5-powering-the-world", subject: "general-knowledge", cls: 5, topic: 8, title: "Powering the World", unit: "Geography",
  summary: "How electricity is made, the sources countries use and how to save energy.",
  objectives: ["Explain generators", "Compare power sources", "Weigh trade offs", "Suggest energy savings"],
  can: ["I can explain a turbine", "I can name sources", "I can compare choices", "I can save power"],
  real: "Every home relies on power from the grid.",
  std: [NC("GEOG.KS2.L", "Human geography including the distribution of natural resources including energy"), NC("5S5", "Compare energy sources")],
  warm: [mc("Which resource runs out?", "coal", [["sunlight", "Renewable."], ["wind", "Renewable."]], o("Last topic.", "coal.")), mc("Which conserves energy?", "switching off lights", [["leaving TV on", "Wastes."], ["opening windows with AC", "Wastes."]], o("Off.", "off.")), tf("Electricity powers devices.", true, o("Yes.", "Yes."))],
  parts: [make, mix, compare, save],
  oak: { programme: "geography-primary-year-5", units: ["energy-and-electricity"], lessons: ["how-electricity-is-generated", "comparing-energy-sources"], words: ["turbine", "grid", "emissions"],
    mis: [["Pupils may think sockets make electricity", ["q6", "q8"]], ["Pupils may think renewables never fail", ["q9", "q14"]], ["Pupils may think nuclear burns fuel like coal", ["q3", "q13"]]] },
  clip: { title: "Mira's blackout", caption: "Mira learns where power comes from.", backdrop: "home", scenes: [
    ["Dark.", "The lights go out at dinner.", [["👧", 30, 55, "Mira"], ["🕯️", 65, 55]]],
    ["Ask.", "Mira asks where power comes from.", [["❓", 50, 40]]],
    ["Dam.", "Abbu explains a big dam.", [["👨", 30, 55, "Abbu"], ["💧", 65, 55]]],
    ["Spin.", "Water spins the turbine.", [["⚙️", 50, 55]]],
    ["Wires.", "Power travels along wires.", [["🔌", 50, 55]]],
    ["Back.", "Soon the lights return.", [["💡", 50, 45]]],
    ["Save.", "Mira switches off extra lamps.", [["👆", 40, 55], ["💡", 65, 45]]],
  ] },
  quiz: [
    Q("make", "recall", "m.fact", mc("Blades that spin when pushed are a...", "turbine", [["panel", "Flat."], ["battery", "Stores."]], o("Spin.", "turbine.")), mc("A machine making electricity from movement is a...", "generator", [["grid", "Wires."], ["gauge", "Meter."]], o("Makes.", "generator."))),
    Q("mix", "recall", "x.fact", mc("Power from moving water is called...", "hydroelectric", [["geothermal", "Heat below."], ["solar", "Sun."]], o("Water.", "hydro.")), mc("A network carrying power is the...", "grid", [["grill", "Cooking."], ["gate", "No."]], o("Network.", "grid."))),
    Q("compare", "recall", "c.fact", mc("Gases sent into the air are...", "emissions", [["omissions", "Left out."], ["additions", "No."]], o("Gases.", "emissions.")), mc("A source that works when needed is...", "reliable", [["random", "No."], ["rare", "No."]], o("Dependable.", "reliable."))),
    Q("save", "recall", "s.fact", mc("Getting the same job done with less energy is being...", "efficient", [["expensive", "Cost."], ["empty", "No."]], o("Less.", "efficient.")), mc("A fridge or washing machine is called an...", "appliance", [["alliance", "Group."], ["apron", "Cloth."]], o("Machine.", "appliance."))),
    Q("make", "recall", "m.fact2", mc("Which turns light into electricity?", "solar panel", [["turbine", "Needs push."], ["fuse", "Safety."]], o("Light.", "panel.")), mc("Energy that powers devices is...", "electricity", [["friction", "Rubbing."], ["gravity", "Pull."]], o("Power.", "electricity."))),
    Q("make", "reason", "r.spin", mc("Why do many stations heat water?", "steam spins the turbine", [["to make soup", "No."], ["to cool wires", "No."]], o("Steam.", "Spin.")), mc("A wind turbine stops on a calm day. Why?", "nothing pushes the blades", [["the sun is down", "No."], ["the grid sleeps", "No."]], o("No push.", "No wind."))),
    Q("make", "reason", "r.socket", mc("Does a wall socket make electricity?", "no, it delivers power from the grid", [["yes, it has a turbine", "No."], ["only at night", "No."]], o("Delivery.", "Grid.")), mc("Why are solar panels tilted to the Sun?", "to catch more light", [["to catch rain only", "No."], ["to spin", "No."]], o("Light.", "Angle."))),
    Q("compare", "reason", "r.mix", mc("Why mix sources?", "one can cover when another is low", [["to use the most coal", "No."], ["to stop the grid", "No."]], o("Backup.", "Cover.")), mc("A cloudy week lowers solar. What can help?", "wind, hydro or batteries", [["more clouds", "No."], ["switching off the Sun", "No."]], o("Backup.", "Other."))),
    Q("compare", "reason", "r.coal", mc("Why are countries moving away from coal?", "it releases lots of carbon dioxide", [["it is too clean", "No."], ["it never runs out", "It does."]], o("Emissions.", "CO2.")), mc("A downside of dams?", "they can flood land and affect wildlife", [["they use coal", "No."], ["they need no water", "No."]], o("Land.", "Flood."))),
    Q("mix", "reason", "r.loss", mc("Why lose energy over long wires?", "wires warm up slightly", [["wires eat power for fun", "No."], ["power turns to snow", "No."]], o("Heat.", "Warm.")), mc("Why might a village use solar panels?", "no grid line reaches it easily", [["solar is louder", "No."], ["it needs no light", "No."]], o("Remote.", "Off-grid."))),
    Q("save", "reason", "r.save", mc("Why unplug idle chargers?", "they can still draw a little power", [["to make them heavier", "No."], ["to add bills", "No."]], o("Idle.", "Draw.")), mc("Which saves most on a hot day?", "close curtains and use a fan", [["run AC with windows open", "Wastes."], ["leave all lights on", "Wastes."]], o("Smart.", "Curtains."))),
    Q("make", "reason", "m.pick", ms("Which use a spinning turbine? Pick two.", ["hydroelectric dam", "wind farm"], ["solar panel", "torch battery"], o("Spin.", "Two.")), ms("Which can push a turbine? Pick two.", ["steam", "moving water"], ["a still rock", "a shadow"], o("Push.", "Two."))),
    Q("compare", "reason", "c.pick", ms("Which are fossil fuels? Pick two.", ["coal", "natural gas"], ["wind", "hydro"], o("Old.", "Two.")), ms("Which are low emission? Pick two.", ["solar", "wind"], ["coal", "oil"], o("Clean.", "Two."))),
    Q("save", "reason", "s.pick", ms("Which save energy? Pick two.", ["LED bulbs", "switching off fans"], ["fridge door left open", "TV left on"], o("Save.", "Two.")), ms("Which are appliances? Pick two.", ["fridge", "washing machine"], ["tree", "river"], o("Machines.", "Two."))),
    Q("make", "apply", "a.tf", tf("A generator makes electricity.", true, o("Yes.", "Yes.")), tf("Solar panels need steam to work.", false, o("Light.", "No."))),
    Q("mix", "apply", "b.tf", tf("Pakistan uses hydroelectric dams.", true, o("Yes.", "Yes.")), tf("A grid is a kind of fuel.", false, o("Wires.", "No."))),
    Q("compare", "apply", "c.tf", tf("Coal releases carbon dioxide when burned.", true, o("Yes.", "Yes.")), tf("Batteries can never store power.", false, o("They can.", "No."))),
    Q("make", "apply", "d.st", st("Type the spinning blades word.", ["turbine"], o("t...", "turbine.")), st("Type the machine that makes electricity.", ["generator"], o("g...", "generator."))),
    Q("compare", "apply", "e.st", st("Type the word for storing device.", ["battery", "batteries"], o("b...", "battery.")), st("Type the black rock fuel.", ["coal"], o("c...", "coal."))),
    Q("save", "apply", "f.st", st("Type the bulb type that saves energy.", ["led"], o("Three letters.", "LED.")), st("Type the word for using less energy for a job.", ["efficient"], o("e...", "efficient."))),
    Q("make", "apply", "g.fill", fill("Finish the process.", "Wind spins a {b1}, which turns a {b2}.", [["turbine", "cloud", "panel"], ["generator", "battery", "bulb"]], o("Spin.", "turbine, generator.")), fill("Finish the solar fact.", "A {b1} panel turns {b2} into electricity.", [["solar", "water", "gas"], ["sunlight", "sand", "sound"]], o("Sun.", "solar, sunlight."))),
    Q("mix", "apply", "h.fill", fill("Finish the grid fact.", "The {b1} carries power along {b2}.", [["grid", "goat", "gate"], ["wires", "ropes", "roads"]], o("Network.", "grid, wires.")), fill("Finish the water fact.", "{b1} power uses moving {b2}.", [["Hydro", "Solar", "Coal"], ["water", "sand", "smoke"]], o("Water.", "Hydro, water."))),
    Q("compare", "apply", "i.match", mat("Match the source.", [["wind", "moving air"], ["hydro", "moving water"], ["solar", "sunlight"]], o("Sources.", "Right pairs.")), mat("Match the source to a downside.", [["coal", "smoke"], ["solar", "dark nights"], ["dam", "floods land"]], o("Downsides.", "Right pairs."))),
    Q("save", "apply", "j.match", mat("Match the action.", [["LED bulb", "less energy"], ["unplug", "no idle draw"], ["curtains", "cooler room"]], o("Actions.", "Right pairs.")), mat("Match the word.", [["grid", "network"], ["efficient", "less waste"], ["emissions", "gases out"]], o("Words.", "Right pairs."))),
    Q("make", "apply", "k.order", ord("Order the dam journey.", ["water falls", "turbine spins", "power made"], o("Water first.", "Right order.")), ord("Order the journey to your home.", ["power station", "grid wires", "house socket"], o("Station first.", "Right order."))),
    Q("compare", "apply", "l.order", ord("Order by emissions, lowest first.", ["wind", "natural gas", "coal"], o("Clean first.", "Right order.")), ord("Order energy steps.", ["generate", "send", "use"], o("Make first.", "Right order."))),
    Q("make", "apply", "m.hot", hot("Tap what uses light.", [["🌬️", "wind", 30, 50], ["☀️", "solar", 70, 50]], ["solar"], { ...o("Light.", "solar."), labels: true }), hot("Tap what needs wind.", [["🌬️", "wind farm", 30, 50], ["☀️", "solar panel", 70, 50]], ["wind farm"], { ...o("Wind.", "wind."), labels: true })),
    Q("save", "apply", "n.hot", hot("Tap the energy saver.", [["💡", "LED", 30, 50], ["🔥", "old heater left on", 70, 50]], ["LED"], { ...o("Less.", "LED."), labels: true }), hot("Tap the energy waster.", [["📺", "TV on, room empty", 30, 50], ["🔌", "charger unplugged", 70, 50]], ["TV on, room empty"], { ...o("Waste.", "TV."), labels: true })),
    Q("save", "apply", "o.slider", sld("An LED uses 10 watts, an old bulb 60. Slide to watts saved.", { min: 0, max: 80, step: 5 }, 50, 0, o("60−10.", "50.")), sld("4 LED bulbs of 10 watts. Slide to total watts.", { min: 0, max: 80, step: 5 }, 40, 0, o("4×10.", "40."))),
    Q("compare", "apply", "p.slider", sld("3 wind turbines, 5 megawatts each. Slide.", { min: 0, max: 30, step: 1 }, 15, 0, o("3×5.", "15.")), sld("Sun gives 6 hours a day for 5 days. Slide.", { min: 0, max: 40, step: 1 }, 30, 0, o("6×5.", "30."))),
  ],
})];
