import PlanBand from '../components/PlanBand.jsx';
import About from '../sections/About.jsx';
import Contact from '../sections/Contact.jsx';
import Film from '../sections/Film.jsx';
import Industries from '../sections/Industries.jsx';
import Insights from '../sections/Insights.jsx';
import MediaNetwork from '../sections/MediaNetwork.jsx';
import Services from '../sections/Services.jsx';
import WhatIsPr from '../sections/WhatIsPr.jsx';
import WhyPr from '../sections/WhyPr.jsx';
import SectionPage from './SectionPage.jsx';

// Shows every section. The same sections also have their own pages (see App.jsx).
export default function Home({ enquiry, onEnquiryChange }) {
  return (
    <SectionPage>
      <Film />
      <About />
      <WhatIsPr />
      <Services />
      <WhyPr />
      <MediaNetwork />
      <Industries />
      <PlanBand id="plan-title" />
      <Insights />
      <Contact enquiry={enquiry} onEnquiryChange={onEnquiryChange} />
    </SectionPage>
  );
}
