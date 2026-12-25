import { Fragment } from 'react';

export default function Breadcrumbs({ parents = [], current }) {
  return (
    <nav aria-label="Breadcrumb" className="sv-crumbs">
      {[{ path: '/', label: 'Home' }, ...parents].map((page) => (
        <Fragment key={page.path}>
          <a href={page.path}>{page.label}</a>
          <span aria-hidden="true">/</span>
        </Fragment>
      ))}
      <span aria-current="page">{current}</span>
    </nav>
  );
}
