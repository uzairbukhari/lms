// Class 5 English topic 2: modal verbs and tenses (England Year 5 grammar).
import { topic, P, Q, o, X, E, HANDS, GAME, NC, mc, ms, tf, num, st, ord, mat, fill, hot, sld } from "./_levelup.mjs";

const modal = {
  id: "modal", kind: "learn", title: "Modal verbs",
  words: { modal: "A helper verb that shows how possible or necessary something is.", possible: "Could happen.", certain: "Sure to happen.", verb: "A doing or being word." },
  stops: [
    ["How sure are we?", "A **modal** shows how sure we are.",
      "Compare: it will rain, it might rain, it could rain. Will is certain. Might is less sure.",
      [P(1, "Signposts point different ways, like possibilities.", "A wooden signpost."),
       X("How sure", "sky",
         ["Certain", "It will rain.", [["🌧️", 30, 50, "will"]]],
         ["Maybe", "It might rain.", [["⛅", 70, 50, "might"]]])],
      mc("Which shows the least certainty?", "It might snow.", [["It will snow.", "Will is certain."], ["It must snow.", "Must is very strong."]], o("Might is unsure.", "Might."))],
    ["The modal family", "**Modals** sit before the main verb.",
      "Can, could, may, might, will, would, shall, should, must. The main verb stays in its base form.",
      [X("Modal then verb", "classroom",
        ["Pattern", "You should read.", [["🧑‍🎓", 30, 55, "You"], ["💡", 50, 45, "should"], ["📖", 70, 55, "read"]]],
        ["Again", "We can swim.", [["🧒", 30, 55, "We"], ["💪", 50, 45, "can"], ["🏊", 70, 55, "swim"]]])],
      mc("Which is correct?", "She can swim.", [["She can swims.", "No -s after a modal."], ["She cans swim.", "Modals do not take -s."]], o("Base verb.", "Can swim."))],
  ],
  sum: ["Modals show certainty or duty", "Modals go before verbs", "The main verb stays plain"],
  mini: [
    mc("Which is strong advice?", "You should revise.", [["You might revise.", "That is unsure."], ["You could revise.", "That is a choice."]], o("Should.", "Should.")),
    tf("After a modal, the verb does not add -s.", true, o("Plain verb.", "Yes.")),
    mc("Which is a modal?", "could", [["jump", "A main verb."], ["quickly", "An adverb."]], o("Helper.", "Could.")),
  ],
};

const use = {
  id: "use", kind: "try", title: "Permission, ability, duty",
  words: { ability: "Being able to do something.", permission: "Being allowed.", duty: "Something you ought to do.", polite: "Showing good manners." },
  stops: [
    ["Can, may, must", "Each **modal** has a job.",
      "Can shows ability. May asks permission. Must shows duty. Should gives advice.",
      [X("Jobs", "home",
        ["Ability", "I can ride a bike.", [["🚲", 45, 55, "can"]]],
        ["Permission", "May I have water?", [["🙋‍♀️", 45, 55, "may"]]],
        ["Duty", "We must wash hands.", [["🧼", 55, 55, "must"]]])],
      mc("Which asks politely for permission?", "May I go?", [["I must go.", "That is duty."], ["I will go.", "That is certain."]], o("May.", "May I."))],
    ["Choose the best one", "Pick the **modal** that fits.",
      "A polite request at school sounds better with may or could than with a bare demand.",
      [P(2, "It might rain, so take an umbrella.", "A person with an umbrella in the rain."),
       HANDS("Act out polite requests with a grown-up.", "Polite shop", ["A grown-up", "A toy"], ["You ask: May I have this?", "Grown-up answers: You may.", "Swap, then try could and should."]), E("Two people talking politely.", "🛍️🙂", "May I?")],
      tf("Could can make a request sound polite.", true, o("Could you help?", "Yes."))],
  ],
  sum: ["Can is ability", "May is permission", "Must is duty and should is advice"],
  mini: [
    mc("Which shows duty?", "You must wear a seat belt.", [["You may wear one.", "That is allowed, not required."], ["You might wear one.", "Unsure."]], o("Must.", "Must.")),
    mc("Which shows ability?", "Ali can cook.", [["Ali should cook.", "Advice."], ["Ali may cook.", "Permission."]], o("Able.", "Can.")),
    tf("May can be used to ask permission.", true, o("May I?", "Yes.")),
  ],
};

