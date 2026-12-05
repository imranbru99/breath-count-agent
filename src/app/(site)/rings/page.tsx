import { SecondRing } from "@/components/ring";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "White rings",
  "Count Four draws white rings on air blue and places one large second numeral in the middle.",
);

export default function RingsPage() {
  return (
    <article className="stack">
      <p className="eyebrow">Rings</p>
      <h1>White rings, one numeral.</h1>
      <p className="lede">
        The desk draws three white rings on an air blue field. The outer rings stay still. The inner ring fills as the second advances.
        The numeral in the middle is the second you are on, not a score and not a total of rounds.
      </p>
      <div className="grid-2">
        <div className="ring-card">
          <SecondRing second={1} total={4} />
          <p className="phase">Second 1</p>
        </div>
        <div className="ring-card">
          <SecondRing second={4} total={4} />
          <p className="phase">Second 4</p>
        </div>
      </div>
      <div className="prose-count">
        <h2>What the ring does</h2>
        <p>
          Start a count and the numeral moves from 1 through the saved inhale, then from 1 through the saved exhale.
          Pause leaves the numeral where it is. The rings do not add another phase after the exhale.
        </p>
        <p>
          The same mark appears on the public home, on the desk, and in the app icon: air blue, white rings, and a large 4.
          Dark and light change the page around the card. The card itself stays air blue so the white rings keep their contrast.
        </p>
      </div>
    </article>
  );
}
