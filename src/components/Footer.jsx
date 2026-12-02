import { Link } from 'react-router-dom';
import { Logo } from './Navbar';
import { company, products, productPath } from '../data/products';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div><Logo /><p>Pure comfort.<br />Crafted with care.</p></div>
        <div>
          <h2>Collection</h2>
          {products.map(product => <Link key={product.id} to={productPath(product)}>{product.name}</Link>)}
        </div>
        <div>
          <h2>Velora</h2>
          <Link to="/about">About us</Link>
          <Link to="/manufacturing">Quality & manufacturing</Link>
          <Link to="/for-business">For business</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h2>Get in touch</h2>
          <a href={company.phoneHref}>+91 {company.phone}</a>
          <address>{company.address}</address>
        </div>
      </div>
      <div className="wrap footer-bottom">© {new Date().getFullYear()} Velora Tissues. All rights reserved.</div>
    </footer>
  );
}
