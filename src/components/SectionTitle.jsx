export default function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="section-title-block">
      {eyebrow && <div className="mono-label gold-text">{eyebrow}</div>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
