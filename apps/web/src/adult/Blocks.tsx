import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { letterCalled, type Arabic, type Block, type Who } from "@lms/schema/adult";
import { Ar, Rich, Speak, Tr } from "./Text";
import { canHear, keyOf, nowPlaying, onPlaying, say, stop } from "./audio";
import { condense } from "./condense";
import { useSession } from "./context";
import { Btn, Icon } from "./ui";

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const LABEL = { note: "Note", pitfall: "Common mistake", anchor: "Memory anchor", key: "Key idea", beyond: "Beyond the exam" } as const;

function Word({ a, root, size }: { a: Arabic; root?: string; size?: "lg" | "xl" }) {
  return <span className="sx-word"><Ar size={size} root={root}>{a.ar}</Ar><Speak text={a.ar} who={a.who} /></span>;
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return <>{blocks.map((b, i) => <BlockView key={i} b={b} />)}</>;
}

/** The connected shapes of a letter: alone, first, middle, last. Six letters never join to the left. */
const NON_JOINERS = "اأإآدذرزوؤةىء";
export function letterForms(l: string): string[] {
  const j = "\u0640";
  return NON_JOINERS.includes(l) ? [l, l, `${j}${l}`, `${j}${l}`] : [l, `${l}${j}`, `${j}${l}${j}`, `${j}${l}`];
}

export const letterName = (n: Arabic): Arabic => ({ ar: letterCalled(n.ar), tr: n.tr?.replace(/un?$/, "") });

/** While a lesson is being measured, hidden answers take the room they need when open. */
export const MeasuringCtx = createContext(false);

/** `start` numbers an ordered list that continues from the slide before. */
export function BlockView({ b, start }: { b: Block; start?: number }) {
  switch (b.type) {
    case "heading": {
      const H = b.level === 2 ? "h2" : "h3";
      return <H id={slug(b.text)}><Rich text={b.text} /></H>;
    }
    case "p": return <Prose text={b.text} />;
    case "list": {
      const L = b.ordered ? "ol" : "ul";
      return <L {...(b.ordered && start ? { start } : {})}>{b.items.map((x, i) => <li key={i}><Rich text={x} tr /></li>)}</L>;
    }
    case "table":
      return (
        <div className="sx-scroll"><table className="sx-table">
          <thead><tr>{b.head.map((h, i) => <th key={i}><Rich text={h} /></th>)}</tr></thead>
          <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><Rich text={c} tr /></td>)}</tr>)}</tbody>
        </table></div>
      );
    case "code": return <pre className="sx-code" data-lang={b.lang || undefined} tabIndex={0}><code>{b.code}</code></pre>;
    case "callout":
      return <aside className={`sx-callout ${b.kind}`}><h4>{b.title ? <Rich text={b.title} /> : LABEL[b.kind]}</h4><Blocks blocks={b.blocks} /></aside>;
    case "examples": return b.items.some((e) => e.arabic.who) ? <Dialogue title={b.title} items={b.items} first={b.first ?? b.items[0]!.arabic.who!} /> : <Examples title={b.title} items={b.items} />;
    case "words": return <Words title={b.title} items={b.items} />;
    case "letters":
      return (
        <section className="sx-letters">{b.title && <h4>{b.title}</h4>}
          {b.items.map((l) => { const name = letterName(l.name); return (
            <article key={l.letter + l.sound} className="sx-letter">
              <Tap a={name} className="glyph"><Ar size="xl" keep>{l.letter}</Ar></Tap>
              <div className="forms" aria-label="Alone, first, middle, last">
                {letterForms(l.letter).map((f, i) => <span key={i}><Ar keep>{f}</Ar><small>{["alone", "first", "middle", "last"][i]}</small></span>)}
              </div>
              <div className="info"><strong><Tr>{name.tr}</Tr> <Ar>{name.ar}</Ar><Speak text={name.ar} /></strong><span className="sound">{l.sound}</span><p><Rich text={l.tip} tr /></p></div>
            </article>
          ); })}
        </section>
      );
    case "breakdown":
      return (
        <section className="sx-breakdown">
          <div className="whole"><Word a={b.arabic} size="xl" /><Tr>{b.arabic.tr}</Tr><p><Rich text={b.meaning} /></p></div>
          {b.words.length > 0 && <ol dir="rtl">{b.words.map((w, i) => (
            <li key={i}><Tap a={w.arabic}><Ar size="lg">{w.arabic.ar}</Ar></Tap><Tr>{w.arabic.tr}</Tr><span dir="ltr"><Rich text={w.gloss} /></span>{w.analysis && <small dir="ltr"><Rich text={w.analysis} /></small>}</li>
          ))}</ol>}
        </section>
      );
    case "conj":
      return (
        <section className="sx-words">{b.title && <h4><Rich text={b.title} /></h4>}
          <div className="sx-scroll"><table className="sx-table conj"><tbody>{b.rows.map((r, i) => (
            <tr key={i}><th scope="row"><Rich text={r.label} tr /></th><td className="ar-col"><Word a={r.arabic} size="lg" /></td><td><Tr>{r.arabic.tr}</Tr></td><td><Rich text={r.meaning} /></td></tr>
          ))}</tbody></table></div>
        </section>
      );
    case "reveal": return <Reveal prompt={b.prompt} blocks={b.blocks} />;
  }
}

function Reveal({ prompt, blocks }: { prompt: string; blocks: Block[] }) {
  const measuring = useContext(MeasuringCtx);
  const [shown, setOpen] = useState(false);
  const open = shown || measuring;
  return (
    <section className="sx-reveal">
      <p className="ask"><Rich text={prompt} /></p>
      {open ? <div><Blocks blocks={blocks} /></div> : <Btn onClick={() => setOpen(true)}>Show the answer</Btn>}
    </section>
  );
}

