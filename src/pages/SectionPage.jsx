import { useRef } from 'react';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import usePageMotion from '../hooks/usePageMotion.js';

// Frame for pages built from the shared sections in src/sections/. Leave out
// "name" on the home page, which has no breadcrumb.
export default function SectionPage({ name, children }) {
  const ref = useRef(null);
  usePageMotion(ref);

  return (
    <div ref={ref} className="section-page">
      {name ? (
        <div className="page-top shell">
          <Breadcrumbs current={name} />
        </div>
      ) : (
        <div className="page-rails" aria-hidden="true">
          <span />
          <span />
        </div>
      )}
      {children}
    </div>
  );
}
