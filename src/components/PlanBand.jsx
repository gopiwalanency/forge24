import useScene from '../hooks/useScene.js';
import { planZoom } from '../lib/sectionScenes.js';
import Button from './Button.jsx';
import ContactSlot from './ContactSlot.jsx';

export default function PlanBand({ id }) {
  return (
    <section aria-labelledby={id} className="plan-band relative isolate overflow-hidden">
      <div className="shell relative flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-20">
        <div>
          <h2 id={id} className="display display-md max-w-[18ch] text-white">
            Not sure where to start?
          </h2>
          <p className="mt-3 max-w-xl text-white/85">
            Tell us about your story and your goals. We will share a tailored plan and the details of how we
            can help, with no obligation.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href="/contact" variant="ink" arrow>
            Get a tailored plan
          </Button>
          <ContactSlot kind="whatsapp-button" />
        </div>
      </div>
    </section>
  );
}

// The home page version, which opens up to fill the screen as it arrives.
export function PlanBandZoom({ id }) {
  const wrap = useScene(planZoom);
  return (
    <div ref={wrap} className="f24-plan">
      <div className="f24-plan-stage">
        <PlanBand id={id} />
      </div>
    </div>
  );
}
