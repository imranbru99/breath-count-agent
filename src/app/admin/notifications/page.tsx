import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { markAnyNotificationRead } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function AdminNoticesPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  await requirePermission("notifications.read");
  const query = await searchParams;
  const notes = await prisma.notification.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
    take: 80,
  });
  return (
    <>
      <h1>Notices</h1>
      <Flash notice={query.notice} />
      <div className="stack">
        {notes.map((note) => (
          <article className="card" key={note.id}>
            <h2>{note.title}</h2>
            <p>{note.body}</p>
            <p className="small muted">{note.user.email} · {note.read ? "Read" : "Unread"}</p>
            {note.read ? null : (
              <form action={markAnyNotificationRead}>
                <input type="hidden" name="id" value={note.id} />
                <button className="btn-ghost" type="submit">Mark read</button>
              </form>
            )}
          </article>
        ))}
        {notes.length === 0 ? <p>No notices yet.</p> : null}
      </div>
    </>
  );
}
