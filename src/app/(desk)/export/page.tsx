import { pageMeta } from "@/lib/seo";
import { requireUser } from "@/server/session";

export const metadata = pageMeta("Export", "Download a CSV of date and round count from Count Four.");

export default async function ExportPage() {
  const user = await requireUser();
  return (
    <>
      <p className="eyebrow">Export</p>
      <h1>Date and round count.</h1>
      <p className="lede">
        The CSV columns start with date and round_count, then inhale, exhale, pair, and email.
        {user.role === "USER"
          ? " This account downloads its own filings."
          : " This account can download every filing."}
      </p>
      <p>
        <a className="btn" href="/api/rounds/export">Download CSV</a>
      </p>
    </>
  );
}
