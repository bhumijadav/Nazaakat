import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import {
  AccountIcon,
  BagIcon,
  HeartIcon,
  SearchIcon,
} from '../common/Icons';
import { Logo } from '../common/Logo';

export function Navbar({ onOpenSearch }) {
  const { user, cart, wishlist, logout, openCart, openWishlist, openOrders } =
    useShop();
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountBtnRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const wishCount = wishlist.length;

  useEffect(() => {
    setMenuOpen(false);
    setAccountMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (accountBtnRef.current && !accountBtnRef.current.contains(e.target)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  const handleAccountClick = (e) => {
    e.preventDefault();
    if (user) {
      setAccountMenuOpen((prev) => !prev);
    } else {
      localStorage.setItem('naz_redirect_v1', location.pathname || '/');
      navigate('/login');
    }
  };

  return (
    <header>
      <nav>
        <Logo to="/" />
        <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
          <li>
            <Link to="/#home" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/#categories" onClick={() => setMenuOpen(false)}>
              Collection
            </Link>
          </li>
          <li>
            <Link to="/#story" onClick={() => setMenuOpen(false)}>
              Our Story
            </Link>
          </li>
          <li>
            <Link to="/#newsletter" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>
          </li>
        </ul>
        <div className="nav-icons">
          <button
            type="button"
            aria-label="Search"
            id="searchOpen"
            onClick={onOpenSearch}
          >
            <SearchIcon />
          </button>

          <button
            type="button"
            ref={accountBtnRef}
            aria-label="Account / Login"
            className="naz-account-btn naz-icon-wrap"
            onClick={handleAccountClick}
          >
            <AccountIcon />
            {user && (
              <div
                className={`naz-account-menu${accountMenuOpen ? ' open' : ''}`}
              >
                <div className="who">Hi, {user.name.split(' ')[0]}</div>
                <Link
                  to="/user"
                  onClick={(e) => {
                    e.stopPropagation();
                    setAccountMenuOpen(false);
                  }}
                >
                  My Dashboard
                </Link>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setAccountMenuOpen(false);
                    openOrders();
                  }}
                >
                  My Orders
                </button>
                <Link
                  to="/user/profile"
                  onClick={(e) => {
                    e.stopPropagation();
                    setAccountMenuOpen(false);
                  }}
                >
                  Profile &amp; Addresses
                </Link>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setAccountMenuOpen(false);
                    logout();
                  }}
                >
                  Sign Out
                </button>
              </div>
            )}
          </button>

          <button
            type="button"
            aria-label="Wishlist"
            className="naz-wishlist-btn naz-icon-wrap"
            onClick={openWishlist}
          >
            <HeartIcon />
            <span
              className="naz-badge naz-wish-count"
              style={{ display: wishCount ? 'flex' : 'none' }}
            >
              {wishCount}
            </span>
          </button>

          <button
            type="button"
            aria-label="Bag"
            className="naz-bag-btn naz-icon-wrap"
            onClick={openCart}
          >
            <BagIcon />
            <span
              className="naz-badge naz-cart-count"
              style={{ display: cartCount ? 'flex' : 'none' }}
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            className="burger"
            id="burger"
            aria-label="Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </header>
  );
}
