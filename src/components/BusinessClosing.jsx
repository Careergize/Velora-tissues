import { Link } from 'react-router-dom';
import SectionHeading from './SectionHeading';
import { enquiryPath } from '../data/products';

export function BusinessActions({ quotation = false }) {
  return (
    <div className="actions">
      <Link className="button" to={enquiryPath({ intent: 'bulk' })}>{quotation ? 'Request a Quotation' : 'Request bulk pricing'}</Link>
      <Link className="text-link" to={enquiryPath({ intent: 'distributor' })}>Become a Distributor</Link>
    </div>
  );
}

export default function BusinessClosing() {
  return (
    <section className="business-closing">
      <div className="wrap business-closing-grid">
        <div className="business-closing-copy">
          <SectionHeading eyebrow="Velora for Business" title={<>Quality essentials.<br /><em>Lasting partnerships.</em></>}>
            Dependable hygiene solutions for hospitality, retail, workplaces and distribution partners.
          </SectionHeading>
          <BusinessActions quotation />
        </div>
        <img
          className="business-closing-image"
          src="/images/business-hospitality-1120.webp"
          srcSet="/images/business-hospitality-640.webp 640w, /images/business-hospitality-1120.webp 1120w"
          sizes="(max-width: 760px) 92vw, (max-width: 1440px) 46vw, 672px"
          alt="Illustrative hospitality setting with a ceramic tissue dispenser on a sunlit walnut console"
          width="1120"
          height="1400"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
