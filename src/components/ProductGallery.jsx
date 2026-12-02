import { useState } from 'react';
import { BrandImage } from './ProductCard';

export default function ProductGallery({ product }) {
  const views = [
    { label: 'Pack view', asset: product.primaryImage },
    ...product.galleryImages,
  ];
  const [selected, setSelected] = useState(0);
  const view = views[selected];

  return (
    <figure className="detail-figure">
      <div id="product-image" className={'detail-visual' + (view.closeUp ? ' is-zoomed' : '')}>
        <BrandImage asset={view.asset} alt={view.alt || 'Illustrative Velora ' + product.name.toLowerCase() + ' packaging concept'} sizes="(max-width: 760px) 92vw, 50vw" priority={!selected} />
      </div>
      <figcaption>{view.caption || 'Illustrative Velora packaging concept'}</figcaption>
      <div className="gallery-options option-list" role="group" aria-label="Product gallery">
        {views.map((item, index) => (
          <button key={item.label} type="button" aria-pressed={index === selected} aria-controls="product-image" onClick={() => setSelected(index)}>{item.label}</button>
        ))}
      </div>
    </figure>
  );
}
