import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "ROUND_DONE",
  "ROUND_DONE files the number of rounds marked done on a day. roundEnabled can leave that filed count unchanged.",
);

export default function FilingPage() {
  return (
    <article className="stack prose-count">
      <p className="eyebrow">Filing</p>
      <h1>The filed count is a number.</h1>
      <p>
        ROUND_DONE reads the rounds marked done on a date and writes that number for each saved pair that has marks, or that already has a filing.
        A pair with 0 rounds and no earlier filing is named in the job result and left without a new row.
      </p>
      <h2>roundEnabled</h2>
      <p>
        The flag lives in settings. While it is on, the queue can file. While it is off, ROUND_DONE finishes with a skip sentence and leaves filed counts unchanged.
        Marks you already saved stay on the desk either way.
      </p>
      <h2>The same queue, two ways</h2>
      <p>
        npm run jobs processes due work from the shell. The admin button Run due jobs uses the same function. There is no second queue, no mailer, and no outside worker.
      </p>
      <h2>A CSV of the filing</h2>
      <p>
        The export is a CSV with date and round count, plus the inhale, exhale, pair name, and email so a day with more than one pair stays readable.
        A personal account downloads its own rows. Staff and admin can download every row.
      </p>
    </article>
  );
}
