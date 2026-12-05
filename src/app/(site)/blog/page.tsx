import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { prisma } from "@/lib/db";

export const metadata = pageMeta(
  "Journal",
  "Notes from Count Four on saved pairs, the second in the ring, rounds, and the ROUND_DONE filing.",
);

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return (
    <article className="stack">
      <p className="eyebrow">Journal</p>
      <h1>Notes on the count.</h1>
      <p className="lede">Essays from the desk about pairs, rounds, the ring, and how a day gets filed. Each post is stored in this install.</p>
      <div className="stack">
        {posts.map((post) => (
          <article className="card" key={post.id}>
            <p className="small muted">
              {post.authorName} · {post.publishedAt.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </p>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <Link href={`/blog/${post.slug}`}>Read the post</Link>
          </article>
        ))}
      </div>
    </article>
  );
}
