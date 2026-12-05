import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Privacy",
  "Count Four stores accounts, saved pairs, round marks, and contact messages in a local SQLite file. It does not send email.",
);

export default function PrivacyPage() {
  return (
    <article className="stack prose-count">
      <p className="eyebrow">Privacy</p>
      <h1>What stays on this install.</h1>
      <p>
        Count Four keeps accounts, saved pairs, round marks, filings, notices, audit rows, journal posts, and contact messages in a SQLite database on this install.
        Passwords are stored as bcrypt hashes. The session is an HS256 JWT in an httpOnly cookie named countfour_session.
      </p>
      <p>
        The contact form writes a row. It does not send email. There is no checkout, no file upload, and no live model call. Theme choice stays in your browser under the key countfour-theme.
      </p>
      <p>
        A personal export contains your date and round count rows. Staff and admin with export access can download rows for every account. You can ask an admin to remove an account. The last active admin cannot be removed.
      </p>
      <p>
        Questions about this install go to Imran Ahmed at me@imrandev.bd.
      </p>
    </article>
  );
}
