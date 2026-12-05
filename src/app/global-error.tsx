"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Georgia, serif", background: "#e7f3fa", color: "#143044", margin: 0 }}>
        <main style={{ maxWidth: 680, margin: "4rem auto", padding: "0 1.5rem" }}>
          <p style={{ letterSpacing: "0.14em", textTransform: "uppercase", color: "#2f6f97" }}>Page paused</p>
          <h1 style={{ fontSize: "3rem", lineHeight: 0.95 }}>Count Four could not render this page.</h1>
          <p>Saved pairs and filed counts stay as they were. There is no /500 route. Try again, or open /server-error once the app responds.</p>
          {error.digest ? <p>Reference {error.digest}</p> : null}
          <button
            type="button"
            onClick={() => reset()}
            style={{ marginTop: "1rem", padding: "0.7rem 1rem", background: "#2f6f97", color: "#f7fbfe", border: 0, borderRadius: 999 }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
