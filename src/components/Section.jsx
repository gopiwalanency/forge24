export default function Section({ visible, style, children, ...props }) {
  return (
    <section {...props} style={visible ? style : { ...style, display: 'none' }}>
      {children}
    </section>
  );
}
