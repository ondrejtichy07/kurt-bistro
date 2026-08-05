function LogoBadge({ size = 340 }) {
  return (
    <svg
      className="court-badge"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label="Kurt"
    >
      <circle cx="50" cy="50" r="46" className="court-badge-ball" />
      <path className="court-badge-seam" d="M 13,24 Q 50,8 87,24" fill="none" />
      <path className="court-badge-seam" d="M 13,76 Q 50,92 87,76" fill="none" />
      <circle cx="50" cy="50" r="46" className="court-badge-border" />
      <text x="50" y="59" textAnchor="middle" className="court-badge-word">
        KURT
      </text>
    </svg>
  );
}

export default LogoBadge;
