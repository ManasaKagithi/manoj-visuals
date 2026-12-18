const SectionTitle = ({ eyebrow, title, description, align = 'center' }) => (
  <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
    {eyebrow && <p className="text-accent-orange text-sm font-semibold tracking-[0.25em] uppercase mb-3">{eyebrow}</p>}
    <h2 className="section-heading">{title}</h2>
    {description && <p className={`text-gray-400 mt-4 max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}>{description}</p>}
  </div>
);
export default SectionTitle;