import { Flash } from "@/components/flash";
import { pageMeta } from "@/lib/seo";
import { publicBrand } from "@/lib/settings";
import { contactAction } from "@/server/auth-actions";

export const metadata = pageMeta(
  "Contact",
  "Write to Count Four. Messages are stored on this install. The app does not send email.",
);

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const query = await searchParams;
  const brand = await publicBrand().catch(() => ({ companyName: "Count Four", supportEmail: "desk@countfour.test" }));
  return (
    <article className="stack">
      <p className="eyebrow">Contact</p>
      <h1>Write to the desk.</h1>
      <Flash notice={query.notice} error={query.error} />
      <p className="lede">
        {brand.companyName} stores this form in the database. It does not send email. The product desk address on this install is {brand.supportEmail}.
      </p>
      <form action={contactAction} className="card stack">
        <label className="field">
          Name
          <input name="name" required minLength={2} maxLength={80} autoComplete="name" />
        </label>
        <label className="field">
          Email
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label className="field">
          Subject
          <input name="subject" required minLength={3} maxLength={120} />
        </label>
        <label className="field">
          Message
          <textarea name="message" required minLength={10} maxLength={4000} />
        </label>
        <button className="btn" type="submit">Store message</button>
      </form>
      <section className="card">
        <h2>Publisher</h2>
        <p>Imran Ahmed</p>
        <p>
          Email: <a href="mailto:me@imrandev.bd">me@imrandev.bd</a>
          <br />
          GitHub: <a href="https://github.com/imranbru99">https://github.com/imranbru99</a>
        </p>
      </section>
    </article>
  );
}
