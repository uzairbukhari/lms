import "../anim/fx.css";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { api } from "../api";

type Project = { id: string; title: string; made: string; learnt: string; hasPhoto: boolean; createdAt: string };

/** Shrink a photo to at most 1600 px and re-save it as JPEG so it uploads fast on any connection. */
async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * scale); canvas.height = Math.round(bmp.height * scale);
  canvas.getContext("2d")?.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  return await new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("no image"))), "image/jpeg", 0.85));
}

/** Project studio: keep what I made, what I learnt and a photo of it. */
export function Projects() {
  const [items, setItems] = useState<Project[] | null>(null);
  const [title, setTitle] = useState(""); const [made, setMade] = useState(""); const [learnt, setLearnt] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [busy, setBusy] = useState(false); const [note, setNote] = useState("");
  const load = () => api<{ projects: Project[] }>("/api/projects").then((r) => setItems(r.projects)).catch(() => setItems([]));
  useEffect(() => { void load(); }, []);

  async function save() {
    if (!title.trim()) { setNote("Give your project a name first."); return; }
    setBusy(true); setNote("");
    try {
      const { id } = await api<{ id: string }>("/api/projects", { body: { title, made, learnt } });
      if (photo) {
        const blob = await shrink(photo);
        const res = await fetch(`/api/projects/${id}/photo`, { method: "PUT", body: blob, headers: { "Content-Type": "image/jpeg" }, credentials: "same-origin" });
        if (!res.ok) setNote("Saved, but the photo did not upload. You can try again later.");
      }
      setTitle(""); setMade(""); setLearnt(""); setPhoto(null);
      await load();
    } catch (e) { setNote(e instanceof Error ? e.message : "Could not save."); }
    setBusy(false);
  }
  async function remove(id: string) { try { await api(`/api/projects/${id}`, { method: "DELETE" }); await load(); } catch { /* ignore */ } }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-5 p-5">
      <Link to="/" className="btn !min-h-12 self-start">← Home</Link>
      <h1 className="font-display text-4xl font-bold">My projects</h1>
      <section className="card flex flex-col gap-3 p-4" aria-label="New project">
        <h2 className="text-2xl font-bold">Add a project</h2>
        <input className="input text-xl" aria-label="Project name" placeholder="Name of my project" maxLength={80} value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea className="input text-lg" aria-label="What I made" placeholder="What I made or did" rows={3} maxLength={600} value={made} onChange={(e) => setMade(e.target.value)} />
        <textarea className="input text-lg" aria-label="What I learnt" placeholder="What I learnt" rows={3} maxLength={600} value={learnt} onChange={(e) => setLearnt(e.target.value)} />
        <label className="btn !min-h-14 cursor-pointer self-start">📷 {photo ? "Photo chosen" : "Add a photo"}
          <input type="file" accept="image/*" capture="environment" className="sr-only" onChange={(e) => setPhoto(e.target.files?.[0] ?? null)} />
        </label>
        <button type="button" className="btn btn-primary !min-h-14 self-start text-xl" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save my project"}</button>
        {note && <p role="status" className="text-muted">{note}</p>}
      </section>
      {items === null ? <p>Loading…</p> : items.length === 0 ? <p className="text-muted">No projects yet. Make something and show it here!</p> : items.map((p) => (
        <article key={p.id} className="card fx-rise flex flex-col gap-2 p-4">
          <h2 className="text-2xl font-bold">{p.title}</h2>
          {p.hasPhoto && <img src={`/api/projects/${p.id}/photo`} alt={`Photo of ${p.title}`} className="max-h-96 w-full rounded-2xl object-contain" loading="lazy" />}
          {p.made && <p><b>What I made:</b> {p.made}</p>}
          {p.learnt && <p><b>What I learnt:</b> {p.learnt}</p>}
          <button type="button" className="btn !min-h-12 self-start" onClick={() => remove(p.id)}>Delete</button>
        </article>
      ))}
    </main>
  );
}
