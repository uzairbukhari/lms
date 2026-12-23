import { describe, expect, it } from "vitest";
import { stripHarakat, transliterate, unvowelledWords } from "./translit";

describe("transliterate", () => {
  const cases: [string, string][] = [
    ["بَيْتٌ", "baytun"],
    ["كِتَابٌ", "kitābun"],
    ["الْكِتَابُ", "al-kitābu"],
    ["الشَّمْسُ", "ash-shamsu"],
    ["الْقَمَرُ", "al-qamaru"],
    ["وَالْقَلَمُ", "wa-l-qalamu"],
    ["بِالْقَلَمِ", "bi-l-qalami"],
    ["لِلْوَلَدِ", "lil-waladi"],
    ["مَدْرَسَةٌ", "madrasatun"],
    ["مَدْرَسَة", "madrasa"],
    ["كِتَابًا", "kitāban"],
    ["كَتَبُوا", "katabū"],
    ["رَأَوْا", "raʾaw"],
    ["يَقُولُ", "yaqūlu"],
    ["فِي", "fī"],
    ["عَلَى", "ʿalā"],
    ["هَٰذَا", "hādhā"],
    ["أُسْتَاذٌ", "ustādhun"],
    ["سُؤَالٌ", "suʾālun"],
    ["اِسْمِي", "ismī"],
    ["عَرَبِيٌّ", "ʿarabiyyun"],
    ["مُدَرِّسٌ", "mudarrisun"],
    ["الَّذِي", "alladhī"],
    ["اللّٰهُ", "Allāhu"],
    ["مَا اسْمُكَ؟", "mā ismuka?"],
    ["قُرْآنٌ", "qurʾānun"],
    ["وَاسْمِي", "wa-smī"],
    ["الِاسْمُ", "al-ismu"],
    ["الْ", "al-"],
    ["لِلشَّمْسِ", "lish-shamsi"],
    ["وَلِلْبَيْتِ", "wa-lil-bayti"],
    ["ـُونَ", "ūna"],
    ["شَيْئًا", "shayʾan"],
    ["مُسْتَشْفًى", "mustashfan"],
    ["اللُّغَةُ", "al-lughatu"],
    ["قَالُوا", "qālū"],
    ["ذَٰلِكَ", "dhālika"],
    ["أُولَٰئِكَ", "ulāʾika"],
    ["بِسْمِ اللّٰهِ", "bismi Allāhi"],
    ["صَلَاة", "ṣalāh"],
    ["جَاؤُوا", "jāʾū"],
    ["يَوْمُ الِاثْنَيْنِ", "yawmu al-ithnayni"],
  ];
  it.each(cases)("%s -> %s", (arabic, latin) => expect(transliterate(arabic)).toBe(latin));
});

describe("vowel check", () => {
  it("accepts fully vowelled text", () => {
    expect(unvowelledWords("ذَهَبَ الْوَلَدُ إِلَى الْمَدْرَسَةِ فِي الصَّبَاحِ")).toEqual([]);
    expect(unvowelledWords("هُمْ كَتَبُوا رِسَالَةً وَقَرَأْتُ كِتَابًا جَدِيدًا")).toEqual([]);
    expect(unvowelledWords("ب ت ث")).toEqual([]);
  });
  it("flags missing marks", () => {
    expect(unvowelledWords("كتاب")).toEqual(["كتاب"]);
    expect(unvowelledWords("بَيْتُ الرجُلِ").length).toBe(1);
  });
  it("strips marks", () => expect(stripHarakat("كِتَابٌ")).toBe("كتاب"));
});
