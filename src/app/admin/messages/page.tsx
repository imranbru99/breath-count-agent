import Link from "next/link";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function MessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  await requirePermission("messages.read");
  const query = await searchParams;
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <>
      <h1>Messages</h1>
      <Flash notice={query.notice} />
      <p>Contact form rows stay on this install. Count Four does not send email.</p>
      <div className="stack">
        {messages.map((message) => (
          <article className="card" key={message.id}>
            <h2>{message.subject}</h2>
            <p className="small muted">{message.name} · {message.email}</p>
            <Link href={`/admin/messages/${message.id}`}>Open</Link>
          </article>
        ))}
        {messages.length === 0 ? <p>No messages yet.</p> : null}
      </div>
    </>
  );
}
