// Class 2 General Knowledge topic 12: feelings, friends and first aid.
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const feel = {
  id: "feel", kind: "learn", title: "Name your feelings",
  words: { feeling: "How you are inside.", calm: "Peaceful and settled." },
  stops: [
    ["All feelings", "Every **feeling** is okay.", "Happy, sad, angry or scared.",
      [X("Faces", "home", ["Happy", "A big smile.", [["😄", 30, 50]]], ["Sad", "Tears fall.", [["😢", 70, 50]]])],
      mc("Which is a feeling?", "worried", [["chair", "Thing."], ["banana", "Food."]], o("Feel.", "Worried."))],
    ["Calm down", "Breathe in, breathe out to feel **calm**.", "Then tell a trusted grown-up.",
      [E("Breathing.", "🌬️", "Breathe slowly.")],
      tf("Slow breaths can help you feel calm.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Name it", "Breathe", "Tell someone"],
  mini: [
    mc("Feeling peaceful is being...", "calm", [["cold", "Temperature."], ["crowded", "No."]], o("Peace.", "Calm.")),
    mc("When upset, you can...", "breathe and tell a grown-up", [["hit someone", "No."], ["keep it forever", "No."]], o("Share.", "Tell.")),
    tf("It is okay to feel sad.", true, o("Yes.", "Yes.")),
  ],
};

const friend = {
  id: "friend", kind: "try", title: "Be a good friend",
  words: { kindness: "Being gentle and helpful.", include: "Let others join in." },
  stops: [
    ["Include", "**Include** a child sitting alone.", "Say, 'Come and play.'",
      [X("Play", "meadow", ["Alone", "One child sits alone.", [["🧒", 25, 65]]], ["Join", "Come and play!", [["🧒", 45, 60], ["👧", 65, 60]]])],
      mc("A friend sits alone. You can...", "ask them to join you", [["laugh at them", "Unkind."], ["walk away saying no", "Unkind."]], o("Invite.", "Join."))],
    ["Say sorry", "**Kindness** means saying sorry.", "Listen to each other.",
      [HANDS("Practise with a grown-up.", "Kind words", ["Paper", "Crayons"], ["Draw a friend.", "Write one kind thing.", "Say it to them.", "Notice how they feel."]), E("A handshake.", "🤝", "Make up.")],
      tf("Saying sorry can mend a friendship.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Include others", "Be kind", "Say sorry"],
  mini: [
    mc("Letting others join is to...", "include", [["ignore", "Opposite."], ["interrupt", "No."]], o("Join.", "Include.")),
    mc("Being gentle and helpful is...", "kindness", [["kettle", "No."], ["kite", "No."]], o("Gentle.", "Kindness.")),
    tf("A good friend listens.", true, o("Yes.", "Yes.")),
  ],
};

const first = {
  id: "first", kind: "play", title: "First aid basics",
  words: { "first aid": "Early help for a hurt person.", emergency: "A serious problem needing help now." },
  stops: [
    ["Small cuts", "Tell an adult first.", "Wash a small cut with clean water.",
      [X("Help", "home", ["Cut", "A small cut.", [["🩹", 35, 55]]], ["Wash", "Clean water.", [["🚰", 70, 55]]]),
       GAME("Match the helpers.", "memory_match", "Helper pairs", "Find the matching pairs.", ["🩹", "🚰", "🧊", "🚑", "📞", "🧑‍⚕️"])],
      mc("A small cut: first you should...", "tell an adult", [["hide it", "No."], ["keep playing", "Get help."]], o("Adult.", "Adult."))],
    ["Burns", "Cool a burn under cool water.", "Never put butter on it.",
      [E("A tap.", "🚰", "Cool water.")],
      tf("Butter is good for burns.", false, o("Use cool water.", "No."))],
  ],
  sum: ["Tell an adult", "Clean cuts", "Cool burns"],
  mini: [
    mc("Early help for someone hurt is...", "first aid", [["first day", "No."], ["fast food", "No."]], o("Help.", "First aid.")),
    mc("A burn should be cooled with...", "cool running water", [["butter", "No."], ["hot water", "Worse."]], o("Water.", "Cool water.")),
    tf("A plaster can cover a clean small cut.", true, o("Yes.", "Yes.")),
  ],
};

const call = {
  id: "call", kind: "use", title: "Getting help",
  words: { address: "Where you live.", emergency: "A serious problem needing help now." },
  stops: [
    ["Big trouble", "In an **emergency**, shout for an adult.", "An adult can call an ambulance.",
      [X("Ambulance", "town", ["Call", "A grown-up calls.", [["📞", 30, 55]]], ["Come", "The ambulance comes.", [["🚑", 70, 55]]])],
      mc("Someone is badly hurt. You should...", "get an adult at once", [["wait till tomorrow", "Too late."], ["keep it secret", "No."]], o("Now.", "Adult."))],
    ["Know your facts", "Learn your **address** and a parent's number.", "In Pakistan, 1122 is rescue. In the UK, 999.",
      [P(1, "Bandages and plasters live in a first aid kit.", "A first aid kit."), P(2, "An ambulance brings help quickly.", "An ambulance."), P(3, "Friends can cheer each other up.", "Children playing together."), E("A card.", "📇", "My facts.")],
      tf("Knowing your address can help rescuers.", true, o("Yes.", "Yes."))],
  ],
  sum: ["Call an adult", "Know 1122 or 999", "Know your address"],
  mini: [
    mc("A serious problem needing help now is an...", "emergency", [["errand", "No."], ["evening", "No."]], o("Now.", "Emergency.")),
    mc("The UK emergency number is...", "999", [["123", "No."], ["000", "Not in the UK."]], o("Nine.", "999.")),
    tf("Prank calls to emergency lines are harmful.", true, o("Yes.", "Yes.")),
  ],
};

export const topics = [topic({
  slug: "general-knowledge-class-2-feelings-friends-and-first-aid", subject: "general-knowledge", cls: 2, topic: 12, title: "Feelings, Friends and First Aid", unit: "Wellbeing and safety",
  summary: "Name feelings, be a kind friend, give simple first aid with an adult and get help in an emergency.",
  objectives: ["Name and manage feelings", "Be a kind friend", "Know simple first aid", "Get help"],
  can: ["I can name feelings", "I can include others", "I can tell an adult", "I know emergency numbers"],
  real: "These skills help at home, school and play.",
  std: [NC("PSHE H1", "Recognise and talk about feelings"), NC("PSHE H2", "Know basic first aid and how to get help")],
  warm: [mc("Which face is happy?", "a smiling face", [["a crying face", "Sad."], ["a frowning face", "Cross."]], o("Smile.", "Smiling.")), mc("A doctor helps with...", "health", [["homework only", "No."], ["cars", "No."]], o("Care.", "Health.")), tf("It is good to help friends.", true, o("Yes.", "Yes."))],
  parts: [feel, friend, first, call],
  oak: { programme: "rshe-primary", units: ["feelings-and-first-aid"], lessons: ["basic-first-aid"], words: ["feeling", "kindness", "emergency"],
    mis: [["Children may think butter helps burns", ["q13", "q19"]], ["Children may hide injuries", ["q7", "q10"]], ["Children may think some feelings are bad", ["q6", "q12"]]] },
  clip: { title: "Hassan helps Sara", caption: "Hassan and a friend handle a small accident.", backdrop: "meadow", scenes: [
    ["Play.", "Sara and Hassan run.", [["👧", 35, 60, "Sara"], ["👦", 65, 60, "Hassan"]]],
    ["Trip.", "Sara trips and scrapes a knee.", [["🪨", 45, 75]]],
    ["Feel.", "She feels scared.", [["😢", 45, 45]]],
    ["Calm.", "Hassan says, breathe slowly.", [["🌬️", 55, 40]]],
    ["Adult.", "He fetches Ammi.", [["🧕", 65, 55]]],
    ["Care.", "Water, then a plaster.", [["🚰", 40, 55], ["🩹", 65, 55]]],
    ["Friends.", "Sara smiles again.", [["😄", 45, 45], ["🤝", 70, 55]]],
  ] },
  quiz: [
    Q("feel", "recall", "f.fact", mc("Which word is a feeling?", "proud", [["pencil", "Thing."], ["pavement", "Thing."]], o("Feel.", "Proud.")), mc("Peaceful and settled is...", "calm", [["cross", "Angry."], ["clumsy", "No."]], o("Peace.", "Calm."))),
    Q("friend", "recall", "r.fact", mc("Letting others join a game is to...", "include them", [["ignore them", "No."], ["tease them", "No."]], o("Join.", "Include.")), mc("A friend who is gentle shows...", "kindness", [["kitchen", "Room."], ["knot", "Tie."]], o("Gentle.", "Kind."))),
    Q("first", "recall", "a.fact", mc("Early help for an injury is...", "first aid", [["first prize", "No."], ["flat tyre", "No."]], o("Help.", "First aid.")), mc("A clean small cut can be covered with a...", "plaster", [["hat", "No."], ["sock only", "No."]], o("Cover.", "Plaster."))),
    Q("call", "recall", "c.fact", mc("The rescue number in Pakistan is...", "1122", [["1234", "No."], ["911", "Not in Pakistan."]], o("Rescue.", "1122.")), mc("A serious problem needing help now is called an...", "emergency", [["exercise", "No."], ["envelope", "No."]], o("Now.", "Emergency."))),
    Q("feel", "recall", "f.fact2", mc("What can help you calm down?", "slow breaths", [["shouting loudly", "No."], ["throwing toys", "No."]], o("Breathe.", "Breaths.")), mc("A good person to tell your worries is...", "a trusted grown-up", [["a stranger online", "No."], ["nobody ever", "No."]], o("Trust.", "Adult."))),
    Q("feel", "reason", "r.feel", mc("Why name a feeling?", "so you can get the right help", [["to make it bigger", "No."], ["to hide it", "No."]], o("Help.", "Help.")), mc("Ali is angry. Which is safe?", "breathe and count to ten", [["break a toy", "No."], ["shout at Ammi", "No."]], o("Calm.", "Count."))),
    Q("friend", "reason", "r.friend", mc("Why include a new child?", "so they do not feel lonely", [["to take their lunch", "No."], ["to win a race", "No."]], o("Lonely.", "Not lonely.")), mc("A friend says your game is unfair. You should...", "listen and talk it through", [["shout them down", "No."], ["run away cross", "No."]], o("Listen.", "Talk."))),
    Q("friend", "reason", "r.sorry", mc("You knocked your friend's tower. Best?", "say sorry and help rebuild", [["laugh", "Unkind."], ["blame the cat", "Dishonest."]], o("Mend.", "Sorry.")), mc("Why tell the truth about mistakes?", "friends can trust you", [["to make them cry", "No."], ["to avoid friends", "No."]], o("Trust.", "Trust."))),
    Q("first", "reason", "r.aid", mc("Why wash a cut?", "to remove dirt and germs", [["to make it colder", "Not the reason."], ["to add germs", "No."]], o("Clean.", "Clean.")), mc("A nosebleed. First you should...", "sit, lean forward and get an adult", [["tilt your head back", "Not advised."], ["run around", "No."]], o("Adult.", "Lean forward."))),
    Q("first", "reason", "r.burn", mc("Why cool a burn with water?", "it takes heat out and eases pain", [["it adds heat", "No."], ["it makes it oily", "No."]], o("Cool.", "Heat out.")), mc("A friend burns a finger. You should...", "get an adult and use cool water", [["put butter on it", "No."], ["pop any blisters", "Never."]], o("Cool.", "Water."))),
    Q("call", "reason", "r.call", mc("Why know your address?", "rescuers can find you", [["to paint a door", "No."], ["to win a prize", "No."]], o("Find.", "Find.")), mc("Why never prank call 999?", "someone real may need help", [["phones explode", "No."], ["it is free", "Not the point."]], o("Real.", "Real."))),
    Q("feel", "reason", "f.pick", ms("Which help you feel calm? Pick two.", ["slow breathing", "talking to Ammi or Abbu"], ["slamming doors", "keeping it all in"], o("Calm.", "Two.")), ms("Which are feelings? Pick two.", ["excited", "shy"], ["table", "spoon"], o("Feel.", "Two."))),
    Q("friend", "reason", "r.pick", ms("Which are kind? Pick two.", ["sharing crayons", "inviting a lonely child"], ["name-calling", "pushing"], o("Kind.", "Two.")), ms("Which mend friendship? Pick two.", ["saying sorry", "listening"], ["ignoring", "gossiping"], o("Mend.", "Two."))),
    Q("first", "reason", "a.pick", ms("Which belong in a first aid kit? Pick two.", ["plasters", "bandage"], ["chocolate", "toy car"], o("Kit.", "Two.")), ms("Which are safe steps? Pick two.", ["tell an adult", "use clean water on a cut"], ["put mud on it", "hide it"], o("Safe.", "Two."))),
    Q("feel", "apply", "a.tf", tf("Feeling angry is normal sometimes.", true, o("Yes.", "Yes.")), tf("Feelings must never be shared.", false, o("Share with trust.", "No."))),
    Q("friend", "apply", "b.tf", tf("A kind word can cheer someone.", true, o("Yes.", "Yes.")), tf("Leaving people out is kind.", false, o("Include.", "No."))),
    Q("call", "apply", "c.tf", tf("999 is used in the UK.", true, o("Yes.", "Yes.")), tf("You should keep an injury secret.", false, o("Tell.", "No."))),
    Q("feel", "apply", "d.st", st("Type the word for peaceful and settled.", ["calm"], o("c...", "calm.")), st("Type the word for unhappy and tearful.", ["sad"], o("s...", "sad."))),
    Q("first", "apply", "e.st", st("Type what covers a small cut.", ["plaster", "a plaster"], o("pl...", "plaster.")), st("Type what cools a burn.", ["water", "cool water"], o("w...", "water."))),
    Q("call", "apply", "f.st", st("Type Pakistan's rescue number.", ["1122"], o("eleven-twenty-two.", "1122.")), st("Type the UK emergency number.", ["999"], o("three nines.", "999."))),
    Q("feel", "apply", "g.fill", fill("Finish the breathing.", "Breathe {b1}, then breathe {b2}.", [["in", "on", "under"], ["out", "up", "over"]], o("Breath.", "in out.")), fill("Finish the sentence.", "When I feel {b1}, I tell a trusted {b2}.", [["worried", "wooden", "wavy"], ["grown-up", "garden", "goat"]], o("Tell.", "worried grown-up."))),
    Q("first", "apply", "h.fill", fill("Finish the burn rule.", "Cool it with {b1}, never {b2}.", [["water", "wool", "wax"], ["butter", "bandage", "books"]], o("Cool.", "water butter.")), fill("Finish the cut rule.", "{b1} it, then add a {b2}.", [["Clean", "Colour", "Count"], ["plaster", "pencil", "plate"]], o("Care.", "Clean plaster."))),
    Q("feel", "apply", "i.match", mat("Match face to feeling.", [["😄", "happy"], ["😢", "sad"], ["😠", "angry"]], o("Faces.", "Right pairs.")), mat("Match need to action.", [["upset", "talk to adult"], ["cross", "breathe"], ["lonely", "join a game"]], o("Help.", "Right pairs."))),
    Q("call", "apply", "j.match", mat("Match country to number.", [["Pakistan", "1122"], ["UK", "999"], ["USA", "911"]], o("Numbers.", "Right pairs.")), mat("Match item to use.", [["plaster", "small cut"], ["cool water", "small burn"], ["cold pack", "bump"]], o("Uses.", "Right pairs."))),
    Q("first", "apply", "k.order", ord("Order helping a cut.", ["tell an adult", "wash it", "cover it"], o("Adult first.", "Right order.")), ord("Order an emergency.", ["shout for help", "adult calls", "ambulance arrives"], o("Shout first.", "Right order."))),
    Q("friend", "apply", "l.order", ord("Order mending a row.", ["calm down", "say sorry", "play again"], o("Calm first.", "Right order.")), ord("Order including someone.", ["see they are alone", "invite them", "play together"], o("Notice first.", "Right order."))),
    Q("first", "apply", "m.hot", hot("Tap what covers a cut.", [["🩹", "plaster", 25, 50], ["🍫", "chocolate", 75, 50]], ["plaster"], { ...o("Cover.", "plaster."), labels: true }), hot("Tap what cools a burn.", [["🚰", "cool water", 25, 50], ["🧈", "butter", 75, 50]], ["cool water"], { ...o("Cool.", "water."), labels: true })),
    Q("call", "apply", "n.hot", hot("Tap who brings help.", [["🚑", "ambulance", 25, 50], ["🚜", "tractor", 75, 50]], ["ambulance"], { ...o("Help.", "ambulance."), labels: true }), hot("Tap what you use to call.", [["📞", "phone", 25, 50], ["🥕", "carrot", 75, 50]], ["phone"], { ...o("Call.", "phone."), labels: true })),
    Q("feel", "apply", "o.slider", sld("Count 10 slow breaths. Slide.", { min: 0, max: 20, step: 1 }, 10, 0, o("Ten.", "10.")), sld("Count to 5 to calm. Slide.", { min: 0, max: 20, step: 1 }, 5, 0, o("Five.", "5."))),
    Q("call", "apply", "p.slider", sld("Slide the digits in 999.", { min: 0, max: 6, step: 1 }, 3, 0, o("Count.", "3.")), sld("Slide the digits in 1122.", { min: 0, max: 6, step: 1 }, 4, 0, o("Count.", "4."))),
  ],
})];
