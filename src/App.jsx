import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import CursorRing from './components/CursorRing.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Loader from './components/Loader.jsx';
import PlanBand from './components/PlanBand.jsx';
import { SERVICES } from './data/services.js';
import useRoute, { savedScroll } from './hooks/useRoute.js';
import useSiteLinks from './hooks/useSiteLinks.js';
import { EMPTY_ENQUIRY } from './lib/enquiry.js';
import { jumpTo, refreshScroll, startSmoothScroll } from './lib/scroll.js';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import Privacy from './pages/Privacy.jsx';
import SectionPage from './pages/SectionPage.jsx';
import ServicePage from './pages/ServicePage.jsx';
import About from './sections/About.jsx';
import Contact from './sections/Contact.jsx';
import Industries from './sections/Industries.jsx';
import Insights from './sections/Insights.jsx';
import MediaNetwork from './sections/MediaNetwork.jsx';
import Services from './sections/Services.jsx';
import WhatIsPr from './sections/WhatIsPr.jsx';
import WhyPr from './sections/WhyPr.jsx';

const HOME_TITLE = document.title;
const planBand = <PlanBand id="plan-title" />;

// Pages made of the same sections the home page shows. The first section holds the page's h1.
const SECTION_PAGES = {
  '/about': {
    name: 'About',
    sections: (
      <>
        <About statement />
        <WhatIsPr />
        <WhyPr />
        {planBand}
      </>
    ),
  },
  '/services': {
    name: 'Services',
    sections: (
      <>
        <Services titleAs="h1" />
        {planBand}
      </>
    ),
  },
  '/media': {
    name: 'Outreach',
    sections: (
      <>
        <MediaNetwork titleAs="h1" />
        {planBand}
      </>
    ),
  },
  '/industries': {
    name: 'Industries',
    sections: (
      <>
        <Industries titleAs="h1" />
        {planBand}
      </>
    ),
  },
  '/insights': {
    name: 'Insights',
    sections: (
      <>
        <Insights titleAs="h1" />
        {planBand}
      </>
    ),
  },
};

// Lets a link such as "/contact?service=Public Relations" pre-select the enquiry form.
function firstEnquiry() {
  const wanted = new URLSearchParams(window.location.search).get('service');
  const known = SERVICES.some((service) => service.name === wanted);
  return known ? { ...EMPTY_ENQUIRY, service: wanted } : EMPTY_ENQUIRY;
}

export default function App() {
  const path = useRoute();
  // Kept here so a half-written enquiry survives moving between pages.
  const [enquiry, setEnquiry] = useState(firstEnquiry);
  const shownPath = useRef(path);
  useSiteLinks();

  useLayoutEffect(startSmoothScroll, []);

  useLayoutEffect(() => {
    if (shownPath.current === path) return;
    shownPath.current = path;
    refreshScroll();
    jumpTo(savedScroll());
  }, [path]);

  useEffect(() => {
    window.addEventListener('load', refreshScroll);
    // Text changes size when the fonts arrive, so the scenes are measured again.
    document.fonts.ready.then(refreshScroll);
    return () => window.removeEventListener('load', refreshScroll);
  }, []);

  const contact = { enquiry, onEnquiryChange: setEnquiry };
  const service = SERVICES.find((item) => item.path === path);
  let title;
  let page;
  if (path === '/') {
    page = <Home {...contact} />;
  } else if (service) {
    title = service.name;
    page = (
      <ServicePage
        key={path}
        service={service}
        onEnquire={() => setEnquiry({ ...enquiry, service: service.name })}
      />
    );
  } else if (SECTION_PAGES[path]) {
    title = SECTION_PAGES[path].name;
    page = (
      <SectionPage key={path} name={title}>
        {SECTION_PAGES[path].sections}
      </SectionPage>
    );
  } else if (path === '/contact') {
    title = 'Contact';
    page = (
      <SectionPage key={path} name={title}>
        <Contact titleAs="h1" {...contact} />
      </SectionPage>
    );
  } else if (path === '/privacy') {
    title = 'Privacy notice';
    page = <Privacy />;
  } else {
    title = 'Page not found';
    page = <NotFound />;
  }

  useEffect(() => {
    document.title = title ? `${title} | FORGE24` : HOME_TITLE;
  }, [title]);

  return (
    <>
      <Loader />
      <a
        href="#main"
        className="sr-only z-[300] bg-ember px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header path={path} />
      <main id="main" tabIndex={-1} className="outline-none">
        {page}
      </main>
      <Footer />
      <CursorRing />
    </>
  );
}
