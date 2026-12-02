export const napkinSizes = ['22 × 20', '27 × 30', '27 × 27', '18 × 20', '30 × 30', '33 × 33'];

export const products = [
  {
    id: 'facial-tissues', name: 'Facial Tissues', category: 'Personal Care',
    preview: 'Comfort within reach.',
    description: 'A little comfort within reach, from the bedside table to the office desk.',
    details: 'Keep facial tissues close at hand in guest rooms, reception areas and anywhere people settle in for the day.',
    uses: ['Home', 'Hotels', 'Offices'], relatedIds: ['wet-wipes', 'toilet-rolls'],
  },
  {
    id: 'wet-wipes', name: 'Wet Wipes', category: 'Personal Care',
    preview: 'Freshen up on the move.',
    description: 'A convenient freshening essential for your everyday routine, at home or on the move.',
    details: 'Keep wipes within reach while travelling or make them available as a personal-care amenity for guests.',
    uses: ['Travel', 'Home', 'Hospitality'], relatedIds: ['facial-tissues', 'tissue-napkins'],
  },
  {
    id: 'tissue-napkins', legacyId: 'paper-napkins', name: 'Tissue Napkins', category: 'Table & Hospitality',
    preview: 'A finishing touch for the table.',
    description: 'A thoughtful finishing touch for everyday meals, café tables and special gatherings.',
    details: 'Choose from six sheet sizes to suit your table setting, counter service or catered event.',
    uses: ['Restaurants', 'Cafés', 'Events', 'Home'], sizes: napkinSizes, relatedIds: ['m-fold-tissues', 'facial-tissues'],
  },
  {
    id: 'm-fold-tissues', name: 'M-Fold Tissues', category: 'Washroom Essentials',
    preview: 'Practical dispensing for shared washrooms.',
    description: 'Interfold paper hand towels for organised dispensing in professional washrooms.',
    details: 'The interfold format supports dispensing individual towels at handwashing stations in shared facilities.',
    uses: ['Offices', 'Restaurants', 'Hotels'], specs: { Format: 'M-fold / interfold hand towel' }, relatedIds: ['toilet-rolls', 'tissue-napkins'],
  },
  {
    id: 'toilet-rolls', legacyId: 'toilet-tissue', name: 'Toilet Rolls', category: 'Washroom Essentials',
    preview: 'Everyday washroom comfort.',
    description: 'Everyday comfort for home bathrooms, guest rooms and shared washrooms.',
    details: 'Stock toilet rolls for everyday bathroom use or discuss replenishment for multiple guest rooms and shared facilities.',
    uses: ['Home', 'Hotels', 'Offices'], relatedIds: ['m-fold-tissues', 'facial-tissues'],
  },
].map(product => {
  const primaryImage = product.id;
  return {
    ...product,
    primaryImage,
    galleryImages: [{ label: 'Packaging close-up', asset: primaryImage, closeUp: true, caption: 'Close-up of the illustrative packaging concept' }],
    seo: { title: product.name, description: product.description },
  };
});

export function findProduct(id) {
  return products.find(product => id && [product.id, product.legacyId].includes(id));
}

export function productPath(product, { size, variant } = {}) {
  const params = new URLSearchParams();
  if (size) params.set('size', size);
  if (variant) params.set('variant', variant);
  return '/products/' + product.id + (params.size ? '?' + params : '');
}

export function enquiryPath({ product, size, variant, intent } = {}) {
  const params = new URLSearchParams();
  if (product) params.set('product', product.id);
  if (size) params.set('size', size);
  if (variant) params.set('variant', variant);
  if (intent) params.set('intent', intent);
  return '/contact' + (params.size ? '?' + params : '');
}

export const company = {
  parentName: 'Sastha Trading',
  established: 2011,
  yearsExperience: 15,
  email: '',
  phone: '8640990099',
  phoneHref: 'tel:+918640990099',
  supportEmail: 'support@veloratissues.com',
  whatsapp: '918640990099',
  address: 'Nina Towers, Devipuram, Edavacode, Powdikonam PO – 695588, Trivandrum, Kerala, India',
};
