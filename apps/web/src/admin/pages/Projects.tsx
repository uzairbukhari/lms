import { Card, EmptyState, ErrorNote, PageHeader, Skeleton, useLoad } from "../ui";

type Data = { projects: { id: string; name: string; title: string; made: string; learnt: string; hasPhoto: boolean; createdAt: string }[] };

/** Projects the children have made in the project studio. */
export function Projects() {
  const { data, error, loading } = useLoad<Data>("/api/admin/projects");
  return (
    <>
      <PageHeader title="Projects" description="What the girls have made, in their own words, with photos." />
      <ErrorNote error={error} />
      {loading ? <Skeleton rows={4} /> : !data?.projects.length ? <EmptyState title="No projects yet" /> : data.projects.map((p) => (
        <Card key={p.id}>
          <h3>{p.title} <span className="a-faint">· {p.name} · {p.createdAt.slice(0, 10)}</span></h3>
          {p.hasPhoto && <img src={`/api/admin/projects/${p.id}/photo`} alt={`Photo of ${p.title}`} style={{ maxWidth: "100%", maxHeight: 360, borderRadius: 12 }} loading="lazy" />}
          {p.made && <p><b>Made:</b> {p.made}</p>}
          {p.learnt && <p><b>Learnt:</b> {p.learnt}</p>}
        </Card>
      ))}
    </>
  );
}
