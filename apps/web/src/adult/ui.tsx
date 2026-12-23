import { useEffect, useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Link } from "react-router";

const PATHS: Record<string, string> = {
  today: "M3 8.5 10 3l7 5.5V17h-4.5v-5h-5v5H3z",
  courses: "M4 4h9a3 3 0 0 1 3 3v9H7a3 3 0 0 1-3-3zM4 13a3 3 0 0 1 3-3h9",
  review: "M4 7h9v9H4zM7 7V4h9v9h-3",
  notebook: "M5 3h10v14H5zM8 7h4M8 10h4M3 6h2M3 10h2M3 14h2",
  settings: "M4 6h7M15 6h1M4 14h1M9 14h7M13 4v4M7 12v4",
  manage: "M10 4v12M4 10h12",
  search: "M9 14A5 5 0 1 0 9 4a5 5 0 0 0 0 10zM13 13l4 4",
  bookmark: "M6 3h8v14l-4-3-4 3z",
  note: "M4 4h12v8l-4 4H4zM12 16v-4h4",
  outline: "M4 5h12M4 10h8M4 15h10",
  left: "M12 4l-6 6 6 6",
  right: "M8 4l6 6-6 6",
  check: "M4 10.5l4 4 8-9",
  close: "M5 5l10 10M15 5L5 15",
  lock: "M5 9h10v8H5zM7 9V6.5a3 3 0 0 1 6 0V9",
  text: "M3 15 7 5l4 10M4.5 11.5h5M12 15l2.5-6L17 15M13 13h3",
  out: "M8 4H4v12h4M12 7l3 3-3 3M15 10H8",
  flag: "M5 17V3h9l-2 3.5L14 10H5",
};

export function Icon({ name, size = 18 }: { name: string; size?: number }) {
  return <svg className="sx-icon" width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PATHS[name] ?? ""} /></svg>;
}

export function Btn({ kind, icon, children, className = "", ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { kind?: "primary" | "quiet" | "danger"; icon?: string }) {
  return <button type="button" {...rest} className={`sx-btn ${kind ?? ""} ${className}`}>{icon && <Icon name={icon} size={16} />}{children}</button>;
}
export function BtnLink({ to, kind, children }: { to: string; kind?: "primary" | "quiet"; children: ReactNode }) {
  return <Link to={to} className={`sx-btn ${kind ?? ""}`}>{children}</Link>;
}
export const Kbd = ({ children }: { children: ReactNode }) => <kbd className="sx-kbd">{children}</kbd>;

/** The portal's progress mark: one segment per lesson or stage, filled as they are finished. */
export function Track({ parts, label }: { parts: { fill: number; open?: boolean; title?: string }[]; label: string }) {
  return (
    <div className="sx-track" role="img" aria-label={label}>
      {parts.map((p, i) => <span key={i} title={p.title} className={p.open === false ? "locked" : ""}><i style={{ width: `${Math.round(p.fill * 100)}%` }} /></span>)}
    </div>
  );
}

export function Dialog({ title, onClose, children, wide }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    if (!d.open) d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog ref={ref} className={"sx-dialog" + (wide ? " wide" : "")} aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      <div className="sx-dialog-in">
        <header><h2>{title}</h2><Btn kind="quiet" icon="close" aria-label="Close" onClick={onClose} /></header>
        {children}
      </div>
    </dialog>
  );
}

export function PageState({ error, onRetry, children }: { error?: Error; onRetry?: () => void; children?: ReactNode }) {
  if (!error) return <div className="sx-loading" role="status" aria-label="Loading"><i /><i /><i /></div>;
  return <div className="sx-empty" role="alert"><p>{error.message}</p><div className="sx-row">{children}{onRetry && <Btn onClick={onRetry}>Try again</Btn>}</div></div>;
}

export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
export const lessonPath = (course: string, lesson: string) => `/adult/courses/${course}/${lesson}`;
