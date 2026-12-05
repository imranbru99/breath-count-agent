import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "About Count Four",
  "Count Four is a small desk for a count you set: white rings, a large second, and a filed round count.",
);

export default function AboutPage() {
  return (
    <article className="stack prose-count">
      <p className="eyebrow">About</p>
      <h1>A desk for one count.</h1>
      <p>
        Count Four was built for people who already know the two numbers they want on the ring. The product stores those numbers,
        shows the second in the middle of white rings, and keeps a plain record of rounds marked done.
      </p>
      <p>
        The install uses three roles. Admin can edit roles and delete users. Staff can review pairs, correct a mark, edit the journal, and run the queue.
        Staff cannot edit roles and staff cannot delete users. Those limits are enforced in the server actions, not only in the buttons.
      </p>
      <p>
        Count Four is published by Imran Ahmed. The public journal, pricing page, and contact form are part of the same install.
        Messages stay in the database. The app does not send email, take a card, accept an upload, or call a model.
      </p>
      <p>
        GitHub: <a href="https://github.com/imranbru99">github.com/imranbru99</a>
        <br />
        Email: <a href="mailto:me@imrandev.bd">me@imrandev.bd</a>
      </p>
    </article>
  );
}
