import { lazy, Suspense, useEffect, useRef } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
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
    </>
  );
}
