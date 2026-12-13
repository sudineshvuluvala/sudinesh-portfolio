export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <section className="section-padding pb-4">
      <div className="container">
        {eyebrow && <div className="mono-label gold-text mb-2">{eyebrow}</div>}
        <h1 className="mb-2">{title}</h1>
        {subtitle && (
          <p className="secondary-text mb-0" style={{ maxWidth: '680px' }}>
            {subtitle}
          </p>
        )}
      </div>
      <div className="section-hairline mt-4" aria-hidden="true" />
    </section>
  );
}
