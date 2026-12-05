import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "How Count Four works",
  "Save a pair, watch the second, mark the round, and let ROUND_DONE file the count for that day.",
);

const steps = [
  {
    title: "Save the pair",
    body: "Name the pair and choose inhale and exhale. Both must be whole numbers from 2 to 8. The server rejects anything else.",
  },
  {
    title: "Watch the second",
    body: "The large numeral counts the inhale, then the exhale. Pause if you want the numeral to stay put. There is no hold step.",
  },
  {
    title: "Mark the round",
    body: "A round is one inhale plus one exhale. Press Mark round done when you have finished both counts. The mark is yours to add or remove.",
  },
  {
    title: "File the day",
    body: "ROUND_DONE writes the number of rounds marked done that day. If roundEnabled is off, the filed count stays as it was.",
  },
];

export default function HowPage() {
  return (
    <article className="stack">
      <p className="eyebrow">How it works</p>
      <h1>Four steps, two counts.</h1>
      <p className="lede">Count Four does not plan a session for you. It stores the seconds you chose, shows the current second, and files the rounds you mark.</p>
      <ol className="grid-2" style={{ padding: 0, listStyle: "none" }}>
        {steps.map((step, index) => (
          <li className="card" key={step.title}>
            <p className="eyebrow">Step {index + 1}</p>
            <h2>{step.title}</h2>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
    </article>
  );
}
