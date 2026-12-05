import { Flash } from "@/components/flash";
import { BlogForm } from "@/components/blog-form";
import { requirePermission } from "@/server/session";

export default async function NewPostPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const actor = await requirePermission("blog.write");
  const query = await searchParams;
  return (
    <>
      <h1>New post</h1>
      <Flash error={query.error} />
      <section className="card">
        <BlogForm post={{ id: "", title: "", slug: "", excerpt: "", content: "", authorName: actor.name, published: false }} />
      </section>
    </>
  );
}
