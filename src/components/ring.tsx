export function SecondRing({ second, total }: { second: number; total: number }) {
  const safeTotal = Math.max(1, total || 1);
  const safeSecond = Math.max(0, second);
  const radius = 70;
  const length = 2 * Math.PI * radius;
  const dash = `${Math.min(1, safeSecond / safeTotal) * length} ${length}`;
  return (
    <div className="ring-stage">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <circle className="ring-line" cx="100" cy="100" r="96" strokeWidth="2" opacity="0.45" />
        <circle className="ring-line" cx="100" cy="100" r="84" strokeWidth="3" opacity="0.75" />
        <circle
          className="ring-line"
          cx="100"
          cy="100"
          r={radius}
          strokeWidth="5"
          strokeDasharray={dash}
          strokeLinecap="round"
          transform="rotate(-90 100 100)"
        />
      </svg>
      <div className="ring-numeral">{safeSecond}</div>
    </div>
  );
}
