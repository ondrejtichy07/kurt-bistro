function Beer() {
  return (
    <section id="pivo" className="beer">
      <div className="container beer-inner">
        <div className="beer-icon" aria-hidden="true">
          <TapIcon />
        </div>
        <div>
          <span className="eyebrow beer-eyebrow">Na pivo</span>
          <h2 className="beer-title">Čepujeme Pilsner Urquell</h2>
          <p className="beer-text">Vychlazený ležák 12°. Přesně tak, jak se u dobrého jídla patří.</p>
        </div>
      </div>
    </section>
  );
}

function TapIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 22 27" fill="none" aria-hidden="true">
      <path
        d="M6 9.5h9V19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9.5Z"
        fill="currentColor"
        opacity="0.12"
      />
      <path
        d="M6 9.5h9V19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M15 11.5h1.8a2.2 2.2 0 0 1 0 4.4H15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default Beer;
