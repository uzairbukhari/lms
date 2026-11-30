import { useState } from "react";
import { sfx } from "../lib/sound";
import { Circuit, Ramp, Robot } from "./SimTool";

type Tool = "number_line" | "ten_frame" | "fraction" | "balance" | "clock" | "circuit" | "ramp" | "robot";

const Step = ({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) => (
  <button type="button" aria-label={label} className="btn !min-h-14 !min-w-14 !px-4 text-2xl" onClick={() => { sfx("tap"); onClick(); }}>{children}</button>
);
const Readout = ({ children }: { children: React.ReactNode }) => (
  <p role="status" aria-live="polite" className="pop-in card px-4 py-2 text-center font-display text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold">{children}</p>
);
const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

/** Small hands-on maths tools. Nothing is graded or saved: they are for trying an idea out. */
export function MathTool({ tool, max = 20 }: { tool: Tool; max?: number }) {
  return (
    // Tapping and sliding must not also swipe to the next slide.
    <div className="flex flex-col gap-4" onTouchStart={(e) => e.stopPropagation()} onTouchEnd={(e) => e.stopPropagation()}>
      {tool === "number_line" && <NumberLine max={max} />}
      {tool === "ten_frame" && <TenFrame />}
      {tool === "fraction" && <FractionBar />}
      {tool === "balance" && <Balance />}
      {tool === "clock" && <Clock />}
      {tool === "circuit" && <Circuit />}
      {tool === "ramp" && <Ramp />}
      {tool === "robot" && <Robot />}
    </div>
  );
}

function NumberLine({ max }: { max: number }) {
  const [at, setAt] = useState(0);
  const [hops, setHops] = useState<number[]>([]);
  const go = (d: number) => { const next = clamp(at + d, 0, max); if (next !== at) { setHops((h) => [...h.slice(-5), d]); setAt(next); } };
  return (
    <>
      <div className="card px-4 pb-6 pt-10">
        <div className="relative h-3 rounded-full bg-line">
          <span aria-hidden="true" className="absolute -top-9 -translate-x-1/2 text-4xl transition-all duration-300" style={{ left: `${(at / max) * 100}%` }}>🐸</span>
          {Array.from({ length: max + 1 }, (_, i) => (
            <span key={i} className="absolute top-4 -translate-x-1/2 text-sm font-bold text-muted" style={{ left: `${(i / max) * 100}%` }}>{max <= 20 || i % 5 === 0 ? i : ""}</span>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Step label="Back 10" onClick={() => go(-10)}>−10</Step><Step label="Back 1" onClick={() => go(-1)}>−1</Step>
        <Step label="Forward 1" onClick={() => go(1)}>+1</Step><Step label="Forward 10" onClick={() => go(10)}>+10</Step>
        <Step label="Start again" onClick={() => { setAt(0); setHops([]); }}>↺</Step>
      </div>
      <Readout>{hops.length ? `0 ${hops.map((d) => (d > 0 ? `+ ${d}` : `− ${-d}`)).join(" ")} = ${at}` : "The frog is on 0"}</Readout>
    </>
  );
}

function TenFrame() {
  const [on, setOn] = useState<boolean[]>(Array(10).fill(false));
  const n = on.filter(Boolean).length;
  return (
    <>
      <div className="mx-auto grid w-full max-w-md grid-cols-5 gap-2">
        {on.map((v, i) => (
          <button key={i} type="button" aria-pressed={v} aria-label={`Square ${i + 1}${v ? ", counter on" : ""}`} className="card grid aspect-square place-items-center text-4xl" onClick={() => { sfx("tap"); setOn((o) => o.map((x, k) => (k === i ? !x : x))); }}>{v ? "🔴" : ""}</button>
        ))}
      </div>
      <Readout>{n} counters{n < 10 ? ` · ${10 - n} more makes 10` : " · a full ten!"}</Readout>
      <div className="flex justify-center"><Step label="Start again" onClick={() => setOn(Array(10).fill(false))}>↺</Step></div>
    </>
  );
}

function FractionBar() {
  const [parts, setParts] = useState(4);
  const [shaded, setShaded] = useState<boolean[]>(Array(12).fill(false));
  const k = shaded.slice(0, parts).filter(Boolean).length;
  return (
    <>
      <div className="flex overflow-hidden rounded-2xl border-2 border-line" role="group" aria-label={`Bar cut into ${parts} equal parts`}>
        {Array.from({ length: parts }, (_, i) => (
          <button key={i} type="button" aria-pressed={shaded[i]} aria-label={`Part ${i + 1}${shaded[i] ? ", shaded" : ""}`} className={`h-24 flex-1 border-r-2 border-line last:border-r-0 ${shaded[i] ? "bg-accent" : "bg-surface"}`} onClick={() => { sfx("tap"); setShaded((s) => s.map((x, j) => (j === i ? !x : x))); }} />
        ))}
      </div>
      <div className="flex items-center justify-center gap-3">
        <Step label="Fewer parts" onClick={() => setParts((p) => clamp(p - 1, 2, 12))}>−</Step>
        <span className="font-bold">{parts} equal parts</span>
        <Step label="More parts" onClick={() => setParts((p) => clamp(p + 1, 2, 12))}>+</Step>
      </div>
      <Readout>{k} out of {parts} shaded = {k}/{parts}</Readout>
    </>
  );
}

function Balance() {
  const [l, setL] = useState(3);
  const [r, setR] = useState(5);
  const tilt = clamp((r - l) * 3, -15, 15);
  const side = (label: string, v: number, set: (n: number) => void) => (
    <div className="card flex flex-1 flex-col items-center gap-2 p-3">
      <b>{label}</b><span className="text-3xl">{v}</span>
      <div className="flex gap-2"><Step label={`Less on ${label}`} onClick={() => set(clamp(v - 1, 0, 20))}>−</Step><Step label={`More on ${label}`} onClick={() => set(clamp(v + 1, 0, 20))}>+</Step></div>
    </div>
  );
  return (
    <>
      <div aria-hidden="true" className="flex justify-center py-4"><div className="h-3 w-4/5 rounded-full bg-accent transition-transform duration-500" style={{ transform: `rotate(${tilt}deg)` }} /></div>
      <div className="flex gap-3">{side("Left", l, setL)}{side("Right", r, setR)}</div>
      <Readout>{l === r ? `${l} = ${r}: balanced!` : l > r ? `${l} is more than ${r}: the left side is heavier` : `${l} is less than ${r}: the right side is heavier`}</Readout>
    </>
  );
}

function Clock() {
  const [h, setH] = useState(3);
  const [m, setM] = useState(0);
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
  const hand = (deg: number, len: number, w: number) => <line x1="50" y1="50" x2={50 + len * Math.sin((deg * Math.PI) / 180)} y2={50 - len * Math.cos((deg * Math.PI) / 180)} stroke="currentColor" strokeWidth={w} strokeLinecap="round" />;
  const words = m === 0 ? `${h} o'clock` : m === 30 ? `half past ${h}` : m === 15 ? `quarter past ${h}` : m === 45 ? `quarter to ${h === 12 ? 1 : h + 1}` : `${h}:${String(m).padStart(2, "0")}`;
  return (
    <>
      <svg viewBox="0 0 100 100" className="mx-auto w-full max-w-xs" role="img" aria-label={`Clock showing ${words}`}>
        <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="3" />
        {Array.from({ length: 12 }, (_, i) => <text key={i} x={50 + 37 * Math.sin(((i + 1) * 30 * Math.PI) / 180)} y={50 - 37 * Math.cos(((i + 1) * 30 * Math.PI) / 180) + 3} textAnchor="middle" fontSize="9" fontWeight="700" fill="currentColor">{i + 1}</text>)}
        {hand(ha, 24, 4)}{hand(ma, 36, 2.5)}
      </svg>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Step label="Hour back" onClick={() => setH((x) => (x === 1 ? 12 : x - 1))}>− hour</Step><Step label="Hour forward" onClick={() => setH((x) => (x === 12 ? 1 : x + 1))}>+ hour</Step>
        <Step label="Five minutes back" onClick={() => setM((x) => (x + 55) % 60)}>− 5 min</Step><Step label="Five minutes forward" onClick={() => setM((x) => (x + 5) % 60)}>+ 5 min</Step>
      </div>
      <Readout>{words}</Readout>
    </>
  );
}
