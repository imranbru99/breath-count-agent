"use client";

import { useEffect, useState } from "react";
import { SecondRing } from "@/components/ring";

export function SecondStage({ inhale, exhale, name }: { inhale: number; exhale: number; name: string }) {
  const [phase, setPhase] = useState<"inhale" | "exhale">("inhale");
  const [second, setSecond] = useState(1);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setPhase("inhale");
    setSecond(1);
    setRunning(false);
    setFinished(false);
  }, [inhale, exhale, name]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      const limit = phase === "inhale" ? inhale : exhale;
      if (second < limit) {
        setSecond(second + 1);
        return;
      }
      if (phase === "inhale") {
        setPhase("exhale");
        setSecond(1);
        return;
      }
      setRunning(false);
      setFinished(true);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [running, phase, second, inhale, exhale]);

  const shownPhase = finished && !running ? "exhale" : phase;
  const shown = finished && !running ? exhale : second;
  const total = shownPhase === "inhale" ? inhale : exhale;

  return (
    <div className="ring-card stack">
      <SecondRing second={shown} total={total} />
      <p className="phase">
        {shownPhase === "inhale" ? "Inhale" : "Exhale"} · {name}
      </p>
      <p className="sr-only" aria-live="polite">
        {shownPhase} second {shown} of {total}
      </p>
      {finished ? <p className="small" style={{ textAlign: "center" }}>Both counts finished. Mark the round done if you completed them.</p> : null}
      <div className="actions" style={{ justifyContent: "center" }}>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setFinished(false);
            setPhase("inhale");
            setSecond(1);
            setRunning(true);
          }}
        >
          Start count
        </button>
        <button type="button" className="btn-ghost" onClick={() => setRunning(false)} style={{ color: "white", borderColor: "white" }}>
          Pause
        </button>
      </div>
    </div>
  );
}