/** The point first. The rest of a long paragraph opens on request, or always with "Full text" switched on. */
function Prose({ text }: { text: string }) {
  const { user } = useSession();
  const [open, setOpen] = useState(false);
  const { short, more } = condense(text);
  if (!more || open || user.settings.fullText) return <p><Rich text={text} tr /></p>;
  return <p><Rich text={short} tr /> <button type="button" className="sx-more" onClick={() => setOpen(true)}>More</button></p>;
}

/** Arabic that is heard when it is tapped. */
function Tap({ a, className = "", children }: { a: Arabic; className?: string; children: ReactNode }) {
  const on = useSyncExternalStore(onPlaying, nowPlaying, () => "") === keyOf(a.ar, a.who);
  if (a.silent || !canHear(a.ar, a.who)) return <span className={className}>{children}</span>;
  return <button type="button" className={`sx-tap ${className}${on ? " on" : ""}`} aria-label={`Listen: ${a.tr ?? a.ar}`} onClick={() => void say(a.ar, a.who)}>{children}</button>;
}

/** Hides the English so the reader can try first; each one opens with a tap. */
function useCover() {
  const [cover, setCover] = useState(false);
  const [seen, setSeen] = useState<Set<number>>(new Set());
  const button = <Btn kind="quiet" icon="eye" className="cover" aria-pressed={cover} onClick={() => { setCover(!cover); setSeen(new Set()); }}>{cover ? "Show meanings" : "Test me"}</Btn>;
  const wrap = (i: number, children: ReactNode) => (cover && !seen.has(i) ? <button type="button" className="sx-covered" onClick={() => setSeen(new Set([...seen, i]))} aria-label="Show the meaning"><span aria-hidden="true">{children}</span></button> : children);
  return { button, wrap };
}

type Example = Extract<Block, { type: "examples" }>["items"][number];
function Examples({ title, items }: { title?: string; items: Example[] }) {
  const { button, wrap } = useCover();
  return (
    <section className="sx-examples"><header>{title ? <h4><Rich text={title} /></h4> : <span />}{button}</header>
      {items.map((e, i) => (
        <div key={i} className="sx-example">
          <Tap a={e.arabic} className="ar-side"><Ar size="lg">{e.arabic.ar}</Ar></Tap>
          <div className="en-side">{wrap(i, <><Tr>{e.arabic.tr}</Tr><span><Rich text={e.meaning} /></span>{e.literal && <small><Rich text={/^\(/.test(e.literal) ? e.literal : `Literally: ${e.literal}`} /></small>}</>)}</div>
        </div>
      ))}
    </section>
  );
}

function Words({ title, items }: { title?: string; items: Extract<Block, { type: "words" }>["items"] }) {
  const { button, wrap } = useCover();
  return (
    <section className="sx-words"><header><h4>{title ? <Rich text={title} /> : "Words"}</h4>{button}</header>
      <div className="sx-wcards">{items.map((w, i) => (
        <div key={i} className="sx-wcard">
          <Tap a={w.arabic}><Ar size="lg" root={w.root}>{w.arabic.ar}</Ar></Tap>
          <div className="en">{wrap(i, <><b><Rich text={w.meaning} /></b><Tr>{w.arabic.tr}</Tr>{w.note && <small><Rich text={w.note} tr /></small>}</>)}</div>
        </div>
      ))}</div>
    </section>
  );
}

/** A conversation: play it through, or take one of the parts yourself. */
function Dialogue({ title, items, first }: { title?: string; items: Example[]; first: Who }) {
  const { button, wrap } = useCover();
  const [run, setRun] = useState<{ at: number; part: string | null } | null>(null);
  const mine = run && run.part === items[run.at]?.arabic.who;
  const line = useRef<HTMLDivElement>(null);
  const second = items.find((e) => e.arabic.who !== first)?.arabic.who;
  const next = () => setRun((r) => (r && r.at < items.length - 1 ? { ...r, at: r.at + 1 } : null));
  useEffect(() => {
    if (!run || mine) return;
    let live = true;
    const a = items[run.at]!.arabic;
    void say(a.ar, a.who).then((ok) => { if (live) { if (ok) next(); else setRun(null); } });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run]);
  useEffect(() => stop, []);
  useEffect(() => { if (run) line.current?.scrollIntoView({ block: "nearest" }); }, [run]);
  const start = (part: string | null) => { stop(); setRun(run ? null : { at: 0, part }); };
  return (
    <section className="sx-examples sx-dialogue"><header>{title ? <h4><Rich text={title} /></h4> : <span />}
      <span className="sx-row">{run ? <Btn icon="stop" onClick={() => start(null)}>Stop</Btn> : <><Btn icon="play" onClick={() => start(null)}>Play all</Btn><Btn icon="speaking" onClick={() => start(first)}>Say the right side</Btn>{second && <Btn icon="speaking" onClick={() => start(second)}>Say the left side</Btn>}</>}{button}</span></header>
      {items.map((e, i) => (
        <div key={i} ref={run?.at === i ? line : undefined} className={"sx-example bubble " + (e.arabic.who === first ? "a" : "b") + (run?.at === i ? " now" : "") + (run?.part && e.arabic.who === run.part ? " mine" : "")}>
          <Tap a={e.arabic}><Ar size="lg">{e.arabic.ar}</Ar></Tap>
          <div className="en-side">{wrap(i, <><Tr>{e.arabic.tr}</Tr><span><Rich text={e.meaning} /></span></>)}</div>
          {mine && run?.at === i && <Btn kind="primary" onClick={next}>I said it</Btn>}
        </div>
      ))}
    </section>
  );
}
