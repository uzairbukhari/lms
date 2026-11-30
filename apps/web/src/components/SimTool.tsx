import { useState } from "react";
import { sfx } from "../lib/sound";

const Btn = ({ label, onClick, on, children }: { label: string; onClick: () => void; on?: boolean; children: React.ReactNode }) => (
  <button type="button" aria-label={label} aria-pressed={on} className={`btn !min-h-14 !px-4 text-xl ${on ? "ring-4 ring-accent" : ""}`} onClick={() => { sfx("tap"); onClick(); }}>{children}</button>
);
const Readout = ({ children }: { children: React.ReactNode }) => (
  <p role="status" aria-live="polite" className="pop-in card px-4 py-2 text-center font-display text-[clamp(1.4rem,3vw,2rem)] font-bold">{children}</p>
);

/** Switch, battery and bulb: the bulb lights only when the circuit is a complete loop. */
export function Circuit() {
  const [closed, setClosed] = useState(false);
  const [gap, setGap] = useState(false);
  const [metal, setMetal] = useState(true);
  const lit = closed && !gap && metal;
  return (
    <>
      <svg viewBox="0 0 200 110" className="mx-auto w-full max-w-md" role="img" aria-label={lit ? "A complete circuit: the bulb is on" : "The bulb is off"}>
        <rect x="20" y="25" width="160" height="65" rx="8" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray={gap ? "0 0" : undefined} />
        {gap && <rect x="95" y="20" width="14" height="10" fill="var(--bg, #fff)" />}
        <rect x="10" y="48" width="20" height="20" rx="3" fill="#f59e0b" /><text x="20" y="62" textAnchor="middle" fontSize="12" fill="#000">🔋</text>
        <circle cx="100" cy="90" r="14" fill={lit ? "#fde047" : "#9ca3af"} stroke="currentColor" strokeWidth="2" />{lit && <circle cx="100" cy="90" r="22" fill="#fde04755" />}
        <line x1="150" y1="25" x2={closed ? 170 : 160} y2={closed ? 25 : 8} stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <div className="flex flex-wrap justify-center gap-3">
        <Btn label="Switch" on={closed} onClick={() => setClosed((c) => !c)}>{closed ? "Switch: ON" : "Switch: OFF"}</Btn>
        <Btn label="Break the wire" on={gap} onClick={() => setGap((g) => !g)}>{gap ? "Wire: broken" : "Wire: joined"}</Btn>
        <Btn label="Part type" on={!metal} onClick={() => setMetal((m) => !m)}>{metal ? "Part: metal" : "Part: plastic"}</Btn>
      </div>
      <Readout>{lit ? "The bulb is on! The circuit is a complete loop." : !closed ? "The switch is off, so the loop is open." : gap ? "There is a gap, so electricity cannot flow." : "Plastic is an insulator, so electricity cannot flow."}</Readout>
    </>
  );
}

