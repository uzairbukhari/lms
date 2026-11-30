// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { applyDisplay, getEasyFont, getTextSize, nextTextSize, setEasyFont, setTextSize } from "./display";

describe("display settings", () => {
  beforeEach(() => { localStorage.clear(); document.documentElement.removeAttribute("data-text-size"); document.documentElement.removeAttribute("data-easy-font"); });
  it("defaults to normal size and the usual font", () => {
    expect(getTextSize()).toBe("m");
    expect(getEasyFont()).toBe(false);
  });
  it("stores a size and applies it to the page", () => {
    setTextSize("l");
    expect(getTextSize()).toBe("l");
    expect(document.documentElement.dataset.textSize).toBe("l");
  });
  it("stores the easy-read choice", () => {
    setEasyFont(true);
    expect(getEasyFont()).toBe(true);
    expect(document.documentElement.dataset.easyFont).toBe("1");
  });
  it("cycles normal, bigger, smaller", () => {
    expect(nextTextSize("m")).toBe("l");
    expect(nextTextSize("l")).toBe("s");
    expect(nextTextSize("s")).toBe("m");
  });
  it("ignores junk in storage", () => {
    localStorage.setItem("lms.textSize", "huge");
    applyDisplay();
    expect(document.documentElement.dataset.textSize).toBe("m");
  });
});
