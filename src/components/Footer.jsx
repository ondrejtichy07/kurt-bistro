import { ADDRESS_LINE } from '../data/social.js';

function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <span>© 2026 Kurt · Bistro u tenisových kurtů · {ADDRESS_LINE}</span>
        <a href="#top" onClick={scrollToTop}>
          Nahoru ↑
        </a>
      </div>
    </footer>
  );
}

export default Footer;
