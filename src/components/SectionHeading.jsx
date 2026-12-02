export function Reveal({ children, className = '' }) {
  return <div className={className}>{children}</div>;
}

export default function SectionHeading({ eyebrow, title, children, as: Heading = 'h2' }) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Heading>{title}</Heading>
      {children && <p>{children}</p>}
    </div>
  );
}
