import { useEffect, useRef, useState } from 'react';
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
  const drawer = useRef(null);
  const [productsOpen, setProductsOpen] = useState(false);
  const productToggle = useRef(null);

  function handleEscape(event) {
    if (event.key !== 'Escape') return;
    if (productsOpen) {
      setProductsOpen(false);
      productToggle.current.focus();
    }
  }

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1021px)');
    const closeOnDesktop = () => { if (desktop.matches) drawer.current?.close(); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  return (
    <header className="nav" onKeyDown={handleEscape}>
      <div className="wrap nav-inner">
        <Logo />
        <div className="mobile-header-actions">
          <Link to={enquiryPath({ intent: 'business' })}>Enquire</Link>
          <button className="menu-toggle" type="button" aria-label="Open navigation" aria-haspopup="dialog" aria-controls="mobile-navigation" onClick={() => drawer.current.showModal()}><Menu /></button>
        </div>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <div className="nav-products" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setProductsOpen(false); }}>
            <NavLink to="/products">Products</NavLink>
            <button ref={productToggle} type="button" aria-expanded={productsOpen} aria-controls="product-navigation" aria-label="Product categories" onClick={() => setProductsOpen(!productsOpen)}>
              <ChevronDown size={16} />
            </button>
            <ul id="product-navigation" className="nav-dropdown" hidden={!productsOpen}>
              {products.map(product => <li key={product.id}><NavLink to={productPath(product)}>{product.name}</NavLink></li>)}
            </ul>
          </div>
          {links.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
          <Link className="button" to={enquiryPath({ intent: 'business' })}>Make an enquiry</Link>
        </nav>
      </div>
      <dialog
        ref={drawer}
        id="mobile-navigation"
        className="mobile-drawer"
        aria-labelledby="mobile-navigation-title"
        onClose={() => drawer.current?.querySelector('details')?.removeAttribute('open')}
        onPointerDown={event => {
          if (event.target === event.currentTarget && event.clientX < event.currentTarget.getBoundingClientRect().left) drawer.current.close();
        }}
      >
        <div className="drawer-heading">
          <h2 id="mobile-navigation-title">Menu</h2>
          <button className="menu-toggle" type="button" aria-label="Close navigation" autoFocus onClick={() => drawer.current.close()}><X /></button>
        </div>
        <nav aria-label="Mobile navigation" onClick={event => { if (event.target.closest('a')) drawer.current.close(); }}>
          <NavLink to="/" end>Home</NavLink>
          <div className="drawer-products">
            <NavLink to="/products">Products</NavLink>
            <details>
              <summary aria-label="Product categories"><ChevronDown size={18} aria-hidden="true" /></summary>
              <ul>{products.map(product => <li key={product.id}><NavLink to={productPath(product)}>{product.name}</NavLink></li>)}</ul>
            </details>
          </div>
          {links.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
        </nav>
      </dialog>
    </header>
  );
}

export default function Navbar() {
  const { key } = useLocation();
  return <Navigation key={key} />;
}
