import { company } from '../data/products.js';

function whatsappLink(message) {
  return 'https://wa.me/' + company.whatsapp + '?text=' + encodeURIComponent(message);
}

export function whatsappEnquiry(fields = {}) {
  const details = Object.entries(fields)
    .filter(([, value]) => String(value ?? '').trim())
    .map(([label, value]) => label + ': ' + String(value).trim());
  return whatsappLink(['Hello Velora, I would like to make an enquiry.', ...details].join('\n\n'));
}

export function productWhatsAppEnquiry(product, { size, variant } = {}) {
  const message = [
    'Hello Velora,',
    'I am interested in your ' + product.name + '.',
    size && 'Selected size: ' + size + ' cm',
    variant && 'Selected variant: ' + variant.name,
    'Please share the pricing, availability and bulk order details.',
    'Thank you.',
  ];
  return whatsappLink(message.filter(Boolean).join('\n\n'));
}
