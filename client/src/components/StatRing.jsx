// A circle that fills up. "value" out of "goal" decides how full it is.
export default function StatRing({ value, goal, label, color }) {
  const percent = Math.min(value / goal, 1);
  const offset = 377 * (1 - percent); // 377 is the length of the circle line

  return (
    <div className="stat">
      <div className="ring-box">
        <svg width="140" height="140" viewBox="0 0 140 140" aria-hidden="true">
          <circle cx="70" cy="70" r="60" fill="none" stroke="var(--tint)" strokeWidth="10" />
          <circle
            className="ring" cx="70" cy="70" r="60" fill="none" stroke={color}
            strokeWidth="10" strokeLinecap="round" strokeDashoffset={offset}
            transform="rotate(-90 70 70)"
          />
        </svg>
        <div className="ring-number serif">{value}</div>
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
