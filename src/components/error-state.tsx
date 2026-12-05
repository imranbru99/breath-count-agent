"use client";

export function ErrorState({ digest, reset }: { digest?: string; reset: () => void }) {
  return (
    <main id="main" className="site-wrap stack" style={{ paddingTop: "3rem" }}>
      <p className="eyebrow">Page paused</p>
      <h1>Count Four could not render this view.</h1>
      <p className="lede">Saved pairs and filed counts stay as they were. There is no /500 route. Try again, or open the server-error page once the app responds.</p>
      {digest ? <p className="small muted">Reference {digest}</p> : null}
      <div className="actions">
        <button className="btn" type="button" onClick={() => reset()}>Try again</button>
        <a className="btn-ghost" href="/server-error">Server error page</a>
      </div>
    </main>
  );
}
