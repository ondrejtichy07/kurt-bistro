import LogoBadge from './LogoBadge.jsx';
import CourtPattern from './CourtPattern.jsx';
import { MAPS_URL } from '../data/social.js';
import pizzaPhoto from '../assets/food/pizza-margherita.png';

function Hero() {
  return (
    <section id="top" className="hero">
      <CourtPattern className="hero-court" />
      <img src={pizzaPhoto} alt="" aria-hidden="true" className="hero-decor hero-decor-pizza" />
      <div className="container hero-inner">
        <span className="hero-ribbon">Otevíráme brzy · Svinaře</span>
        <h1 className="sr-only">Kurt — bistro u tenisových kurtů</h1>
        <LogoBadge size={260} />
        <p className="hero-tagline">Pizza · Langoše · Smash burgery</p>
        <p className="hero-sub">
          Nové street-food bistro přímo u tenisových kurtů ve Svinařích. Pec, plotna a gril
          a k tomu vychlazený Pilsner Urquell.
        </p>
        <div className="hero-cta">
          <a href="#menu" className="btn btn-primary btn-hero">
            Zobrazit menu
          </a>
          <a href={MAPS_URL} target="_blank" rel="noreferrer" className="btn btn-outline btn-hero">
            Kudy k nám
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
