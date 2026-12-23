import { useState } from "react";
import { api } from "../../api";
import { Badge, Button, Card, EmptyState, ErrorNote, Field, Modal, PageHeader, RowMenu, Skeleton, ago, useFeedback, useLoad } from "../ui";

type Adult = { id: string; username: string; displayName: string; canManage: boolean; isActive: boolean; lastDay: string | null };
type Credentials = { displayName: string; username: string; password: string };

/** Accounts for the separate adult portal at /adult. They share nothing with the children's accounts. */
export function Adults() {
  const list = useLoad<{ adults: Adult[] }>("/api/admin/adults");
  const { toast, confirm } = useFeedback();
  const [adding, setAdding] = useState(false);
  const [creds, setCreds] = useState<Credentials | null>(null);
  const run = async (f: () => Promise<unknown>, done?: string) => {
    try { await f(); if (done) toast(done); await list.reload(); } catch (e) { toast(e instanceof Error ? e.message : "That did not work.", true); }
  };
  const patch = (a: Adult, body: object) => run(() => api(`/api/admin/adults/${a.id}`, { method: "PATCH", body }), "Saved.");
  const adults = list.data?.adults ?? [];
  return (
    <>
      <PageHeader title="Adult learners" description="Accounts for the study portal at /adult. Each person has their own progress, notes and reviews. The children's accounts are not involved." actions={<Button variant="primary" icon="plus" onClick={() => setAdding(true)}>Add adult</Button>} />
      <ErrorNote error={list.error} />
      {list.loading && !list.data ? <Skeleton /> : adults.length === 0 ? <EmptyState title="No adult accounts yet">Add one for each adult. The password is shown once, and they can change it in the portal.</EmptyState> : (
        <Card flush><div className="a-table-wrap"><table className="a-table">
          <thead><tr><th>Name</th><th>Last studied</th><th>Courses</th><th>Status</th><th /></tr></thead>
          <tbody>{adults.map((a) => (
            <tr key={a.id}>
              <td><div className="a-cell-title">{a.displayName}</div><div className="a-cell-sub">{a.username}</div></td>
              <td>{a.lastDay ? ago(a.lastDay) : "Not yet"}</td>
              <td>{a.canManage ? "Can add and edit" : "Can study"}</td>
              <td>{a.isActive ? <Badge tone="green">Active</Badge> : <Badge>Switched off</Badge>}</td>
              <td className="actions"><RowMenu items={[
                { label: "Reset password", onClick: () => void run(async () => setCreds((await api<{ credentials: Credentials }>(`/api/admin/adults/${a.id}/reset-password`, { method: "POST" })).credentials)) },
                { label: a.canManage ? "Stop them editing courses" : "Let them add and edit courses", onClick: () => void patch(a, { canManage: !a.canManage }) },
                { label: a.isActive ? "Switch off" : "Switch on", onClick: () => void patch(a, { isActive: !a.isActive }) },
                { label: "Delete", danger: true, onClick: () => void confirm({ title: `Delete ${a.displayName}?`, message: "Their progress, notes, bookmarks and review history are deleted too. This cannot be undone.", confirmLabel: "Delete", danger: true }).then((ok) => { if (ok) void run(() => api(`/api/admin/adults/${a.id}`, { method: "DELETE" }), "Deleted."); }) },
              ]} /></td>
            </tr>
          ))}</tbody>
        </table></div></Card>
      )}
      {adding && <AddAdult onClose={() => setAdding(false)} onDone={(c) => { setAdding(false); setCreds(c); void list.reload(); }} />}
      {creds && (
        <Modal title={`Sign-in for ${creds.displayName}`} onClose={() => setCreds(null)} footer={<><Button onClick={() => void navigator.clipboard.writeText(`${window.location.origin}/adult\nUsername: ${creds.username}\nPassword: ${creds.password}`).then(() => toast("Copied."))}>Copy</Button><Button variant="primary" onClick={() => setCreds(null)}>Done</Button></>}>
          <p>Write this down now: the password is not shown again.</p>
          <p>Address: <strong>{window.location.origin}/adult</strong><br />Username: <strong>{creds.username}</strong><br />Password: <strong>{creds.password}</strong></p>
        </Modal>
      )}
    </>
  );
}

function AddAdult({ onClose, onDone }: { onClose: () => void; onDone: (c: Credentials) => void }) {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [canManage, setCanManage] = useState(true);
  const [error, setError] = useState("");
  async function save() {
    setError("");
    try { onDone((await api<{ credentials: Credentials }>("/api/admin/adults", { body: { displayName: name, username, canManage, ...(password ? { password } : {}) } })).credentials); } catch (e) { setError(e instanceof Error ? e.message : "Could not add the account."); }
  }
  return (
    <Modal title="Add adult" onClose={onClose} footer={<><Button onClick={onClose}>Cancel</Button><Button variant="primary" disabled={!name.trim() || !username.trim()} onClick={() => void save()}>Add</Button></>}>
      <ErrorNote error={error} />
      <Field label="Name"><input className="a-input" value={name} onChange={(e) => setName(e.target.value)} /></Field>
      <Field label="Username"><input className="a-input" autoCapitalize="none" value={username} onChange={(e) => setUsername(e.target.value.toLowerCase())} /></Field>
      <Field label="Password" help="Leave empty and one is made for you."><input className="a-input" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
      <label className="a-row"><input type="checkbox" checked={canManage} onChange={(e) => setCanManage(e.target.checked)} /> Can add and edit courses</label>
    </Modal>
  );
}
