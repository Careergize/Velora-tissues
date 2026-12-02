import Breadcrumbs from '../components/Breadcrumbs';
import SectionHeading from '../components/SectionHeading';
import { Link } from 'react-router-dom';
import { products, productPath } from '../data/products';
import { BusinessActions } from '../components/BusinessClosing';

export default function Business() {
  return (
    <section className="wrap business-page">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'For Business' }]} />
      <div className="business-intro story-grid">
        <div>
          <SectionHeading as="h1" eyebrow="Velora for Business" title={<>Exceptional essentials.<br /><em>Reliable partnerships.</em></>}>
            Source tissue essentials for hotels, restaurants, offices, retail and distribution. Share your location and estimated quantities so we can discuss formats and pricing.
          </SectionHeading>
          <BusinessActions />
        </div>
        <img src="/images/manufacturing/velora-packed-stock.webp" width="960" height="1280" alt="Packed stock at the Velora production unit" decoding="async" />
      </div>
      <section className="section-space">
        <h2>Explore the range</h2>
        <ul className="business-range">{products.map(product => <li key={product.id}><Link className="text-link" to={productPath(product)}>{product.name}</Link></li>)}</ul>
      </section>
    </section>
  );
}
