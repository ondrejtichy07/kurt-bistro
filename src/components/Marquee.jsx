const REPEAT = Array.from({ length: 10 });

function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        <MarqueeGroup />
        <MarqueeGroup aria-hidden="true" />
      </div>
    </div>
  );
}

function MarqueeGroup(props) {
  return (
    <div className="marquee-group" {...props}>
      {REPEAT.map((_, i) => (
        <span className="marquee-item" key={i}>
          Otevíráme brzy <span aria-hidden="true"></span>
        </span>
      ))}
    </div>
  );
}

export default Marquee;
