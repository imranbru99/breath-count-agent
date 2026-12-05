import Link from "next/link";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  await requirePermission("blog.write");
  const query = await searchParams;
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <>
      <div className="desk-bar">
        <h1>Journal</h1>
        <Link className="btn" href="/admin/blog/new">New post</Link>
      </div>
      <Flash notice={query.notice} />
      <div className="stack">
        {posts.map((post) => (
          <article className="card" key={post.id}>
            <h2>{post.title}</h2>
            <p className="small muted">{post.published ? "Published" : "Draft"} · {post.slug}</p>
            <Link href={`/admin/blog/${post.id}`}>Edit</Link>
          </article>
        ))}
      </div>
    </>
  );
}
