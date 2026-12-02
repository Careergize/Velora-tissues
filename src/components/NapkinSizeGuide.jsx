import { useId } from 'react';
import { Link } from 'react-router-dom';
import ProductOptions from './ProductOptions';
import { enquiryPath } from '../data/products';
import { productWhatsAppEnquiry } from '../utils/whatsapp';

function SizeDiagram({ sizes, selected }) {
  const titleId = useId();
  const outlines = sizes.map(size => {
    const [width, height] = size.split(' × ').map(Number);
    return { size, width, height, x: 24 - width / 2, y: 21 - height / 2 };
  });
  const { width, height, x, y } = outlines.find(item => item.size === selected);
  const bottom = y + height;
  const right = x + width;

  return (
    <figure className="napkin-diagram">
      <svg viewBox="0 0 52 45" role="img" aria-labelledby={titleId}>
        <title id={titleId}>Sheet outlines at a common scale. Selected size {selected} centimetres.</title>
        <rect className="napkin-paper" x={x} y={y} width={width} height={height} />
        {outlines.filter(item => item.size !== selected).map(item => (
          <rect key={item.size} className="napkin-outline" x={item.x} y={item.y} width={item.width} height={item.height} />
        ))}
        <rect className="napkin-selected" x={x} y={y} width={width} height={height} />
        <path className="napkin-fold" d={`M ${right - 3} ${y} v 3 h 3`} />
        <path className="napkin-ruler" d={`M ${x} ${bottom + 1} V 40 M ${right} ${bottom + 1} V 40 M ${x} 39 H ${right} M ${right + 1} ${y} H 43 M ${right + 1} ${bottom} H 43 M 42 ${y} V ${bottom}`} />
        <text x="24" y="43" textAnchor="middle">{width} cm</text>
        <text x="43.5" y="21" dominantBaseline="middle">{height} cm</text>
      </svg>
      <figcaption>Each centimetre uses the same scale in the diagram.</figcaption>
    </figure>
  );
}

export default function NapkinSizeGuide({ product, size, setSize, variant, setVariant }) {
  return (
    <section className="napkin-guide" aria-labelledby="napkin-guide-title">
      <SizeDiagram sizes={product.sizes} selected={size} />
      <div className="napkin-guide-copy">
        <p className="eyebrow">Find your perfect fit</p>
        <h2 id="napkin-guide-title">One essential.<br /><em>Six dimensions.</em></h2>
        <p>Explore our range of napkin sizes to suit your requirements.</p>
        <fieldset className="mobile-napkin-sizes">
          <legend className="visually-hidden">Choose a sheet size</legend>
          {product.sizes.map(option => {
            const [width, height] = option.split(' × ').map(Number);
            return (
              <button key={option} type="button" aria-pressed={size === option} onClick={() => setSize(option)}>
                <svg viewBox="0 0 40 36" aria-hidden="true" focusable="false">
                  <rect x={(40 - width) / 2} y={(36 - height) / 2} width={width} height={height} />
                </svg>
                {option} cm
              </button>
            );
          })}
        </fieldset>
        <ProductOptions product={product} size={size} setSize={setSize} variant={variant} setVariant={setVariant} />
        <p className="fine napkin-selection" role="status">Selected sheet size: <strong>{size} cm</strong></p>
        <div className="actions">
          <a className="button" href={productWhatsAppEnquiry(product, { size, variant })} target="_blank" rel="noopener noreferrer">WhatsApp Enquiry</a>
          <Link className="text-link" to={enquiryPath({ product, size, variant: variant?.id, intent: 'product' })}>Enquiry form</Link>
        </div>
      </div>
    </section>
  );
}
