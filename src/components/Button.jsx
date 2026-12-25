import Magnetic from './Magnetic.jsx';

// variant: "ember" (red), "ghost" (outline) or "ink" (black).
export default function Button({ href, variant = 'ember', arrow = false, onClick, children }) {
  return (
    <Magnetic>
      <a href={href} className={`btn btn-${variant}`} onClick={onClick}>
        <span>{children}</span>
        {arrow && (
          <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true" className="shrink-0">
            <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        )}
      </a>
    </Magnetic>
  );
}