const tense = {
  id: "tense", kind: "play", title: "Perfect and progressive",
  words: { perfect: "A tense with has or have plus a past form.", progressive: "A tense with a form of be plus -ing.", auxiliary: "A helper verb such as has or is." },
  stops: [
    ["Have done", "The **present perfect** links past and now.",
      "I have finished my homework. It happened before, and it matters now. Use has or have.",
      [X("Past to now", "town",
        ["Past", "I finished.", [["📝", 30, 55, "past"]]],
        ["Link", "I have finished, so I can play.", [["⚽", 65, 55, "now"]]])],
      mc("Which is the present perfect?", "I have eaten.", [["I ate.", "Simple past."], ["I am eating.", "Progressive."]], o("have + eaten.", "Have eaten."))],
    ["Spot the helper", "A form of **be** plus -ing is **progressive**.",
      "She is reading is progressive. She has read is perfect. Check the helper to decide.",
      [GAME("Match pairs to train your eyes.", "memory_match", "Helper pairs", "Find the matching pairs.", ["📖", "✏️", "⏳", "✅", "🔁", "🏁"])],
      tf("\"He has played\" is perfect, not progressive.", true, o("Helper has.", "Yes."))],
  ],
  sum: ["Has or have plus past form is perfect", "Be plus -ing is progressive", "Check the helper"],
  mini: [
    mc("Which is progressive?", "They are singing.", [["They have sung.", "Perfect."], ["They sang.", "Simple past."]], o("be + -ing.", "Are singing.")),
    mc("Which is perfect?", "Sara has written a poem.", [["Sara is writing a poem.", "Progressive."], ["Sara writes a poem.", "Simple present."]], o("has + written.", "Has written.")),
    tf("\"Have\" plus -ing alone makes progressive.", false, o("Progressive needs be.", "No.")),
  ],
};

const polish = {
  id: "polish", kind: "use", title: "Questions and clear writing",
  words: { question: "A sentence that asks something.", negative: "A sentence that says not.", clear: "Easy to understand." },
  stops: [
    ["Modal questions", "In a **question**, the modal comes first.",
      "You can help becomes Can you help? The modal jumps in front of the subject.",
      [X("Swap places", "classroom",
        ["Statement", "You can help.", [["🙂", 30, 55, "You"], ["🤝", 65, 55, "can help"]]],
        ["Question", "Can you help?", [["❓", 30, 55, "Can"], ["🙂", 65, 55, "you help"]]])],
      mc("Which is a correct question?", "Should we leave?", [["We should leave?", "Put the modal first."], ["Should leave we?", "Subject comes next."]], o("Modal first.", "Should we."))],
    ["Negatives", "Add **not** after the modal.",
      "Cannot, should not, will not. Contractions like can't and won't are fine in speech.",
      [E("A stop sign reminds us of not.", "🛑", "Put not after the modal.")],
      tf("\"You must not run\" puts not after the modal.", true, o("must not.", "Yes."))],
  ],
  sum: ["Questions start with the modal", "Not goes after the modal", "Choose words for your reader"],
  mini: [
    mc("Which is a negative?", "You should not shout.", [["You should shout.", "No not."], ["Should you shout?", "A question."]], o("not.", "Should not.")),
    mc("Which is a question?", "Could I help?", [["I could help.", "Statement."], ["I can help.", "Statement."]], o("Modal first.", "Could I.")),
    tf("Modals can appear in questions.", true, o("Can you?", "Yes.")),
  ],
};
use.words.modal = "A helper verb that shows how possible or necessary something is.";
tense.words.be = "A verb family: am, is, are, was, were.";
tense.words["present perfect"] = "Has or have plus a past form, linking past and now.";
polish.words.not = "A word that makes a sentence negative.";

