import useInView from '../hooks/useInView.js';

// Fades its content in the first time it scrolls into view. Pass a function as
// children to react to that moment, for example to start a counter.
export default function Reveal({ className = '', children, ...props }) {
  const [ref, inView] = useInView();
  return (
    <div {...props} ref={ref} className={`${className} rv${inView ? ' in' : ''}`.trim()}>
      {typeof children === 'function' ? children(inView) : children}
    </div>
  );
}
