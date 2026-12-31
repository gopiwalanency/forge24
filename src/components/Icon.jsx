const SHAPES = {
  'public-relations': (
    <>
      <path d="M4 5h11a2 2 0 012 2v6a2 2 0 01-2 2H9l-4 3v-3H4a2 2 0 01-2-2V7a2 2 0 012-2z" />
      <path d="M19 9h1a2 2 0 012 2v6a2 2 0 01-2 2h-1v2l-3-2h-4" />
    </>
  ),
  'brand-storytelling': (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" />
    </>
  ),
  'digital-communication': (
    <>
      <rect x="6" y="2" width="12" height="20" rx="3" />
      <path d="M12 15.5s-3-1.8-3-4a1.6 1.6 0 013-.8 1.6 1.6 0 013 .8c0 2.2-3 4-3 4zM11 19h2" />
    </>
  ),
  'on-screen-on-air': (
    <>
      <rect x="2" y="6" width="20" height="14" rx="3" />
      <path d="M8 2l4 4 4-4" />
      <path d="M10 10.2v5.6l5-2.8z" />
    </>
  ),
  'speaking-recognition': (
    <>
      <path d="M7 4h10v5a5 5 0 01-10 0z" />
      <path d="M7 5H4a3 3 0 003 5M17 5h3a3 3 0 01-3 5M12 14v6M8 21h8" />
    </>
  ),
  'leadership-communication': (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-1a6 6 0 0112 0v1" />
      <path d="M19 3l.8 1.7 1.7.3-1.2 1.2.3 1.8-1.6-.9-1.6.9.3-1.8L16.5 5l1.7-.3z" />
    </>
  ),
  'reputation-management': (
    <>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
  'corporate-communication': (
    <>
      <path d="M4 21V7l8-4 8 4v14" />
      <path d="M9 21v-5h6v5M8 10h2M14 10h2M8 13.5h2M14 13.5h2" />
    </>
  ),
  founders: (
    <>
      <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.3l6-.7z" />
    </>
  ),
  startups: (
    <>
      <path d="M12 2c4 3 5 8 4 13H8C7 10 8 5 12 2z" />
      <path d="M8 13l-3 4h3M16 13l3 4h-3M10 18c0 2 1 3 2 4 1-1 2-2 2-4" />
    </>
  ),
  entrepreneurs: (
    <>
      <path d="M4 20V14M10 20V10M16 20V6" />
      <path d="M14 4h6v6M20 4l-7 7" />
    </>
  ),
  'business-owners': (
    <>
      <path d="M3 9l1.5-5h15L21 9" />
      <path d="M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0" />
      <path d="M5 12v8h14v-8M10 20v-5h4v5" />
    </>
  ),
  lawyers: (
    <>
      <path d="M4 5h16v10H9l-5 4z" />
      <path d="M8 9h8M8 12h5" />
    </>
  ),
  creators: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M10 9v6l5-3z" />
    </>
  ),
  artists: (
    <>
      <path d="M12 3a9 9 0 100 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 004-4c0-4.5-4-8-9-8z" />
      <circle cx="7.5" cy="11" r="1" />
      <circle cx="10" cy="7" r="1" />
      <circle cx="15" cy="7.5" r="1" />
    </>
  ),
  entertainers: (
    <>
      <circle cx="15" cy="7" r="4" />
      <path d="M12.2 9.8L4 18l2 2 8.2-8.2" />
    </>
  ),
  athletes: (
    <>
      <circle cx="12" cy="13" r="8" />
      <path d="M12 13V9M10 2h4M12 2v3" />
    </>
  ),
  chefs: (
    <>
      <path d="M7 14a4 4 0 01-.5-8 5 5 0 019.9-1A4 4 0 0117 14" />
      <path d="M7 14v6h10v-6" />
    </>
  ),
  educators: (
    <>
      <path d="M2 9l10-5 10 5-10 5z" />
      <path d="M6 11v5c4 3 8 3 12 0v-5M22 9v6" />
    </>
  ),
  doctors: (
    <>
      <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" />
    </>
  ),
  more: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),
  visibility: (
    <>
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  trust: (
    <>
      <path d="M4 12l4 4 8-8" />
      <path d="M8 12l4 4 8-8" />
    </>
  ),
  recall: (
    <>
      <path d="M12 3a6 6 0 00-3 11.2V17h6v-2.8A6 6 0 0012 3zM9.5 21h5" />
    </>
  ),
};

export default function Icon({ name, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {SHAPES[name]}
    </svg>
  );
}
