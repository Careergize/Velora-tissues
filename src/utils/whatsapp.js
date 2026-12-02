import {company} from '../data/products.js';
export function whatsappEnquiry(fields={}){
  const details=Object.entries(fields).filter(([,value])=>String(value??'').trim()).map(([label,value])=>`${label}: ${String(value).trim()}`);
  const message=['Hello Velora, I would like to make an enquiry.',...details].join('\n\n');
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;
}
