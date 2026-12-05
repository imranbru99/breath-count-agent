import { pageMeta } from "@/lib/seo";
import { SECONDS } from "@/lib/constants";

export const metadata = pageMeta(
  "Seconds from 2 to 8",
  "A Count Four pair stores an inhale and an exhale. Both must be whole numbers from 2 to 8.",
);

export default function SecondsPage() {
  return (
    <article className="stack">
      <p className="eyebrow">Saved pairs</p>
      <h1>Two integers, nothing else.</h1>
      <p className="lede">
        A saved pair is a name plus two seconds. Inhale is one integer. Exhale is another. Each one must be a whole number from 2 to 8.
        The desk rejects blanks, decimals, 1, 9, and any value outside that range, including values posted past the form.
      </p>
      <div className="grid-3">
        {SECONDS.map((second) => (
          <div className="card stat" key={second}>
            <strong>{second}</strong>
            <p className="small muted">Allowed second</p>
          </div>
        ))}
      </div>
      <div className="prose-count">
        <h2>The seeded pairs</h2>
        <p>
          The sample desk starts with inhale 4 and exhale 4. A second saved pair uses inhale 2 and exhale 6 and has 0 rounds.
          You can keep both. Only the pair you select is used when you mark a round.
        </p>
        <p>
          Pausing a pair hides it from new marks on your own desk. The saved seconds stay on the record until you remove the pair.
        </p>
      </div>
    </article>
  );
}
