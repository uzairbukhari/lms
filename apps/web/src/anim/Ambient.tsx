import { useEffect, type CSSProperties } from "react";
import { useLocation } from "react-router";
import { useAuth } from "../auth";
import "./fx.css";

type S = CSSProperties & Record<`--${string}`, string | number>;
const n = (count: number) => Array.from({ length: count }, (_, i) => i);
const sty = (o: S): S => o;

/** Pages where reading and thinking come first: the scene fades back so nothing competes with the content. */
const QUIET = /^\/(lesson|topic\/[^/]+\/part|remember|exam|map|topic)\b|\/quiz$/;

/**
 * A slow, themed scene behind every student screen (stars and a passing rocket, floating sweets, drifting clouds and
 * butterflies, fireflies and falling leaves). Pure CSS on transform/opacity, about 20 elements, hidden in Calm mode.
 */
export function Ambient() {
  const { theme } = useAuth();
  const { pathname } = useLocation();
  useTapSparkles(theme);
  return (
    <div className={"amb" + (QUIET.test(pathname) ? " amb-quiet" : "")} aria-hidden="true" data-theme-scene={theme}>
      {theme === "space" && <Space />}
      {theme === "candy" && <Candy />}
      {theme === "sunny" && <Sunny />}
      {theme === "forest" && <Forest />}
    </div>
  );
}

const STAR_POS = [[6, 12], [14, 70], [22, 30], [31, 85], [38, 18], [47, 55], [55, 8], [62, 78], [69, 36], [77, 62], [84, 16], [91, 45], [96, 82], [12, 50], [72, 90], [50, 92]];

function Space() {
  return (
    <>
      <img className="amb-neb" src="/journey/space/nebula.webp" alt="" />
      {STAR_POS.map(([x, y], i) => <i key={i} className="amb-star" style={sty({ left: `${x}%`, top: `${y}%`, "--i": i % 7 })} />)}
      <i className="amb-shoot" style={sty({ "--d": "4s" })} />
      <i className="amb-shoot" style={sty({ "--d": "9s", top: "30vh", right: "30vw" })} />
      <img className="amb-rocket" src="/journey/space/rocket-side.webp" alt="" />
      <img className="amb-rocket b" src="/journey/space/rocket-side.webp" alt="" />
      <img className="amb-rock" src="/journey/space/asteroid.webp" alt="" style={sty({ "--t": "58vh", "--w": "64px", "--s": "80s", "--d": "-20s" })} />
      <img className="amb-rock" src="/journey/space/asteroid.webp" alt="" style={sty({ "--t": "84vh", "--w": "40px", "--s": "110s", "--d": "-60s" })} />
    </>
  );
}

const CANDY_COLS = ["#ff5fa8", "#ffd23f", "#6ee7f9", "#a78bfa", "#7bdc82", "#ff9f43"];
function Candy() {
  return (
    <>
      {n(14).map((i) => (
        <i key={i} className={"amb-bit " + (i % 3 === 0 ? "lolly" : i % 3 === 1 ? "gum" : "spr")}
          style={sty({ "--i": i, "--x": `${(i * 7.3 + 4) % 96}%`, "--c": CANDY_COLS[i % CANDY_COLS.length] ?? "#ff5fa8", "--w": `${20 + (i % 4) * 7}px`, "--r": `${(i % 2 ? 1 : -1) * (160 + i * 15)}deg` })} />
      ))}
    </>
  );
}

function Sunny() {
  return (
    <>
      <img className="amb-sun" src="/splash/sun.webp" alt="" />
      <img className="amb-cloud" src="/splash/cloud-2.webp" alt="" style={sty({ "--t": "6vh", "--w": "240px", "--s": "110s", "--d": "-30s" })} />
      <img className="amb-cloud" src="/splash/cloud-3.webp" alt="" style={sty({ "--t": "30vh", "--w": "170px", "--s": "150s", "--d": "-90s" })} />
      <img className="amb-cloud" src="/splash/cloud-4.webp" alt="" style={sty({ "--t": "62vh", "--w": "200px", "--s": "130s", "--d": "-10s" })} />
      <span className="amb-bfly" style={sty({ "--t": "55vh", "--s": "38s", "--d": "-6s" })}>🦋</span>
      <span className="amb-bfly" style={sty({ "--t": "78vh", "--s": "52s", "--d": "-30s" })}>🐝</span>
    </>
  );
}

const LEAVES = ["🍃", "🍂", "🍁", "🍃", "🌿"];
function Forest() {
  return (
    <>
      {n(14).map((i) => <i key={`f${i}`} className="amb-fly" style={sty({ "--i": i, "--x": `${(i * 17 + 5) % 95}%`, "--y": `${30 + ((i * 23) % 62)}%` })} />)}
      {n(8).map((i) => <span key={`l${i}`} className="amb-leaf" style={sty({ "--i": i, "--x": `${(i * 13 + 6) % 92}%`, "--w": `${22 + (i % 3) * 6}px`, "--sx": `${(i % 2 ? 1 : -1) * (8 + i * 2)}vw`, "--r": `${(i % 2 ? 1 : -1) * 540}deg` })}>{LEAVES[i % LEAVES.length]}</span>)}
    </>
  );
}

const GLYPHS: Record<string, string[]> = {
  space: ["✦", "★", "✨", "✦"],
  candy: ["🍬", "✨", "💖", "🍭"],
  sunny: ["🌼", "✨", "☀️", "🌻"],
  forest: ["🍃", "✨", "🍄", "🍂"],
};

/** Every tap throws a few themed sparkles. Capped and throttled so fast games never pile them up; off in Calm mode. */
function useTapSparkles(theme: string) {
  useEffect(() => {
    const glyphs = GLYPHS[theme] ?? GLYPHS.space!;
    let last = 0;
    let alive = 0;
    const onDown = (e: PointerEvent) => {
      if (document.documentElement.hasAttribute("data-calm") || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
      const now = performance.now();
      if (now - last < 110 || alive > 14) return;
      last = now;
      for (let i = 0; i < 4; i++) {
        const el = document.createElement("span");
        const a = (Math.PI * 2 * (i + Math.random() * 0.6)) / 4;
        const d = 34 + Math.random() * 34;
        el.className = "tap-spark";
        el.textContent = glyphs[(i + Math.floor(Math.random() * 3)) % glyphs.length] ?? "✦";
        el.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d - 16}px;--r:${Math.round((Math.random() - 0.5) * 120)}deg`;
        el.setAttribute("aria-hidden", "true");
        document.body.appendChild(el);
        alive++;
        window.setTimeout(() => { el.remove(); alive--; }, 720);
      }
    };
    document.addEventListener("pointerdown", onDown, { passive: true });
    return () => document.removeEventListener("pointerdown", onDown);
  }, [theme]);
}
