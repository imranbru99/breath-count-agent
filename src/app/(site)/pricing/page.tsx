import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { prisma } from "@/lib/db";

export const metadata = pageMeta(
  "Pricing",
  "Count Four plans for a personal desk, a staff floor, and an admin house. There is no checkout on this install.",
);

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <article className="stack">
      <p className="eyebrow">Pricing</p>
      <h1>Plans without a checkout.</h1>
      <p className="lede">
        These prices describe the seats. This install does not take a card. Write to the desk if you want a floor or house account opened by an admin.
      </p>
      <div className="grid-3">
        {plans.map((plan) => (
          <section className="card stack" key={plan.id} style={plan.highlighted ? { outline: "2px solid var(--air-deep)" } : undefined}>
            <p className="eyebrow">{plan.name}</p>
            <h2>
              {plan.price} <span className="small">{plan.period}</span>
            </h2>
            <p>{plan.description}</p>
            <ul>
              {plan.features.split("\n").filter(Boolean).map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p>
        <Link className="btn" href="/contact">Ask the desk</Link>
      </p>
    </article>
  );
}
