import { company, products, productPath } from './products.js';

export const origin = 'https://www.veloratissues.com';
export const socialImage = origin + '/images/velora-hero-1440.webp';
const home = { name: 'Home', path: '/' };
const catalogue = { name: 'Products', path: '/products' };

const pages = [
  { path: '/', title: 'Pure Comfort. Crafted with Care.', description: 'Explore Velora’s tissue and everyday hygiene essentials for homes, hospitality and shared spaces.' },
  { path: '/products', title: 'Tissues & Hygiene Products', name: 'Products', description: 'Explore Velora facial tissues, wet wipes, tissue napkins, M-fold tissues and toilet rolls.' },
  { path: '/about', title: 'About Velora', name: 'About Us', description: 'Meet Velora Tissues, a subsidiary of Sastha Trading, established in 2011.' },
  { path: '/manufacturing', title: 'Quality & Manufacturing', name: 'Quality & Manufacturing', description: 'See the tissue converting equipment, paper materials and packing area at Velora’s production unit.' },
  { path: '/for-business', title: 'Bulk Orders & Distribution', name: 'For Business', description: 'Ask Velora about bulk tissue supply for hotels, offices, retailers, wholesalers and distribution partners.' },
  { path: '/contact', title: 'Contact & Enquiries', name: 'Contact & Enquiries', description: 'Contact Velora in Trivandrum for product information, bulk pricing or distribution enquiries.' },
];

export const sitePages = [
  ...pages.map(page => ({ ...page, crumbs: page.name ? [home, page] : [] })),
  ...products.map(product => ({
    path: productPath(product),
    aliases: product.legacyId ? ['/products/' + product.legacyId] : [],
    ...product.seo,
    image: origin + '/images/velora-' + product.primaryImage + '-960.webp',
    product,
    crumbs: [home, catalogue, { name: product.name, path: productPath(product) }],
  })),
];

export function metadata(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const page = sitePages.find(item => item.path === path || item.aliases?.includes(path));
  return {
    title: (page?.title || 'Page not found') + ' | Velora Tissues',
    description: page?.description || 'Find products and business contact information from Velora Tissues.',
    canonical: page ? origin + page.path : null,
    image: page?.image || socialImage,
    robots: page ? 'index, follow' : 'noindex, follow',
    structured: structuredData(page),
  };
}

function structuredData(page) {
  if (!page) return null;
  const schema = 'https://schema.org';
  if (page.path === '/') return {
    '@context': schema,
    '@type': 'Organization',
    name: 'Velora Tissues',
    url: origin,
    logo: origin + '/images/velora-logo-360.webp',
    telephone: '+91' + company.phone,
    address: company.address,
  };
  const breadcrumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: page.crumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: origin + item.path,
    })),
  };
  if (!page.product) return { '@context': schema, ...breadcrumbs };
  return {
    '@context': schema,
    '@graph': [
      breadcrumbs,
      {
        '@type': 'Product',
        name: page.product.name,
        description: page.description,
        category: page.product.category,
        url: origin + page.path,
        brand: { '@type': 'Brand', name: 'Velora' },
      },
    ],
  };
}

export function metaTags(meta) {
  return [
    ['name', 'description', meta.description],
    ['name', 'robots', meta.robots],
    ['property', 'og:type', 'website'],
    ['property', 'og:site_name', 'Velora Tissues'],
    ['property', 'og:title', meta.title],
    ['property', 'og:description', meta.description],
    ['property', 'og:image', meta.image],
    ['property', 'og:url', meta.canonical],
    ['name', 'twitter:card', 'summary_large_image'],
  ];
}
