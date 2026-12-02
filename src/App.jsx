import { lazy, Suspense, useEffect, useRef } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import { whatsappEnquiry } from './utils/whatsapp';
import { metadata, metaTags } from './data/seo';

const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/Products').then(module => ({ default: module.ProductDetail })));
const About = lazy(() => import('./pages/About'));
const Manufacturing = lazy(() => import('./pages/Manufacturing'));
const Contact = lazy(() => import('./pages/Contact'));
const Business = lazy(() => import('./pages/Business'));

function applyMetadata(pathname) {
  const meta = metadata(pathname);
  document.title = meta.title;
  for (const [attribute, key, value] of metaTags(meta)) {
    const existing = document.head.querySelector('meta[' + attribute + '="' + key + '"]');
    if (!value) {
      existing?.remove();
      continue;
    }
    const tag = existing || document.createElement('meta');
    tag.setAttribute(attribute, key);
    tag.content = value;
    if (!existing) document.head.append(tag);
  }
  const canonical = document.head.querySelector('link[rel="canonical"]') || document.createElement('link');
  canonical.rel = 'canonical';
  if (meta.canonical) {
    canonical.href = meta.canonical;
    document.head.append(canonical);
  } else canonical.remove();
  const structured = document.getElementById('route-schema') || document.createElement('script');
  if (meta.structured) {
    structured.id = 'route-schema';
    structured.type = 'application/ld+json';
    structured.textContent = JSON.stringify(meta.structured);
    document.head.append(structured);
  } else structured.remove();
}

export default function App() {
  const { pathname, hash } = useLocation();
  const main = useRef(null);
  const previousPath = useRef(pathname);
  useEffect(() => {
    applyMetadata(pathname);
    if (previousPath.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      main.current.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [pathname, hash]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" ref={main} tabIndex={-1}>
        <Suspense fallback={<p className="wrap page-banner route-loading" role="status">Loading page…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/manufacturing" element={<Manufacturing />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/for-business" element={<Business />} />
            <Route path="*" element={<section className="wrap page-banner"><h1>Page not found</h1><Link className="text-link" to="/">Return home</Link></section>} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <a className="whatsapp-float" href={whatsappEnquiry()} target="_blank" rel="noopener noreferrer" aria-label="Chat with Velora on WhatsApp for a quick enquiry">
        <span className="whatsapp-float-label">Quick enquiry</span>
        <span className="whatsapp-float-icon">
          <svg viewBox="0 0 32 32" width="32" height="32" fill="currentColor" aria-hidden="true">
            <path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.8 1 1-3.7-.3-.4A10.6 10.6 0 1 1 16 26.6Z"/>
            <path d="M12.1 9.8c-.3-.6-.5-.6-.8-.6h-.7c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.5 1.5 3.8c.2.2 2.6 4 6.4 5.4 3.2 1.2 3.8.9 4.5.8.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.4-.3-.8-.5l-2.6-1.2c-.4-.2-.6-.3-.9.2l-1.2 1.5c-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7.4-.7c.1-.2.1-.5 0-.7l-1.1-2.6Z"/>
          </svg>
        </span>
      </a>
    </>
  );
}
