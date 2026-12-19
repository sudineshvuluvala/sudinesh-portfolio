export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <section className="band-paper section-padding pb-5">
      <div className="container">
        {eyebrow && <div className="mono-label accent-cobalt mb-2">{eyebrow}</div>}
        <h1 className="mb-2" style={{ fontSize: 'clamp(36px, 5vw, 58px)' }}>
          {title}
        </h1>
        {subtitle && (
          <p className="secondary-text mb-0" style={{ maxWidth: '680px', fontSize: '18px' }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
