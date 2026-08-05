import zahradka1 from '../assets/zahradka.jpeg';
import zahradka2 from '../assets/zahradka2.jpeg';

function Garden() {
  return (
    <section id="zahradka" className="section garden">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Zahrádka</span>
          <h2>Posezení pod pergolou</h2>
          <p>
            Venkovní zahrádka hned vedle kurtů, krytá proutěnou pergolou - stín přes den,
            posezení do večera. Ideální na pivo po zápase nebo letní večer s přáteli.
          </p>
        </div>

        <div className="garden-gallery">
          <img src={zahradka1} alt="Zastřešená pergola bistra Kurt s posezením u kurtů" />
          <img src={zahradka2} alt="Venkovní zahrádka bistra Kurt s dřevěnými lavicemi" />
        </div>
      </div>
    </section>
  );
}

export default Garden;
