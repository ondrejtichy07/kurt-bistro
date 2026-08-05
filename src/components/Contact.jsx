import LogoBadge from './LogoBadge.jsx';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  FACEBOOK_HANDLE,
  FACEBOOK_URL,
  MAPS_URL,
  MAPS_EMBED_URL,
  ADDRESS_LINE,
} from '../data/social.js';

function Contact() {
  return (
    <section id="kontakt" className="section contact">
      <div className="container contact-inner">
        <div className="contact-card">
          <LogoBadge size={90} />
          <h2>Najdete nás ve Svinařích</h2>
          <p className="contact-address">Kurt · {ADDRESS_LINE}</p>
          <p className="contact-note">
            Bistro se teprve chystá. Sledujte nás na sociálních sítích, dáme vědět jako první,
            až otevřeme.
          </p>

          <div className="contact-actions">
            <a href={MAPS_URL} target="_blank" rel="noreferrer" className="btn btn-primary">
              Kudy k nám
            </a>
          </div>

          <div className="contact-social">
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="contact-social-link">
              <IgIcon />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>
            <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" className="contact-social-link">
              <FbIcon />
              <span>{FACEBOOK_HANDLE}</span>
            </a>
          </div>
        </div>

        <div className="contact-map">
          <iframe
            src={MAPS_EMBED_URL}
            title={`Mapa – Kurt, ${ADDRESS_LINE}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

function IgIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
    </svg>
  );
}

function FbIcon() {
  return (
    <svg width="22" height="22" viewBox="0 2 24 24" fill="none" aria-hidden="true">
      <path
        d="M14.5 21v-7.2h2.4l.4-2.8h-2.8v-1.8c0-.8.2-1.4 1.4-1.4h1.5V5.1c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7v2.1H9.3v2.8h2.4V21h2.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default Contact;
