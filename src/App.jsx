import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Loader from './components/Loader.jsx';
import useHashRoute from './hooks/useHashRoute.js';
import About from './sections/About.jsx';
import Contact from './sections/Contact.jsx';
import Edge from './sections/Edge.jsx';
import Hero from './sections/Hero.jsx';
import Insights from './sections/Insights.jsx';
import Process from './sections/Process.jsx';
import ServiceDetail from './sections/ServiceDetail.jsx';
import Services from './sections/Services.jsx';
import Testimonials from './sections/Testimonials.jsx';

// Sections stay mounted and are hidden when their page is not active, so
// scroll-in animations play once and a half-written enquiry is not lost.
export default function App() {
  const { page, service } = useHashRoute();
  const on = (...pages) => pages.includes(page);

  return (
    <>
      <Loader />
      <Header />
      <main id="top">
        <Hero visible={on('home')} />
        <About visible={on('home', 'about')} />
        <Services visible={on('home', 'services')} />
        <Process visible={on('home', 'about')} />
        <Edge visible={on('home', 'about')} />
        <Testimonials visible={on('home')} />
        {service && <ServiceDetail key={service.slug} service={service} />}
        <Insights visible={on('public-media-relations')} />
        <Contact visible={on('home', 'contact')} />
      </main>
      <Footer />
    </>
  );
}
