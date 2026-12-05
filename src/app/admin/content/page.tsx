import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { savePlan, saveTestimonial } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function ContentPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const [quotes, plans] = await Promise.all([
    prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  return (
    <>
      <h1>Content</h1>
      <Flash notice={query.notice} error={query.error} />
      <div className="stack">
        {quotes.map((quote) => (
          <form action={saveTestimonial} className="card stack" key={quote.id}>
            <h2>Quote</h2>
            <input type="hidden" name="id" value={quote.id} />
            <label className="field">Name<input name="name" defaultValue={quote.name} required /></label>
            <label className="field">Role<input name="role" defaultValue={quote.role} required /></label>
            <label className="field">Quote<textarea name="quote" defaultValue={quote.quote} required /></label>
            <label className="field">Sort<input name="sortOrder" type="number" min={0} max={99} defaultValue={quote.sortOrder} /></label>
            <label className="check"><span><input type="checkbox" name="published" value="yes" defaultChecked={quote.published} /> Published</span></label>
            <button className="btn" type="submit">Save quote</button>
          </form>
        ))}
        <form action={saveTestimonial} className="card stack">
          <h2>New quote</h2>
          <label className="field">Name<input name="name" required /></label>
          <label className="field">Role<input name="role" required /></label>
          <label className="field">Quote<textarea name="quote" required /></label>
          <label className="field">Sort<input name="sortOrder" type="number" min={0} max={99} defaultValue={quotes.length} /></label>
          <label className="check"><span><input type="checkbox" name="published" value="yes" defaultChecked /> Published</span></label>
          <button className="btn" type="submit">Add quote</button>
        </form>
        {plans.map((plan) => (
          <form action={savePlan} className="card stack" key={plan.id}>
            <h2>{plan.name}</h2>
            <input type="hidden" name="id" value={plan.id} />
            <label className="field">Name<input name="name" defaultValue={plan.name} required /></label>
            <label className="field">Price<input name="price" defaultValue={plan.price} required /></label>
            <label className="field">Period<input name="period" defaultValue={plan.period} required /></label>
            <label className="field">Description<textarea name="description" defaultValue={plan.description} required /></label>
            <label className="field">Features, one per line<textarea name="features" defaultValue={plan.features} required /></label>
            <label className="field">Sort<input name="sortOrder" type="number" min={0} max={99} defaultValue={plan.sortOrder} /></label>
            <label className="check"><span><input type="checkbox" name="highlighted" value="yes" defaultChecked={plan.highlighted} /> Highlighted</span></label>
            <button className="btn" type="submit">Save plan</button>
          </form>
        ))}
      </div>
    </>
  );
}
