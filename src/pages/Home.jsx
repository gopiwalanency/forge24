import { PlanBandZoom } from '../components/PlanBand.jsx';
import useScene from '../hooks/useScene.js';
import homeScene from '../lib/homeScene.js';
import About, { AboutScene } from '../sections/About.jsx';
import Contact from '../sections/Contact.jsx';
import Film from '../sections/Film.jsx';
import Industries from '../sections/Industries.jsx';
import MediaNetwork from '../sections/MediaNetwork.jsx';
import { ServicesScene } from '../sections/Services.jsx';
import WhyPr from '../sections/WhyPr.jsx';
import SectionPage from './SectionPage.jsx';

// One screen that stays in place while scrolling plays the film, services and about parts.
function OpeningScene() {
  const scene = useScene(homeScene);
  return (
    <div ref={scene} className="f24-act">
      <div className="f24-stage">
        <ServicesScene />
        <Film />
        <AboutScene />
      </div>
    </div>
  );
}

// The same sections also have their own pages (see App.jsx).
export default function Home({ enquiry, onEnquiryChange }) {
  return (
    <SectionPage>
      <OpeningScene />
      <About />
      <WhyPr />
      <MediaNetwork />
      <Industries />
      <PlanBandZoom id="plan-title" />
      <Contact enquiry={enquiry} onEnquiryChange={onEnquiryChange} />
    </SectionPage>
  );
}
