import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { BrandImage } from './ProductCard';
import ProductOptions, { ProductSpecs } from './ProductOptions';
import { productPath } from '../data/products';
import { productWhatsAppEnquiry } from '../utils/whatsapp';

export default function CatalogueCard({ product }) {
  const [size, setSize] = useState('');
  const [variantId, setVariant] = useState('');
  const variant = product.variants?.find(item => item.id === variantId);
  const detail = productPath(product, { size, variant: variant?.id });

  return (
    <article className="catalogue-entry">
      <figure>
        <div className="product-image">
        <BrandImage asset={product.primaryImage} alt={'Illustrative Velora ' + product.name.toLowerCase() + ' packaging'} sizes="(max-width: 620px) 92vw, (max-width: 1000px) 45vw, 30vw" />
        </div>
        <figcaption>Illustrative packaging</figcaption>
      </figure>
      <div className="catalogue-entry-content">
        <p className="eyebrow">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="catalogue-description">{product.description}</p>
        <ProductOptions product={product} size={size} setSize={setSize} variant={variant} setVariant={setVariant} />
        <ProductSpecs specs={{ ...product.specs, ...variant?.specs }} />
        {(variant?.packaging || product.packaging) && <p className="fine">{variant?.packaging || product.packaging}</p>}
      </div>
      <div className="catalogue-entry-actions">
        <Link className="text-link" to={detail} aria-label={'View details for ' + product.name}>View Details</Link>
        <a className="outline-button catalogue-whatsapp" href={productWhatsAppEnquiry(product, { size, variant })} target="_blank" rel="noopener noreferrer" aria-label={'WhatsApp enquiry for ' + product.name}>
          <MessageCircle size={16} aria-hidden="true" /> WhatsApp Enquiry
        </a>
      </div>
    </article>
  );
}
