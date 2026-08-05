import { pizzas, langose, burgery } from '../data/menu.js';
import burgerPhoto from '../assets/food/smash-burger.png';

const groups = [
  { id: 'pizza', icon: '🍕', title: 'Pizza z pece', items: pizzas },
  { id: 'langose', icon: '🫓', title: 'Langoše', items: langose },
  { id: 'burgery', icon: '🍔', title: 'Slider burgery (smash)', items: burgery },
];

function MenuSection() {
  return (
    <section id="menu" className="section menu">
      <img src={burgerPhoto} alt="" aria-hidden="true" className="menu-decor" />
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Menu</span>
          <h2>Co u nás dostanete</h2>
          <p>Jednoduchá nabídka, poctivé suroviny. Tři pizzy, tři langoše, tři smash slidery.</p>
        </div>

        <div className="menu-groups">
          {groups.map((group) => (
            <div key={group.id} className="menu-group">
              <h3 className="menu-group-title">
                <span className="menu-group-icon" aria-hidden="true">
                  {group.icon}
                </span>
                {group.title}
              </h3>
              <ul className="menu-list">
                {group.items.map((item) => (
                  <li key={item.name} className="menu-item">
                    <div className="menu-item-row">
                      <span className="menu-item-name">{item.name}</span>
                      <span className="menu-item-dots dots" aria-hidden="true" />
                      <span className="menu-item-price">{item.price}</span>
                    </div>
                    <p className="menu-item-desc">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="menu-note">* Ceny jsou orientační, bistro se teprve chystá otevřít. Finální nabídku upřesníme.</p>
      </div>
    </section>
  );
}

export default MenuSection;
