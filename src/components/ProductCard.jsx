import { Link } from 'react-router-dom';
import { productPath } from '../data/products';
import { brandImageSources, campaignWidths } from '../data/brandImages';

export function BrandImage({ asset, alt, sizes, className, campaign = false, priority = false, height = campaign ? 640 : 540 }) {
  const widths = campaign ? campaignWidths : [480, 960];
  return (
    <img
      className={className}
      src={'/images/velora-' + asset + '-960.webp'}
      srcSet={brandImageSources(asset, widths)}
      sizes={sizes}
      width={960}
      height={height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  );
}

export default function ProductCard({ product, sizes = '(max-width: 640px) 92vw, (max-width: 980px) 46vw, 30vw' }) {
  return (
    <article className="product-card">
      <Link className="product-link" to={productPath(product)}>
        <div className="product-image">
          <BrandImage asset={product.primaryImage} alt="" sizes={sizes} />
        </div>
        <span className="fine preview-image-note">Illustrative packaging</span>
        <div className="product-title">
          <h3>{product.name}</h3>
          <span aria-hidden="true">↗</span>
        </div>
      </Link>
      <p>{product.preview}</p>
    </article>
  );
}
