import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { findProduct, products } from '../data/products';
import { whatsappEnquiry } from '../utils/whatsapp';

const enquiryTypes = {
  product: 'Product information',
  bulk: 'Bulk pricing',
  distributor: 'Distribution partnership',
  business: 'Business enquiry',
  general: 'General enquiry',
};

export default function ContactForm() {
  const [params] = useSearchParams();
  return <EnquiryFields key={params.toString()} params={params} />;
}

function EnquiryFields({ params }) {
  const initialProduct = params.get('product');
  const match = findProduct(initialProduct) || products.find(item => item.name === initialProduct || (initialProduct === 'M Fold Tissues' && item.id === 'm-fold-tissues'));
  const [productId, setProductId] = useState(match?.id || '');
  const requestedSize = params.get('size') || '';
  const sheetSize = requestedSize.replace(/ cm$/, '');
  const [size, setSize] = useState(match?.sizes
    ? match.sizes.find(option => option === sheetSize) || ''
    : requestedSize);
  const [preparedUrl, setPreparedUrl] = useState('');
  const [variantId, setVariantId] = useState(match?.variants?.find(item => item.id === params.get('variant'))?.id || '');
  const product = findProduct(productId);
  const intent = params.get('intent') || (initialProduct === 'Business solutions' ? 'business' : null);
  const initialType = Object.hasOwn(enquiryTypes, intent) ? intent : 'general';

  function submit(event) {
    event.preventDefault();
    if (preparedUrl) return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    fields['Enquiry type'] = enquiryTypes[fields['Enquiry type']];
    fields.Product = product?.name || '';
    if (product?.sizes && size) fields['Size / format'] = size + ' cm';
    if (variantId) fields.Variant = product?.variants?.find(item => item.id === variantId)?.name;
    const url = whatsappEnquiry(fields);
    setPreparedUrl(url);
    window.location.assign(url);
  }

  return (
    <form onSubmit={submit} onChange={() => setPreparedUrl('')} className="contact-form">
      <h2>Tell us what you need</h2>
      <p>Fields marked * are required.</p>
      <div className="form-grid">
        <label>Your name *<input name="Name" required autoComplete="name" maxLength={100} /></label>
        <label>Company name<input name="Company" autoComplete="organization" maxLength={150} /></label>
        <label>Email address<input name="Email" type="email" autoComplete="email" maxLength={254} /></label>
        <label>Phone number<input name="Phone" type="tel" autoComplete="tel" maxLength={30} /></label>
        <label>City or region<input name="Location" autoComplete="address-level2" maxLength={120} /></label>
        <label>Enquiry type<select name="Enquiry type" defaultValue={initialType}>{Object.entries(enquiryTypes).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label>
        <label>Product<select name="Product" value={productId} onChange={event => { setProductId(event.target.value); setSize(''); setVariantId(''); }}><option value="">Choose a product</option>{products.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
        <label>Estimated quantity<input name="Quantity" placeholder="e.g. 20 cartons" maxLength={100} /></label>
        {product?.sizes ? <label className="full">Sheet size<select name="Size / format" value={size} onChange={event => setSize(event.target.value)}><option value="">Choose a size</option>{product.sizes.map(option => <option key={option} value={option}>{option} cm</option>)}</select></label> : <label className="full">Preferred size or format<input name="Size / format" value={size} onChange={event => setSize(event.target.value)} maxLength={100} /></label>}
        {product?.variants?.length > 0 && <label className="full">Variant<select name="Variant" value={variantId} onChange={event => setVariantId(event.target.value)}><option value="">Choose a variant</option>{product.variants.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>}
        <label className="full">Additional requirements<textarea name="Message" maxLength={1000} rows={4} placeholder="Tell us about your preferred packaging, delivery needs or questions." /></label>
      </div>
      <p className="fine">Review your details in WhatsApp and tap Send to complete your enquiry.</p>
      <button className="button" type="submit" disabled={Boolean(preparedUrl)}>Continue to WhatsApp</button>
      <div className="form-status" role="status">{preparedUrl && <>Your message is ready. <a className="text-link" href={preparedUrl}>Open it in WhatsApp</a>.</>}</div>
    </form>
  );
}
