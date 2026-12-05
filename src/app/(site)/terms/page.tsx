import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Terms",
  "Terms for using Count Four: saved seconds from 2 to 8, round marks you make, and role limits for staff.",
);

export default function TermsPage() {
  return (
    <article className="stack prose-count">
      <p className="eyebrow">Terms</p>
      <h1>Use of the desk.</h1>
      <p>
        Count Four gives you a place to save an inhale and an exhale, mark rounds done, and read the filed count. You choose the seconds.
        Each second must be a whole number from 2 to 8. You are responsible for the marks you add.
      </p>
      <p>
        Accounts are ADMIN, STAFF, or USER. New public registrations are USER. Staff may update account details they are allowed to edit.
        Staff cannot edit roles and staff cannot delete users. Trying those actions through the server is refused.
      </p>
      <p>
        Do not attempt to read another person account unless your role allows it. Do not submit seconds outside the allowed range in the hope they will be stored. They will not.
      </p>
      <p>
        The journal and pricing pages describe the product. Pricing on this install is informational. There is no checkout. Contact messages are stored for the admin desk to read.
      </p>
    </article>
  );
}
