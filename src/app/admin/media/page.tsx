import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { deleteMedia, saveMedia } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function MediaPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const assets = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <>
      <h1>Media register</h1>
      <p>Paths are recorded. This desk does not accept a file upload.</p>
      <Flash notice={query.notice} error={query.error} />
      <form action={saveMedia} className="card stack">
        <h2>Add a path</h2>
        <label className="field">Name<input name="name" required /></label>
        <label className="field">Path<input name="path" required placeholder="/mark/ring.svg" /></label>
        <label className="field">MIME<input name="mime" required defaultValue="image/svg+xml" /></label>
        <label className="field">Note<input name="note" maxLength={240} /></label>
        <button className="btn" type="submit">Save path</button>
      </form>
      <div className="stack">
        {assets.map((asset) => (
          <article className="card" key={asset.id}>
            <h2>{asset.name}</h2>
            <p>{asset.path}</p>
            <p className="small muted">{asset.mime} · {asset.note}</p>
            <form action={deleteMedia}>
              <input type="hidden" name="id" value={asset.id} />
              <button className="btn-ghost" type="submit">Remove</button>
            </form>
          </article>
        ))}
      </div>
    </>
  );
}
