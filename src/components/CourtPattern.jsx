function CourtPattern({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 78 36"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* doubles court boundary (78 x 36 ft, rotated) */}
      <rect
        x="0.4"
        y="0.4"
        width="77.2"
        height="35.2"
        fill="none"
        stroke="#F5EDE0"
        strokeWidth="0.3"
        opacity="0.12"
      />
      {/* singles sidelines (27 ft wide, inset 4.5 ft) */}
      <line x1="0.4" y1="4.5" x2="77.6" y2="4.5" stroke="#F5EDE0" strokeWidth="0.22" opacity="0.09" />
      <line x1="0.4" y1="31.5" x2="77.6" y2="31.5" stroke="#F5EDE0" strokeWidth="0.22" opacity="0.09" />
      {/* net (midcourt, 39 ft from each baseline) */}
      <line x1="39" y1="0.25" x2="39" y2="35.8" stroke="#E0A458" strokeWidth="0.3" opacity="0.22" />
      {/* service lines (21 ft from net) */}
      <line x1="18" y1="4.5" x2="18" y2="31.5" stroke="#F5EDE0" strokeWidth="0.22" opacity="0.09" />
      <line x1="60" y1="4.5" x2="60" y2="31.5" stroke="#F5EDE0" strokeWidth="0.22" opacity="0.09" />
      {/* center service line */}
      <line x1="18" y1="18" x2="60" y2="18" stroke="#F5EDE0" strokeWidth="0.22" opacity="0.09" />
      {/* center marks on each baseline */}
      <line x1="0.4" y1="18" x2="1.6" y2="18" stroke="#F5EDE0" strokeWidth="0.22" opacity="0.09" />
      <line x1="76.4" y1="18" x2="77.6" y2="18" stroke="#F5EDE0" strokeWidth="0.22" opacity="0.09" />
    </svg>
  );
}

export default CourtPattern;
