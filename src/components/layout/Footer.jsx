import { Link } from 'react-router-dom';
import {
  InstagramIcon,
  PinterestIcon,
  WhatsAppIcon,
} from '../common/Icons';
import { Logo } from '../common/Logo';

export function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <Logo />
          <p>
            Modest wear, woven with grace. Abayas, hijabs and hand-quilted
            accessories designed in small batches for a quieter kind of luxury.
          </p>
          <div className="socials" style={{ marginTop: '1.6em' }}>
            <a href="#" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href="#" aria-label="WhatsApp">
              <WhatsAppIcon />
            </a>
            <a href="#" aria-label="Pinterest">
              <PinterestIcon />
            </a>
          </div>
        </div>
        <div className="footer-col">
          <h5>Shop</h5>
          <Link to="/abayas">Abayas</Link>
          <Link to="/hijabs">Hijabs</Link>
          <Link to="/bags">Quilted Bags</Link>
          <Link to="/accessories">Accessories</Link>
        </div>
        <div className="footer-col">
          <h5>About</h5>
          <Link to="/#story">Our Story</Link>
          <a href="#">Craftsmanship</a>
          <a href="#">Size Guide</a>
          <Link to="/#newsletter">Contact Us</Link>
        </div>
        <div className="footer-col">
          <h5>Care</h5>
          <a href="#">Shipping</a>
          <a href="#">Returns</a>
          <a href="#">FAQs</a>
          <a href="#">Track Order</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Nazaakat by Saniya. All rights reserved.</span>
        <span>Designed with nazaakat, everywhere.</span>
      </div>
    </footer>
  );
}
