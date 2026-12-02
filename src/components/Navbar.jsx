import { useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { enquiryPath, products, productPath } from '../data/products';

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Velora Tissues home">
      <img src="/images/velora-logo-360.webp" alt="Velora — Gentle by nature" width="360" height="137" />
    </Link>
  );
}

const links = [
  ['/about', 'About Us'],
  ['/manufacturing', 'Quality & Manufacturing'],
  ['/for-business', 'For Business'],
  ['/contact', 'Contact'],
];

function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const mobileToggle = useRef(null);
  const productToggle = useRef(null);

  function handleEscape(event) {
    if (event.key !== 'Escape') return;
    if (productsOpen) {
      setProductsOpen(false);
      productToggle.current.focus();
    } else if (mobileOpen) {
      setMobileOpen(false);
      mobileToggle.current.focus();
    }
  }

  function closeMenu() {
    setMobileOpen(false);
    setProductsOpen(false);
  }

  return (
    <header className="nav" onKeyDown={handleEscape}>
      <div className="wrap nav-inner">
        <Logo />
        <button ref={mobileToggle} className="menu-toggle" type="button" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} aria-controls="main-navigation" onClick={() => { setMobileOpen(!mobileOpen); setProductsOpen(false); }}>
          {mobileOpen ? <X /> : <Menu />}
        </button>
        <nav id="main-navigation" className={'nav-links' + (mobileOpen ? ' is-open' : '')} aria-label="Main navigation">
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <div className="nav-products" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setProductsOpen(false); }}>
            <NavLink to="/products" onClick={closeMenu}>Products</NavLink>
            <button ref={productToggle} type="button" aria-expanded={productsOpen} aria-controls="product-navigation" aria-label="Product categories" onClick={() => setProductsOpen(!productsOpen)}>
              <ChevronDown size={16} />
            </button>
            <ul id="product-navigation" className="nav-dropdown" hidden={!productsOpen}>
              {products.map(product => <li key={product.id}><NavLink onClick={closeMenu} to={productPath(product)}>{product.name}</NavLink></li>)}
            </ul>
          </div>
          {links.map(([to, label]) => <NavLink key={to} to={to} onClick={closeMenu}>{label}</NavLink>)}
          <Link className="button" to={enquiryPath({ intent: 'business' })} onClick={closeMenu}>Make an enquiry</Link>
        </nav>
      </div>
    </header>
  );
}

export default function Navbar() {
  const { key } = useLocation();
  return <Navigation key={key} />;
}
