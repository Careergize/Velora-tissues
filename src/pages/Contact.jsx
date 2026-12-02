import { Phone, MapPin, MessageCircle } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import { company } from '../data/products';
import { whatsappEnquiry } from '../utils/whatsapp';

export default function Contact() {
  const coordinates = '8.5561397,76.9290818';
  const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + coordinates;
  return (
    <div className="wrap contact-page">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact & Enquiries' }]} />
      <section className="contact-layout">
        <div>
          <SectionHeading as="h1" eyebrow="Contact & enquiries" title={<>Let’s talk <em>Velora.</em></>}>
            Ask about products, bulk pricing or distribution.
          </SectionHeading>
          <div className="contact-row"><Phone size={20} aria-hidden="true" /><div><h2>Call our team</h2><a href={company.phoneHref}>+91 {company.phone}</a></div></div>
          <div className="contact-row"><MapPin size={20} aria-hidden="true" /><div><h2>Find Velora</h2><address>{company.address}</address><a className="text-link" href={mapUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps</a></div></div>
          <iframe
            title="Velora location on Google Maps"
            src={'https://www.google.com/maps?q=' + coordinates + '&z=17&output=embed'}
            width="100%"
            height="300"
            style={{ border: 0, display: 'block', marginBottom: '1.6rem' }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a className="outline-button" href={whatsappEnquiry()}><MessageCircle size={18} aria-hidden="true" /> Open WhatsApp</a>
        </div>
        <ContactForm />
      </section>
    </div>
  );
}
