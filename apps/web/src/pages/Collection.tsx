import "../anim/fx.css";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { api } from "../api";
import type { CollectionBook } from "../lib/topic";
import { SUBJECT_LOOK } from "./StudentHome";

const longDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long" });

/** The Collection book: a keepsake for every topic part she has Mastered. Nothing here compares children. */
export function Collection() {
  const [book, setBook] = useState<CollectionBook | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { api<CollectionBook>("/api/collection").then(setBook).catch(() => setFailed(true)); }, []);
  const subjects = [...new Set(book?.collected.map((c) => c.subject) ?? [])];
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 px-4 py-8 sm:px-8">
      <header className="fx-drop flex items-center gap-4">
        <Link to="/" aria-label="Back" className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-line bg-surface text-2xl">←</Link>
        <div>
          <h1 className="font-display text-4xl font-extrabold">My collection</h1>
          <p className="text-lg text-muted">{book ? `${book.counts.mastered} ${book.counts.mastered === 1 ? "keepsake" : "keepsakes"}. You win one each time you Master a part.` : "Loading…"}</p>
        </div>
      </header>
      {failed && <p role="alert" className="text-xl">We couldn't open your collection. Please try again.</p>}
      {book && book.collected.length === 0 && (
        <section className="card flex flex-col gap-2 p-6 text-lg">
          <p className="font-bold">Your book is waiting for its first keepsake.</p>
          <p>Do the quiz for a part well, then answer it well again a week later. That's how you Master it.</p>
        </section>
      )}
      {subjects.map((subject) => (
        <section key={subject} aria-label={SUBJECT_LOOK[subject]?.label ?? subject} className="flex flex-col gap-3">
          <h2 className="font-display text-2xl font-bold">{SUBJECT_LOOK[subject]?.label ?? subject}</h2>
          <ul className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(180px,1fr))]">
            {book!.collected.filter((c) => c.subject === subject).map((c) => (
              <li key={`${c.lessonId}:${c.subId}`} className={"card fx-pop relative flex flex-col items-center gap-2 p-4 text-center" + (c.isNew ? " m-glow" : "")}>
                {c.isNew && <span className="absolute right-2 top-2 rounded-full bg-accent px-2 py-0.5 text-xs font-extrabold text-white">New!</span>}
                <span aria-hidden="true" className="text-6xl">{c.emoji}</span>
                <b className="font-display text-lg leading-tight">{c.title}</b>
                <span className="text-sm text-muted">{c.topicTitle}</span>
                <span className="text-sm font-bold text-muted">Mastered {longDate(c.masteredAt)}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {book && book.almost.length > 0 && (
        <section aria-label="Nearly there" className="flex flex-col gap-3">
          <h2 className="font-display text-2xl font-bold">Nearly there</h2>
          <p className="text-lg text-muted">You know these well. Do their quiz again from the date shown to win the keepsake.</p>
          <ul className="grid gap-3 [grid-template-columns:repeat(auto-fill,minmax(220px,1fr))]">
            {book.almost.map((a) => (
              <li key={`${a.lessonId}:${a.subId}`} className="card fx-slide-l flex items-center gap-3 p-3" style={{ borderStyle: "dashed" }}>
                <span aria-hidden="true" className="text-4xl" style={{ filter: "grayscale(1)", opacity: 0.55 }}>{a.emoji}</span>
                <span className="flex flex-col"><b className="leading-tight">{a.title}</b><small className="text-muted">from {longDate(a.readyOn)}</small></span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
