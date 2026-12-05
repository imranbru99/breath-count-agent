import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { deleteMessage } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function MessagePage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("messages.read");
  const { id } = await params;
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <>
      <p className="eyebrow">{message.email}</p>
      <h1>{message.subject}</h1>
      <article className="card stack">
        <p>{message.name}</p>
        <p>{message.message}</p>
        <p className="small muted">{message.createdAt.toLocaleString("en-US")}</p>
      </article>
      <form action={deleteMessage}>
        <input type="hidden" name="id" value={message.id} />
        <button className="btn-bad" type="submit">Remove message</button>
      </form>
    </>
  );
}
