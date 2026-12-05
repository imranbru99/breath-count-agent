import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { pageMeta } from "@/lib/seo";
import { markOwnNotificationRead } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = pageMeta("Notices", "Filed-count notices on your Count Four desk.");

export default async function NoticesPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const notes = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 40,
  });
  return (
    <>
      <p className="eyebrow">Notices</p>
      <h1>From the queue</h1>
      <Flash notice={query.notice} />
      {notes.length === 0 ? <p>No notices yet.</p> : null}
      <div className="stack">
        {notes.map((note) => (
          <article className="card" key={note.id}>
            <h2>{note.title}</h2>
            <p>{note.body}</p>
            <p className="small muted">{note.read ? "Read" : "Unread"} · {note.createdAt.toLocaleString("en-US")}</p>
            {note.read ? null : (
              <form action={markOwnNotificationRead}>
                <input type="hidden" name="id" value={note.id} />
                <button className="btn-ghost" type="submit">Mark read</button>
              </form>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
