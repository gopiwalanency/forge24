// as: "h1" when the section opens its own page, otherwise "h2".
export default function SectionHeading({ id, as: Title = 'h2', eyebrow, title, accent, children }) {
  return (
    <div className="text-center" data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <Title id={id} className="display display-lg mx-auto mt-4 max-w-[18ch] text-white" data-reveal-heading>
        {title} <span className="accent">{accent}</span>
      </Title>
      {children && (
        <p className="mx-auto mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-bone/70">{children}</p>
      )}
    </div>
  );
}
