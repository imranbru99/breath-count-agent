import { notFound } from "next/navigation";
import { BlogForm } from "@/components/blog-form";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { deletePost } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  await requirePermission("blog.write");
  const { id } = await params;
  const query = await searchParams;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <>
      <h1>Edit post</h1>
      <Flash notice={query.notice} error={query.error} />
      <section className="card">
        <BlogForm post={post} />
      </section>
      <form action={deletePost} className="card stack">
        <input type="hidden" name="id" value={post.id} />
        <label className="check">
          <span>
            <input type="checkbox" name="confirm" value="yes" required /> Confirm removal of this post
          </span>
        </label>
        <button className="btn-bad" type="submit">Delete post</button>
      </form>
    </>
  );
}
