import storefront from '../assets/storefront.png';
import langosPhoto from '../assets/food/langos.png';
import { ADDRESS_LINE } from '../data/social.js';

function About() {
  return (
    <section id="o-nas" className="section about">
      <img src={langosPhoto} alt="" aria-hidden="true" className="about-decor" />
      <div className="container about-inner">
        <div className="about-photo">
          <img src={storefront} alt="Budova bistra Kurt hned vedle tenisových kurtů ve Svinařích" />
        </div>
        <div className="about-text">
          <span className="eyebrow">O nás</span>
          <h2>Odkud jsme přišli</h2>
          <p>
            Kurt vzniká v srdci Svinařích, hned vedle antukových tenisových kurtů, ve staré
            dřevěné budově, která desítky let sloužila hráčům jako zázemí. My jí dáváme nový
            život, vůni pizzy, čerstvě smažených langošů a šťavnatých smash burgerů.
          </p>
          <p>
            Jméno Kurt je narážka na kurty, u kterých stojíme a na to, že tu budeme jako doma.
            Zastavte se po zápase, na procházce, nebo si k nám prostě zajděte na dobré jídlo.
          </p>
          <div className="about-address">
            <AddressIcon />
            <span>{ADDRESS_LINE}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function AddressIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="9.5" r="2.4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export default About;