/** A box on a ramp: the rougher the surface and the flatter the ramp, the less it slides. */
export function Ramp() {
  const [steep, setSteep] = useState(30);
  const [surface, setSurface] = useState<"ice" | "wood" | "carpet">("wood");
  const friction = { ice: 0.05, wood: 0.4, carpet: 0.9 }[surface];
  const slides = Math.tan((steep * Math.PI) / 180) > friction;
  const rad = (steep * Math.PI) / 180;
  const len = 150;
  const x = 20 + len * Math.cos(rad), y = 90 - len * Math.sin(rad);
  return (
    <>
      <svg viewBox="0 0 200 100" className="mx-auto w-full max-w-md" role="img" aria-label={`A ramp at ${steep} degrees with a ${surface} surface. The box ${slides ? "slides down" : "stays still"}.`}>
        <polygon points={`20,90 ${x},90 ${x},${y}`} fill="#d1d5db" stroke="currentColor" strokeWidth="2" />
        <g style={{ transform: `translate(${slides ? 0 : -((len - 40) * Math.cos(rad))}px, ${slides ? 0 : ((len - 40) * Math.sin(rad))}px)`, transition: "transform 1s" }}>
          <text x={x - 14} y={y + 8} fontSize="18" transform={`rotate(${-steep} ${x - 14} ${y + 8})`}>📦</text>
        </g>
      </svg>
      <label className="card flex items-center gap-3 px-4 py-2">Steepness
        <input type="range" min={5} max={60} step={5} value={steep} onChange={(e) => setSteep(Number(e.target.value))} aria-label="How steep the ramp is" style={{ accentColor: "var(--accent)" }} className="flex-1" />
        <b>{steep}°</b>
      </label>
      <div className="flex flex-wrap justify-center gap-3">
        {(["ice", "wood", "carpet"] as const).map((s) => <Btn key={s} label={`${s} surface`} on={surface === s} onClick={() => setSurface(s)}>{s === "ice" ? "🧊 Ice" : s === "wood" ? "🪵 Wood" : "🧶 Carpet"}</Btn>)}
      </div>
      <Readout>{slides ? `The box slides down. ${surface === "ice" ? "Ice has very little friction." : "Try a rougher surface or a flatter ramp."}` : `The box stays still. Friction from the ${surface} holds it.`}</Readout>
    </>
  );
}

type Dir = "up" | "down" | "left" | "right";
const MOVES: Record<Dir, [number, number]> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const ARROW: Record<Dir, string> = { up: "⬆️", down: "⬇️", left: "⬅️", right: "➡️" };

/** Build a list of moves, press Go, and watch the robot follow it step by step. A tiny algorithm. */
export function Robot() {
  const [prog, setProg] = useState<Dir[]>([]);
  const [pos, setPos] = useState<[number, number]>([0, 4]);
  const [running, setRunning] = useState(false);
  const goal: [number, number] = [4, 0];
  const reset = () => { setPos([0, 4]); setRunning(false); };
  const go = async () => {
    if (running) return;
    setPos([0, 4]); setRunning(true);
    let p: [number, number] = [0, 4];
    for (const d of prog) {
      await new Promise((r) => setTimeout(r, 450));
      p = [Math.max(0, Math.min(4, p[0] + MOVES[d][0])), Math.max(0, Math.min(4, p[1] + MOVES[d][1]))];
      setPos(p); sfx("tap");
    }
    setRunning(false);
  };
  const won = pos[0] === goal[0] && pos[1] === goal[1] && !running && prog.length > 0;
  return (
    <>
      <div className="mx-auto grid w-full max-w-xs grid-cols-5 gap-1" role="img" aria-label={`Robot grid. Robot at column ${pos[0] + 1}, row ${pos[1] + 1}. Star at the top right.`}>
        {Array.from({ length: 25 }, (_, i) => { const x = i % 5, y = Math.floor(i / 5); return (
          <div key={i} className="card grid aspect-square place-items-center text-3xl">{pos[0] === x && pos[1] === y ? "🤖" : goal[0] === x && goal[1] === y ? "⭐" : ""}</div>
        ); })}
      </div>
      <div className="flex flex-wrap justify-center gap-2">{(Object.keys(MOVES) as Dir[]).map((d) => <Btn key={d} label={`Add ${d}`} onClick={() => !running && prog.length < 16 && setProg((p) => [...p, d])}>{ARROW[d]}</Btn>)}</div>
      <p className="card min-h-14 px-4 py-2 text-center text-2xl" aria-label="My program">{prog.length ? prog.map((d) => ARROW[d]).join(" ") : "Add arrows to make a program"}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Btn label="Go" onClick={() => void go()}>▶ Go</Btn>
        <Btn label="Remove last arrow" onClick={() => !running && setProg((p) => p.slice(0, -1))}>⌫ Undo</Btn>
        <Btn label="Start again" onClick={() => { setProg([]); reset(); }}>↺ Clear</Btn>
      </div>
      <Readout>{won ? "You reached the star! Your list of steps is an algorithm." : "Program the robot to reach the star."}</Readout>
    </>
  );
}
