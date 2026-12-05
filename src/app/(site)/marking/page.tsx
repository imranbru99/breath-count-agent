import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Mark a round",
  "A round on Count Four is one inhale plus one exhale. The person marks the round done.",
);

export default function MarkingPage() {
  return (
    <article className="stack prose-count">
      <p className="eyebrow">Rounds</p>
      <h1>You mark the round done.</h1>
      <p>
        A round is one inhale plus one exhale using the saved seconds. The ring can walk the second for you.
        The record is the mark you file, not the animation. When both counts are finished, use Mark round done.
      </p>
      <h2>What a mark stores</h2>
      <p>
        Each mark stores the pair, the date, and an optional short note. Three marks on the 4 and 4 pair today are three rounds.
        The 2 and 6 pair can stay at zero. Removing a mark queues ROUND_DONE again so the filed count can match the marks that remain.
      </p>
      <h2>There is no third count</h2>
      <p>
        The round ends when the exhale second reaches the saved exhale. There is no hold step between inhale and exhale, and none after the exhale.
      </p>
    </article>
  );
}
