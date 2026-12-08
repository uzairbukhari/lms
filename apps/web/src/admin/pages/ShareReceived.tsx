import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Button, Card, EmptyState, PageHeader, useFeedback } from "../ui";

/**
 * Where "Share to LA Admin" lands. The service worker keeps what was shared in a cache; a lesson (JSON or text) goes to the
 * import screen, pictures and sounds go to the media library.
 */
export function ShareReceived() {
  const nav = useNavigate();
  const { toast } = useFeedback();
  const [state, setState] = useState<"reading" | "empty" | "uploading">("reading");
  useEffect(() => {
    void (async () => {
      const cache = await caches.open("lms-share");
      const keys = await cache.keys();
      const files: File[] = [];
      let text = "";
      let shared = "";
      for (const k of keys) {
        const res = await cache.match(k);
        if (!res) continue;
        const name = decodeURIComponent(k.url.split("/").pop() ?? "file");
        const blob = await res.blob();
        if (name === "text") shared += await blob.text();
        else if (blob.type === "application/json" || name.endsWith(".json") || blob.type.startsWith("text/")) text += await blob.text();
        else files.push(new File([blob], name, { type: blob.type }));
        await cache.delete(k);
      }
      const pick = text.trim() ? text : files.length === 0 ? shared : "";
      if (pick.trim()) { nav("/admin/lessons/import", { replace: true, state: { prefill: pick } }); return; }
      if (files.length) {
        setState("uploading");
        let ok = 0;
        for (const f of files) {
          const form = new FormData(); form.set("file", f);
          const res = await fetch("/api/admin/assets", { method: "POST", body: form }).catch(() => null);
          if (res?.ok) ok++;
        }
        toast(ok === files.length ? `Added ${ok} file${ok === 1 ? "" : "s"} to the media library.` : `Added ${ok} of ${files.length} files. Check the formats (png, jpg, webp, gif, svg, mp3).`, ok !== files.length);
        nav("/admin/media", { replace: true });
        return;
      }
      setState("empty");
    })();
  }, [nav, toast]);
  return (
    <>
      <PageHeader title="Shared with LA Admin" />
      <Card>{state === "empty" ? <EmptyState title="Nothing came through" action={<Button onClick={() => nav("/admin/lessons/import")}>Import a lesson</Button>}>Share a lesson file or a picture from another app.</EmptyState> : <p role="status">{state === "uploading" ? "Adding to the media library…" : "Reading what you shared…"}</p>}</Card>
    </>
  );
}
