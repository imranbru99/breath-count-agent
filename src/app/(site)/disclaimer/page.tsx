import { CareLine } from "@/components/care-line";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Disclaimer",
  "Count Four is a count you set. Inhale and exhale are integers from 2 to 8, and a round is one inhale plus one exhale.",
);

export default function DisclaimerPage() {
  return (
    <article className="stack prose-count">
      <p className="eyebrow">Disclaimer</p>
      <h1>A count you set.</h1>
      <CareLine />
      <p>
        Count Four stores the inhale and exhale you choose, shows the current second, and files the rounds you mark.
        It does not add a hold step. Seconds outside the integers 2 through 8 are rejected.
      </p>
      <p>
        The filed count is the number of rounds marked done on a date. It is a record of those marks. roundEnabled can stop a new filing without deleting the marks.
      </p>
    </article>
  );
}
