import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Accessibility",
  "Count Four uses text for the second, a skip link, visible focus, and a dark and light theme.",
);

export default function AccessibilityPage() {
  return (
    <article className="stack prose-count">
      <p className="eyebrow">Accessibility</p>
      <h1>The second is text.</h1>
      <p>
        The large numeral is text, not a picture of a number. A screen reader announcement names the phase and the second.
        The white rings are decorative beside that text. Focus outlines stay visible on links, fields, and buttons.
      </p>
      <p>
        A skip link moves to the main content. Pages use one h1. Forms have labels. The dark and light control updates data-theme on the document and remembers the choice in this browser.
      </p>
      <p>
        The air blue ring card keeps white rings and a white numeral in both themes so the contrast of that mark does not depend on the page background.
        If a control is hard to use, write through the contact form and include the page address.
      </p>
    </article>
  );
}
