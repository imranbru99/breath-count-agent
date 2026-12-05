import Link from "next/link";
import { SecondRing } from "@/components/ring";
import { pageMeta } from "@/lib/seo";
import { prisma } from "@/lib/db";

export const metadata = pageMeta(
  "A large second",
  "Count Four puts one second in the middle of white rings. Save an inhale and an exhale from 2 to 8, mark a round done, and file the count.",
);

export default async function HomePage() {
  const quotes = await prisma.testimonial.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
  });
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
    take: 3,
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Count Four",
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Web",
    description: "A desk for a count you set. Inhale and exhale seconds are integers from 2 to 8. A round is one inhale plus one exhale.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <article className="stack">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero">
        <div className="stack">
          <p className="eyebrow">Air blue · white rings</p>
          <h1>The second stays large.</h1>
          <p className="lede">
            Count Four is a desk for a count you set. Save two whole numbers, an inhale and an exhale, each from 2 to 8.
            A round is one inhale plus one exhale using those seconds. You mark the round done. ROUND_DONE files how many rounds were marked today.
          </p>
          <div className="actions">
            <Link className="btn" href="/register">Open a desk</Link>
            <Link className="btn-ghost" href="/how-it-works">See the count</Link>
          </div>
        </div>
        <div className="ring-card">
          <SecondRing second={4} total={4} />
          <p className="phase">Second 4 of inhale 4</p>
        </div>
      </section>
      <section className="grid-3">
        <div className="card">
          <h2>2 to 8</h2>
          <p>Inhale and exhale are integers only. 1, 9, and decimals are rejected. There is no third step.</p>
        </div>
        <div className="card">
          <h2>One round</h2>
          <p>One inhale plus one exhale, using the saved seconds, is one round. You decide when it is marked done.</p>
        </div>
        <div className="card">
          <h2>Filed count</h2>
          <p>ROUND_DONE writes the number of rounds marked done that day. The flag roundEnabled can leave that number unchanged.</p>
        </div>
      </section>
      <section className="stack">
        <h2>From the desk</h2>
        <div className="grid-3">
          {quotes.map((quote) => (
            <blockquote className="card" key={quote.id}>
              <p>{quote.quote}</p>
              <p className="small muted">{quote.name} · {quote.role}</p>
            </blockquote>
          ))}
        </div>
      </section>
      <section className="stack">
        <h2>Journal</h2>
        <div className="grid-3">
          {posts.map((post) => (
            <article className="card" key={post.id}>
              <h3>{post.title}</h3>
              <p className="small">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`}>Read</Link>
            </article>
          ))}
        </div>
      </section>
    </article>
  );
}
