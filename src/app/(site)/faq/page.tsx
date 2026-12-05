import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "FAQ",
  "Answers about the 2 to 8 range, rounds, ROUND_DONE, roundEnabled, and staff limits on Count Four.",
);

const items = [
  {
    q: "Which seconds are allowed?",
    a: "Inhale and exhale must each be a whole number from 2 to 8. Decimals, blank fields, 1, and 9 are rejected on the server.",
  },
  {
    q: "What is a round?",
    a: "A round is one inhale plus one exhale using the saved seconds. You mark it done. The ring can show the second, and the mark is the record.",
  },
  {
    q: "Is there a pause between the two counts?",
    a: "You can pause the numeral. There is no hold step in the round. After the inhale count, the next second belongs to the exhale.",
  },
  {
    q: "What does ROUND_DONE file?",
    a: "It files the number of rounds marked done on that date for each pair that has marks or an existing filing. A pair with 0 rounds and no filing stays without a new row.",
  },
  {
    q: "What does roundEnabled change?",
    a: "When the flag is off, ROUND_DONE leaves filed counts unchanged. Marks already stored remain readable.",
  },
  {
    q: "What can staff change?",
    a: "Staff can review pairs, correct marks, edit the journal, and run jobs. Staff cannot edit roles and staff cannot delete users. The server actions refuse those two requests.",
  },
  {
    q: "Where is the CSV?",
    a: "Signed-in people download date and round count from the export page. The file also includes inhale, exhale, pair name, and email.",
  },
];

export default function FaqPage() {
  return (
    <article className="stack">
      <p className="eyebrow">FAQ</p>
      <h1>Straight answers.</h1>
      <div className="stack">
        {items.map((item) => (
          <section className="card" key={item.q}>
            <h2>{item.q}</h2>
            <p>{item.a}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
