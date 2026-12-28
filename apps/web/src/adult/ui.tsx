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
  play: "M6 4l10 6-10 6z",
  stop: "M6 6h8v8H6z",
  eye: "M2.5 10S5 5 10 5s7.5 5 7.5 5-2.5 5-7.5 5-7.5-5-7.5-5zM10 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  practice: "M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM10 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  progress: "M4 16V9M8 16V4M12 16v-6M16 16V7",
  reading: "M10 5.5C8 4 5.5 4 3 4.5v11c2.500-.5 5-.5 7 1 2-1.500 4.500-1.500 7-1v-11c-2.500-.5-5-.5-7 1zM10 5.500v11",
  listening: "M4 12V10a6 6 0 0 1 12 0v2M4 12h2.500v4H5a1 1 0 0 1-1-1zM16 12h-2.500v4H15a1 1 0 0 0 1-1z",
  speaking: "M10 3a2.300 2.300 0 0 1 2.300 2.300v4a2.300 2.300 0 0 1-4.600 0v-4A2.300 2.300 0 0 1 10 3zM5 9.500a5 5 0 0 0 10 0M10 14.500V17",
  vocabulary: "M3.500 5h9v8h-6l-3 2.500zM12.500 8H17v8l-2.500-2H9",
  grammar: "M4 4h5v5H4zM11 11h5v5h-5zM9 6.500h4.500V11",
  concepts: "M7.500 14.500h5M8.500 17h3M10 3a5 5 0 0 0-3 9l.5 2.500h5L13 12a5 5 0 0 0-3-9z",
  applied: "M4 16l1-4 8-8 3 3-8 8zM11.500 5.500l3 3",
  flag: "M5 17V3h9l-2 3.5L14 10H5",
  loop: "M5 8a5 5 0 0 1 9-2l1.500 2M15.500 4v4h-4M15 12a5 5 0 0 1-9 2l-1.500-2M4.500 16v-4h4",
  pause: "M7 5v10M13 5v10",
  hint: "M7.500 14.500h5M8.500 17h3M10 3a5 5 0 0 0-3 9l.5 2.500h5L13 12a5 5 0 0 0-3-9z",
  spot: "M10 17s-5.500-4.600-5.500-9a5.500 5.500 0 0 1 11 0c0 4.400-5.500 9-5.500 9zM10 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  more: "M5 8l5 5 5-5",
  cards: "M4 6h9v11H4zM7 6V3h9v11h-3",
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
