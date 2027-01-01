import ContactSlot from '../components/ContactSlot.jsx';
import { CONFIG } from '../config.js';
import EnquiryForm from '../components/EnquiryForm.jsx';
import Section from '../components/Section.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

function ContactCell({ title, ...slot }) {
  return (
    <div className="cell text-center" data-slot-host>
      <h3 className="text-sm text-ash">{title}</h3>
      <div className="mt-3">
        <ContactSlot {...slot} />
      </div>
    </div>
  );
}

export default function Contact({ titleAs, enquiry, onEnquiryChange }) {
  return (
    <Section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden text-bone"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_50%_0%,rgba(237,23,52,0.14),transparent_70%)]"
      />
      <div className="shell">
        <SectionHeading
          id="contact-title"
          as={titleAs}
          eyebrow="Looking for a PR & marketing agency?"
          title="Tell us your story."
          accent="Let's build it."
        >
          Tell us about yourself and what you want to achieve. We will come back with a{' '}
          <b className="f24-hl">tailored plan</b> and everything you need to know about working with us. Based
          in Vadodara (Baroda), open to brands across Gujarat and India.
        </SectionHeading>
        <div className="mx-auto mt-14 max-w-3xl" data-reveal>
          <EnquiryForm values={enquiry} onChange={onEnquiryChange} />
        </div>
        <div className="grid-cells f24-reach mx-auto mt-14 max-w-4xl" data-reveal>
          <ContactCell
            title="Email"
            kind="email"
            linkClass="link-underline break-all text-lg font-semibold text-white"
          />
          <div className="cell text-center">
            <h3 className="text-sm text-ash">Address</h3>
            <address className="mt-3 not-italic">
              <a
                className="link-underline text-lg font-semibold text-white"
                href={CONFIG.addressUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {CONFIG.address.join(' ')}
              </a>
            </address>
          </div>
          <ContactCell title="WhatsApp" kind="whatsapp-button" />
          <ContactCell
            title="Follow"
            kind="socials"
            className="flex flex-wrap justify-center gap-x-6 gap-y-2"
            linkClass="link-underline text-white"
          />
        </div>
      </div>
    </Section>
  );
}
