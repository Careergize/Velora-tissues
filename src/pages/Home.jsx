import { Link } from 'react-router-dom';
import { Layers, ShieldCheck, HeartHandshake } from 'lucide-react';
import BusinessClosing from '../components/BusinessClosing';
import SectionHeading from '../components/SectionHeading';
import ProductCard, { BrandImage } from '../components/ProductCard';
import { findProduct, products, productPath } from '../data/products';
import { homeCampaignSizes } from '../data/brandImages';

const spaces = [
  { name: 'At home', copy: 'Keep everyday essentials close, from the bedside table to the bathroom.', products: ['facial-tissues', 'toilet-rolls', 'wet-wipes'] },
  { name: 'At the table', copy: 'Find a napkin size for a café counter, restaurant table or catered gathering.', products: ['tissue-napkins'] },
  { name: 'In shared spaces', copy: 'Plan supplies for hotel guest rooms, offices, shops and shared washrooms.', products: ['m-fold-tissues', 'toilet-rolls'] },
];

export function CTA() {
  return (
    <section className="wrap closing-cta">
      <h2>Care in every detail.<br /><em>Comfort in every moment.</em></h2>
      <Link className="text-link" to="/contact">Talk to Velora</Link>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="signature">
        <div className="wrap signature-grid">
          <div className="signature-copy">
            <p className="eyebrow">Tissues & everyday hygiene</p>
            <h1>Pure Comfort.<br /><em>Crafted with Care.</em></h1>
            <p>Everyday essentials for your home, your guests and the spaces you share.</p>
            <div className="actions">
              <Link className="button" to="/products">Explore the collection</Link>
              <Link className="text-link" to="/for-business">Business enquiries</Link>
            </div>
          </div>
          <figure className="signature-art">
            <BrandImage asset="hero" alt="Illustrative Velora collection with a facial tissue box, folded tissues and toilet rolls" sizes={homeCampaignSizes} campaign priority />
            <figcaption>Illustrative product styling</figcaption>
          </figure>
        </div>
      </section>

      <ul className="wrap brand-values" aria-label="The Velora range at a glance">
        <li><Layers /> Everyday comfort</li>
        <li><ShieldCheck /> Tissue converting & packing</li>
        <li><HeartHandshake /> Home & business</li>
      </ul>

      <section className="wrap section-space">
        <div className="section-top">
          <SectionHeading eyebrow="The Velora collection" title={<>Essentials for <em>every moment.</em></>} />
          <Link className="text-link" to="/products">View all products</Link>
        </div>
        <div className="collection-grid editorial-grid">
          {products.map((product, index) => <ProductCard key={product.id} product={product} sizes={index === 0 ? '(max-width: 540px) 92vw, 46vw' : index === 1 ? '46vw' : '(max-width: 760px) 46vw, 30vw'} />)}
        </div>
      </section>

      <section className="material-story">
        <div className="wrap story-grid">
          <figure>
            <BrandImage asset="macro" alt="Illustrative close-up of white tissue layers and folded edges" sizes="(max-width: 760px) 92vw, 45vw" height={914} />
            <figcaption>Illustrative tissue texture</figcaption>
          </figure>
          <div>
            <SectionHeading eyebrow="The details you touch" title={<>Softness you <em>can feel.</em></>}>
              From the tissue you reach for at your desk to the napkin at your table, the right format makes a small routine easier.
            </SectionHeading>
            <Link className="text-link" to="/products/facial-tissues">Discover facial tissues</Link>
          </div>
        </div>
      </section>

      <section className="wrap section-space spaces">
        <SectionHeading eyebrow="Shop by setting" title={<>Made for <em>every space.</em></>} />
        <div className="space-list">
          {spaces.map(space => (
            <article key={space.name}>
              <h3>{space.name}</h3>
              <div><p>{space.copy}</p><ul>{space.products.map(id => {
                const product = findProduct(id);
                return <li key={id}><Link className="text-link" to={productPath(product)}>{product.name}</Link></li>;
              })}</ul></div>
            </article>
          ))}
        </div>
      </section>

      <section className="production">
        <div className="wrap story-grid">
          <div>
            <SectionHeading eyebrow="Inside our production unit" title={<>Crafted <em>with purpose.</em></>}>
              See the machinery, paper materials and packing area behind Velora’s tissue range.
            </SectionHeading>
            <Link className="text-link" to="/manufacturing">Explore our production unit</Link>
          </div>
          <img src="/images/manufacturing/tissue-converting-unit.webp" alt="Tissue equipment and stacks of white tissue in Velora’s production unit" width="1280" height="960" loading="lazy" decoding="async" />
        </div>
      </section>

      <BusinessClosing />
    </>
  );
}
