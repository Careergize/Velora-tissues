import { useRef, useState } from 'react';
import { BrandImage } from './ProductCard';

export default function ProductGallery({ product }) {
  const views = [
    { label: 'Pack view', asset: product.primaryImage },
    ...product.galleryImages,
  ];
  const [selected, setSelected] = useState(0);
  const view = views[selected];
  const touchStart = useRef(null);

  function finishSwipe(event) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.changedTouches.length !== 1) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.clientX;
    const dy = touch.clientY - start.clientY;
    if (Math.abs(dx) < 45 || Math.abs(dx) <= Math.abs(dy)) return;
    setSelected(index => Math.min(views.length - 1, Math.max(0, index + (dx < 0 ? 1 : -1))));
  }

  return (
    <figure className="detail-figure">
      <div
        id="product-image"
        className={'detail-visual' + (view.closeUp ? ' is-zoomed' : '')}
        onTouchStart={event => { touchStart.current = event.touches.length === 1 ? event.touches[0] : null; }}
        onTouchEnd={finishSwipe}
        onTouchCancel={() => { touchStart.current = null; }}
      >
        <BrandImage asset={view.asset} alt={view.alt || 'Illustrative Velora ' + product.name.toLowerCase() + ' packaging concept'} sizes="(max-width: 760px) 92vw, 50vw" priority={!selected} />
      </div>
      <figcaption><span className="visually-hidden" aria-live="polite">Image {selected + 1} of {views.length}. {view.label}. </span>{view.caption || 'Illustrative Velora packaging concept'}</figcaption>
      <div className="gallery-options option-list" role="group" aria-label="Product gallery">
        {views.map((item, index) => (
          <button key={item.label} type="button" aria-pressed={index === selected} aria-controls="product-image" onClick={() => setSelected(index)}>{item.label}</button>
        ))}
      </div>
    </figure>
  );
}
