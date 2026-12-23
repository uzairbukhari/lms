import { describe, expect, it } from "vitest";
import { agesIn, pickGroups, type PickLesson } from "./picker";

const l = (id: string, over: Partial<PickLesson> = {}): PickLesson => ({ id, title: id, subject: "maths", status: "published", unit: null, ageMin: 7, ageMax: 8, tags: [], slots: [], ...over });
const all = { q: "", subject: "", age: "", unusedOnly: false };

describe("lesson picker", () => {
  const lib = [
    l("ten", { unit: "Topic 10: Halves" }),
    l("two", { unit: "Topic 2: Place value", slots: [{ courseTitle: "Maths Class 1" }] }),
    l("old", { status: "archived" }),
    l("sci", { subject: "science", ageMin: 9, ageMax: 10 }),
  ];

  it("groups by subject and age, in topic order, without taken or archived lessons", () => {
    const g = pickGroups(lib, new Set(), all);
    expect(g.map((x) => [x.subject, x.ages, x.lessons.map((y) => y.id)])).toEqual([["maths", "7-8", ["two", "ten"]], ["science", "9-10", ["sci"]]]);
    expect(pickGroups(lib, new Set(["two", "ten"]), all).map((x) => x.subject)).toEqual(["science"]);
  });

  it("filters by words, age and lessons not used yet", () => {
    const ids = (f: Partial<typeof all>) => pickGroups(lib, new Set(), { ...all, ...f }).flatMap((g) => g.lessons.map((y) => y.id));
    expect(ids({ q: "class 1" })).toEqual(["two"]);
    expect(ids({ age: "9" })).toEqual(["sci"]);
    expect(ids({ unusedOnly: true })).toEqual(["ten", "sci"]);
  });

  it("offers every age the library covers", () => expect(agesIn(lib)).toEqual([7, 8, 9, 10]));
});
