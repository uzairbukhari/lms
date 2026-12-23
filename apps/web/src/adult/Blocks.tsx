import { useState } from "react";
import type { Arabic, Block } from "@lms/schema/adult";
import { Ar, Rich, Speak, Tr } from "./Text";
import { Btn } from "./ui";

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const LABEL = { note: "Note", pitfall: "Common mistake", anchor: "Memory anchor", key: "Key idea", beyond: "Beyond the exam" } as const;

function Word({ a, root, size }: { a: Arabic; root?: string; size?: "lg" | "xl" }) {
  return <span className="sx-word"><Ar size={size} root={root}>{a.ar}</Ar><Speak text={a.ar} /></span>;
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

/** Letters are called by name without the case ending: "bāʾ", not "bāʾun". */
export const letterName = (n: Arabic): Arabic => ({ ar: n.ar.replace(/[\u064C\u064F]$/, ""), tr: n.tr?.replace(/un?$/, "") });

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case "heading": {
      const H = b.level === 2 ? "h2" : "h3";
      return <H id={slug(b.text)}><Rich text={b.text} /></H>;
    }
    case "p": return <p><Rich text={b.text} tr /></p>;
    case "list": {
      const L = b.ordered ? "ol" : "ul";
      return <L>{b.items.map((x, i) => <li key={i}><Rich text={x} tr /></li>)}</L>;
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
    case "examples":
      return (
        <section className="sx-examples">{b.title && <h4><Rich text={b.title} /></h4>}
          {b.items.map((e, i) => (
            <div key={i} className="sx-example">
              <div className="ar-side"><Word a={e.arabic} size="lg" /></div>
              <div className="en-side"><Tr>{e.arabic.tr}</Tr><span><Rich text={e.meaning} /></span>{e.literal && <small>Literally: <Rich text={e.literal} /></small>}</div>
            </div>
          ))}
        </section>
      );
    case "words":
      return (
        <section className="sx-words">{b.title && <h4><Rich text={b.title} /></h4>}
          <div className="sx-scroll"><table className="sx-table vocab">
            <thead><tr><th className="ar-col">Arabic</th><th>Meaning</th>{b.items.some((w) => w.root) && <th>Root</th>}{b.items.some((w) => w.note) && <th>Note</th>}</tr></thead>
            <tbody>{b.items.map((w, i) => (
              <tr key={i}>
                <td className="ar-col"><Word a={w.arabic} root={w.root} size="lg" /></td>
                <td><span className="mean"><Rich text={w.meaning} /></span><Tr>{w.arabic.tr}</Tr></td>
                {b.items.some((x) => x.root) && <td className="root-col">{w.root && <Ar>{w.root.split(/\s+/).join(" ‑ ")}</Ar>}</td>}
                {b.items.some((x) => x.note) && <td className="soft"><Rich text={w.note ?? ""} tr /></td>}
              </tr>
            ))}</tbody>
          </table></div>
        </section>
      );
    case "letters":
      return (
        <section className="sx-letters">{b.title && <h4>{b.title}</h4>}
          {b.items.map((l) => { const name = letterName(l.name); return (
            <article key={l.letter + l.sound} className="sx-letter">
              <div className="glyph"><Ar size="xl" keep>{l.letter}</Ar></div>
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
            <li key={i}><Ar size="lg">{w.arabic.ar}</Ar><Tr>{w.arabic.tr}</Tr><span dir="ltr"><Rich text={w.gloss} /></span>{w.analysis && <small dir="ltr"><Rich text={w.analysis} /></small>}</li>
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
  const [open, setOpen] = useState(false);
  return (
    <section className="sx-reveal">
      <p className="ask"><Rich text={prompt} /></p>
      {open ? <div><Blocks blocks={blocks} /></div> : <Btn onClick={() => setOpen(true)}>Show the answer</Btn>}
    </section>
  );
}