export const topics = [topic({
  slug: "english-class-5-modal-verbs-and-tenses", subject: "english", cls: 5, topic: 2, title: "Modal Verbs and Tenses", unit: "Verbs and modality",
  summary: "Show certainty, ability and duty with modals, and tell perfect from progressive.",
  objectives: ["Use modal verbs", "Show permission, ability and duty", "Tell perfect from progressive", "Ask questions with modals"],
  can: ["I can choose a modal for how sure I am", "I can ask politely", "I can spot the present perfect", "I can write modal questions"],
  real: "Saying May I, or You should, helps you speak politely at home and at school.",
  std: [NC("Y5 grammar", "Indicating degrees of possibility using adverbs or modal verbs")],
  warm: [mc("Which is a verb?", "run", [["red", "A describing word."], ["table", "A naming word."]], o("Doing.", "Run.")), mc("Past of write?", "wrote", [["writed", "Irregular."], ["writes", "Now."]], o("Irregular.", "Wrote.")), tf("A fronted adverbial opens a sentence.", true, o("Last topic.", "Yes."))],
  parts: [modal, use, tense, polish],
  oak: { programme: "english-primary-year-5", units: ["three-tense-forms-and-modal-verbs"], lessons: ["modal-verbs", "using-modal-verbs", "writing-sentences-in-the-perfect-present-tense"], words: ["modal verb", "possibility", "perfect", "progressive"],
    mis: [["Children may think all verbs in a sentence share one tense", ["q3", "q28"]], ["Children may confuse progressive with perfect", ["q4", "q24"]], ["Children may forget the modal comes first in questions", ["q10", "q26"]]] },
  clip: { title: "Hamza asks nicely", caption: "Hamza learns which modal to use.", backdrop: "home", scenes: [
    ["Kitchen time.", "Hamza wants a mango from Nana's plate.", [["👦", 30, 55, "Hamza"], ["🥭", 65, 55]]],
    ["A demand.", "He says, Give me that! Nana raises an eyebrow.", [["👴", 40, 55, "Nana"], ["😮", 68, 55]]],
    ["Try again.", "He asks, Can I have it?", [["🙋", 45, 55, "can"]]],
    ["Even better.", "He asks, May I have some, please?", [["🙏", 50, 55, "may"]]],
    ["Advice.", "Nana says, You should wash your hands first.", [["🧼", 50, 55, "should"]]],
    ["Certain.", "Nana smiles. You will get the biggest slice.", [["🥭", 45, 55, "will"], ["😄", 70, 50]]],
    ["Done.", "Hamza has eaten it all. That is present perfect!", [["✅", 50, 45, "has eaten"]]],
  ] },
  quiz: [
    Q("modal", "recall", "modal.what", mc("A modal verb is...", "a helper that shows possibility or duty", [["a naming word", "That is a noun."], ["a describing word", "That is an adjective."]], o("Helper.", "Modal.")), mc("Which list is all modals?", "can, might, should", [["run, jump, swim", "Main verbs."], ["big, red, soft", "Adjectives."]], o("Helpers.", "Modals."))),
    Q("modal", "recall", "modal.find", st("Type the modal in: We might go.", ["might"], o("Helper.", "Might.")), st("Type the modal in: You should sleep.", ["should"], o("Helper.", "Should."))),
    Q("use", "apply", "use.fill", fill("Choose the modal for ability and permission.", "I {b1} swim. {b2} I borrow a pen?", [["can", "must", "might"], ["May", "Must", "Will"]], o("Ability, permission.", "Can, May.")), fill("Choose for duty and advice.", "We {b1} stop at red. You {b2} try this.", [["must", "might", "may"], ["should", "cannot", "may"]], o("Rule, advice.", "Must, should."))),
    Q("tense", "apply", "tense.fill", fill("Complete the present perfect.", "She {b1} {b2} her lunch.", [["has", "is", "was"], ["eaten", "eating", "ate"]], o("has + past form.", "Has eaten.")), fill("Complete the progressive.", "They {b1} {b2} a kite.", [["are", "have", "has"], ["flying", "flown", "flew"]], o("be + -ing.", "Are flying."))),
    Q("tense", "apply", "tense.type", st("Type the past form in: I have done it.", ["done"], o("After have.", "Done.")), st("Type the helper in: He has seen it.", ["has"], o("Third person.", "Has."))),
    Q("modal", "apply", "modal.match", mat("Match the modal to its job.", [["can", "ability"], ["may", "permission"], ["must", "duty"]], o("Think of jobs.", "Right pairs.")), mat("Match strength.", [["will", "certain"], ["might", "maybe"], ["should", "advice"]], o("How sure.", "Right pairs."))),
    Q("tense", "apply", "tense.match", mat("Match sentence to tense.", [["I have run", "present perfect"], ["I am running", "progressive"], ["I ran", "simple past"]], o("Check the helper.", "Right pairs.")), mat("Match helper to form.", [["has", "eaten"], ["is", "eating"], ["will", "eat"]], o("Which follows?", "Right pairs."))),
    Q("modal", "apply", "modal.order", ord("Order from least to most certain.", ["might", "should", "will"], o("Unsure first.", "Might, should, will.")), ord("Order the sentence.", ["You", "should", "rest"], o("Subject, modal, verb.", "You should rest."))),
    Q("polish", "apply", "q.order", ord("Order a modal question.", ["Can", "you", "help"], o("Modal first.", "Can you help.")), ord("Order a polite question.", ["May", "I", "sit"], o("May first.", "May I sit."))),
    Q("polish", "apply", "q.hot", hot("Tap the word that goes first in: ___ we go?", [["🅰️", "Should", 25, 50], ["🅱️", "we", 50, 50], ["🆎", "go", 75, 50]], ["Should"], { ...o("Modal first.", "Should."), labels: true }), hot("Tap the word that makes it negative.", [["🅰️", "not", 25, 50], ["🅱️", "can", 50, 50], ["🆎", "run", 75, 50]], ["not"], { ...o("No.", "not."), labels: true })),
    Q("tense", "apply", "t.hot", hot("Tap the helper in the progressive.", [["⏳", "is", 25, 50], ["✅", "has", 50, 50], ["➡️", "will", 75, 50]], ["is"], { ...o("be + -ing.", "Is."), labels: true }), hot("Tap the helper in the present perfect.", [["⏳", "was", 25, 50], ["✅", "have", 50, 50], ["➡️", "must", 75, 50]], ["have"], { ...o("has or have.", "Have."), labels: true })),
    Q("modal", "apply", "m.slider", sld("Slide to show how sure 'might' is, where 10 is certain.", { min: 0, max: 10 }, 3, 2, o("Unsure.", "Low.")), sld("Slide to show how sure 'will' is, where 10 is certain.", { min: 0, max: 10 }, 10, 1, o("Certain.", "High."))),
    Q("tense", "apply", "t.slider", sld("Slide to show the number of helpers in: I have eaten.", { min: 0, max: 5 }, 1, 0, o("Count have.", "1.")), sld("Slide to show the helpers in: He will be running.", { min: 0, max: 5 }, 2, 0, o("will and be.", "2."))),
    Q("modal", "recall", "n.count", num("How many modals are in: You can go and you may stay?", 2, o("can, may.", "2.")), num("How many modals in: I will try but I might fail?", 2, o("will, might.", "2."))),
    Q("tense", "apply", "n.words", num("How many words make the verb in: has been reading?", 3, o("Count.", "3.")), num("How many words make the verb in: have finished?", 2, o("Count.", "2."))),
    Q("use", "apply", "use.pick", ms("Which give advice or duty? Pick two.", ["You should rest.", "You must rest."], ["You may rest.", "You might rest."], o("Advice and rule.", "Should and must.")), ms("Which show ability or permission? Pick two.", ["I can jump.", "May I jump?"], ["I must jump.", "I should jump."], o("Able, allowed.", "Can and may."))),
    Q("tense", "apply", "t.pick", ms("Which are present perfect? Pick two.", ["I have seen", "He has gone"], ["I am seeing", "He went"], o("have/has + past form.", "Both.")), ms("Which are progressive? Pick two.", ["She is painting", "We were singing"], ["She has painted", "We sang"], o("be + -ing.", "Both."))),
    Q("modal", "apply", "m.tf", tf("\"He might comes\" is correct.", false, o("Plain verb.", "No.")), tf("\"She will sing\" is correct.", true, o("Plain verb.", "Yes."))),
    Q("polish", "apply", "p.tf", tf("In a modal question the modal comes first.", true, o("Can you?", "Yes.")), tf("\"Go you can?\" is a normal question.", false, o("Modal first.", "No."))),
    Q("use", "recall", "u.tf", tf("Must is stronger than might.", true, o("Duty.", "Yes.")), tf("May can never ask permission.", false, o("May I?", "It can."))),
    Q("modal", "reason", "r.sure", mc("Why choose 'might' over 'will'?", "You are not sure it will happen", [["You want it to sound bigger", "No."], ["It is a longer word", "Length is not the point."]], o("Certainty.", "Unsure.")), mc("A weather forecast says it could rain. What does that mean?", "Rain is possible but not certain", [["Rain is certain", "That is will."], ["Rain is forbidden", "No."]], o("Possible.", "Maybe."))),
    Q("use", "reason", "r.polite", mc("Why is 'May I?' better than 'Give me' for asking?", "It sounds respectful and asks permission", [["It is shorter", "Not the reason."], ["It is a command", "It is a request."]], o("Manners.", "Polite.")), mc("Which modal fits a safety rule best?", "must, because there is no choice", [["might, because it is a maybe", "Rules are not maybes."], ["may, because it is allowed", "It is required."]], o("Rule.", "Must."))),
    Q("tense", "reason", "r.perfect", mc("Why say 'I have lost my pen' rather than 'I lost my pen'?", "The loss still matters now", [["It happened tomorrow", "Perfect is not future."], ["It is still being lost", "That would be progressive."]], o("Link to now.", "Matters now.")), mc("Which clue shows the present perfect?", "has or have plus a past form", [["a modal plus -ing", "Not perfect."], ["be plus -ing", "Progressive."]], o("Helper.", "has/have."))),
    Q("tense", "reason", "r.progressive", mc("Why is 'She has finished' not progressive?", "It has no form of be with an -ing verb", [["It is too short", "No."], ["It has no verb", "It has two."]], o("Check helper.", "Not be + -ing.")), mc("A sentence is 'He is running'. Which helper shows progressive?", "is, with running", [["He, with running", "He is the subject."], ["running alone", "It needs a helper."]], o("be + -ing.", "Is."))),
    Q("modal", "reason", "r.base", mc("Why is 'She can swims' wrong?", "After a modal the verb stays plain", [["Swim is not a verb", "It is."], ["Can is not a modal", "It is."]], o("Base form.", "swim.")), mc("Why does 'must' not become 'musts'?", "Modals do not take -s", [["Must is a noun", "It is a modal."], ["Only past verbs take -s", "No."]], o("Modals stay.", "No -s."))),
    Q("polish", "reason", "r.question", mc("Why does 'You can go' become 'Can you go?'", "In questions the modal moves before the subject", [["To make it past", "Tense stays."], ["To add more words", "Same words."]], o("Swap.", "Modal first.")), mc("How does the negative 'cannot' change meaning?", "It says it is not possible or allowed", [["It asks a question", "No."], ["It makes it certain", "It says not."]], o("Not.", "Negated."))),
    Q("use", "reason", "r.choose", mc("A teacher says, You may begin. What does it mean?", "You are allowed to start now", [["You are able to start", "That is can."], ["You must have started", "Past."]], o("Permission.", "Allowed.")), mc("A friend says, You should apologise. It is...", "advice", [["a certainty", "Should is not certain."], ["an ability", "That is can."]], o("Ought.", "Advice."))),
    Q("tense", "reason", "r.mixed", mc("Which is true of: I am sure she has left and is walking home?", "A sentence can use different tenses", [["All verbs must match", "They can differ when times differ."], ["It has no verbs", "It has several."]], o("Different times.", "Can differ.")), mc("Why can 'I have eaten, so I am not hungry' use two tenses?", "Each part describes a different time link", [["It is a mistake", "It is correct."], ["Only the first verb counts", "Both count."]], o("Time.", "Different times."))),
    Q("polish", "apply", "p.fill", fill("Make a question and a negative.", "{b1} you help? You {b2} not run.", [["Can", "Are", "Has"], ["must", "are", "has"]], o("Modal first; modal then not.", "Can, must.")), fill("Finish the sentences.", "{b1} we start? We {b2} not wait.", [["Shall", "Have", "Am"], ["will", "has", "is"]], o("Modals.", "Shall, will."))),
    Q("modal", "apply", "m.hot2", ms("Which are modals? Pick two.", ["would", "shall"], ["jump", "happy"], o("Helpers.", "Would, shall.")), ms("Which sentences use a modal? Pick two.", ["We could swim.", "He must rest."], ["We swim.", "He rests."], o("Helper.", "Both."))),
  ],
})];
