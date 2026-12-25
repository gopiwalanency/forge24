// A home page section with the ruled edges and corner marks.
export default function Section({ className = '', children, ...props }) {
  return (
    <section {...props} className={`sec ruled ${className} bg-ink`.replace(/\s+/g, ' ')}>
      <span className="plus plus-l" aria-hidden="true" />
      <span className="plus plus-r" aria-hidden="true" />
      {children}
    </section>
  );
}
