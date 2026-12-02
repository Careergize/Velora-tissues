import { useState } from 'react';
import { Link, Navigate, useLocation, useParams, useSearchParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import CatalogueCard from '../components/CatalogueCard';
import BusinessClosing from '../components/BusinessClosing';
import NapkinSizeGuide from '../components/NapkinSizeGuide';
import SectionHeading from '../components/SectionHeading';
import ProductCard, { BrandImage } from '../components/ProductCard';
import ProductGallery from '../components/ProductGallery';
import ProductOptions, { ProductSpecs } from '../components/ProductOptions';
import { enquiryPath, findProduct, products, productPath } from '../data/products';
import { productWhatsAppEnquiry } from '../utils/whatsapp';
import './Products.css';

const catalogueCrumbs = [{ label: 'Home', to: '/' }, { label: 'Products' }];
const categories = [...new Set(products.map(product => product.category))];

export default function Products() {
  const [params, setParams] = useSearchParams();
  const requestedCategory = params.get('category')?.replace(' and ', ' & ').toLowerCase();
  const category = categories.find(value => value.toLowerCase() === requestedCategory) || '';
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const visible = products.filter(product => {
    const matchesCategory = !category || product.category === category;
    const searchable = [product.name, product.category, ...product.uses, ...(product.sizes || []), ...(product.variants || []).map(variant => variant.name)].join(' ').toLowerCase();
    return matchesCategory && searchable.includes(query.trim().toLowerCase());
  });
  if (sort !== 'featured') visible.sort((a, b) => sort === 'az' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));

  function reset() {
    setParams({}, { replace: true, preventScrollReset: true });
    setQuery('');
    setSort('featured');
  }

  return (
    <>
      <section className="catalogue-banner">
        <div className="wrap">
          <Breadcrumbs items={catalogueCrumbs} />
          <div className="story-grid">
            <SectionHeading as="h1" eyebrow="The Velora collection" title={<>Everyday essentials.<br /><em>Exceptionally crafted.</em></>}>
              Explore five tissue and hygiene essentials for personal care, hospitality and shared spaces.
            </SectionHeading>
            <figure>
              <BrandImage asset="hero" alt="Illustrative composition of Velora tissues and toilet rolls" sizes="(max-width: 760px) 92vw, 45vw" campaign priority />
              <figcaption>Illustrative product styling</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="wrap section-space catalogue-list" aria-labelledby="catalogue-title">
        <h2 id="catalogue-title">Explore the range</h2>
        <div className="catalogue-controls">
          <fieldset className="filters">
            <legend className="visually-hidden">Filter by category</legend>
            {['', ...categories].map(value => (
              <button type="button" key={value} aria-pressed={category === value} onClick={() => setParams(value ? { category: value } : {}, { replace: true, preventScrollReset: true })}>
                {value || 'All products'}
              </button>
            ))}
          </fieldset>
          <div className="catalogue-tools">
            <label><span className="visually-hidden">Search products or uses</span><input type="search" placeholder="Search products or uses" value={query} onChange={event => setQuery(event.target.value)} /></label>
            <label><span className="visually-hidden">Sort products</span><select value={sort} onChange={event => setSort(event.target.value)}>
              <option value="featured">Featured order</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option>
            </select></label>
          </div>
        </div>
        <p className="fine" role="status">{visible.length} {visible.length === 1 ? 'product' : 'products'}</p>
        {visible.length ? <div className="catalogue-grid">{visible.map(product => <CatalogueCard key={product.id} product={product} />)}</div> : <div className="catalogue-empty"><h3>No matching products</h3><button className="outline-button" onClick={reset}>Show all products</button></div>}
      </section>
      <BusinessClosing />
    </>
  );
}

export function ProductDetail() {
  const { id } = useParams();
  const { search, hash } = useLocation();
  const product = findProduct(id);
  if (!product) return <section className="wrap page-banner"><h1>Product not found</h1><Link className="text-link" to="/products">Browse the collection</Link></section>;
  if (id === product.legacyId) return <Navigate replace to={{ pathname: productPath(product), search, hash }} />;
  return <ProductInformation key={product.id + search} product={product} selection={new URLSearchParams(search)} />;
}

function ProductInformation({ product, selection }) {
  const [size, setSize] = useState(product.sizes?.find(option => option === selection.get('size')) || product.sizes?.[0] || '');
  const [variantId, setVariant] = useState(selection.get('variant'));
  const variant = product.variants?.find(item => item.id === variantId);
  const related = product.relatedIds.map(findProduct).filter(Boolean);
  const specs = { ...product.specs, ...variant?.specs };
  const packaging = variant?.packaging || product.packaging;
  const hasSizeGuide = product.id === 'tissue-napkins';
  const whatsapp = productWhatsAppEnquiry(product, { size, variant });

  return (
    <div className="wrap product-page">
      <Breadcrumbs items={[catalogueCrumbs[0], { label: 'Products', to: '/products' }, { label: product.name }]} />
      <section className="product-detail">
        <ProductGallery product={product} />
        <div>
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="detail-headline">{product.description}</p>
          {hasSizeGuide ? <a className="text-link" href="#napkin-guide-title">Compare sheet sizes</a> : <>
            <ProductOptions product={product} size={size} setSize={setSize} variant={variant} setVariant={setVariant} />
            <div className="actions product-detail-actions">
            <a className="button" href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp Enquiry</a>
            <Link className="text-link" to={enquiryPath({ product, size, variant: variant?.id, intent: 'product' })}>Enquiry form</Link>
            </div>
          </>}
        </div>
      </section>
      {hasSizeGuide && <NapkinSizeGuide product={product} size={size} setSize={setSize} variant={variant} setVariant={setVariant} />}
      <section className="detail-facts">
        <div>
          <h2>Where it fits</h2>
          <p>{product.details}</p>
          <ul className="application-list">{product.uses.map(use => <li key={use}>{use}</li>)}</ul>
        </div>
        <div>
          <h2>Specifications &amp; packaging</h2>
          <ProductSpecs specs={specs} />
          {packaging && <p>{packaging}</p>}
          <p className="fine">Confirm ply and pack quantities with Velora when ordering.{!packaging && ' Final packaging can also be confirmed with our team.'}</p>
          {product.datasheetUrl && <a className="text-link" href={product.datasheetUrl} download>Download datasheet</a>}
        </div>
      </section>
      <section className="catalogue-business">
        <div>
          <h2>Bulk orders</h2>
          <p>{product.bulkOrder || 'Share your estimated quantity and delivery location for pricing and availability.'}</p>
        </div>
        <Link className="text-link" to={enquiryPath({ product, size, variant: variant?.id, intent: 'bulk' })}>Request bulk pricing</Link>
      </section>
      <section className="section-space related-products">
        <h2>Related essentials</h2>
        <div className="collection-grid">{related.map(item => <ProductCard key={item.id} product={item} />)}</div>
      </section>
    </div>
  );
}
