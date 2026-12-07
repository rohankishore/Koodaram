import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <h2 className="site-footer-brand">KOODARAM</h2>
        <nav className="site-footer-links" aria-label="Footer navigation">
          <Link to="/">Home</Link>
          <Link to="/browse">Browse Hostels</Link>
          <Link to="/iffk">IFFK Stays</Link>
          <Link to="/list-hostel">List Hostel</Link>
          <Link to="/datasheet">Datasheet</Link>
          <Link to="/about">About</Link>
          <Link to="/credits">Credits</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/privacy">Privacy</Link>
        </nav>
        <div className="site-footer-meta">
          <span>Open Source Initiative</span>
          <span>•</span>
          <span>© 2026 Koodaram</span>
        </div>
        <div className="site-footer-credit">
          Made with <span className="site-footer-heart">♥</span> by{' '}
          <a
            href="https://github.com/rohankishore"
            target="_blank"
            rel="noopener noreferrer"
          >
            Rohan Kishore
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
