import CardGrid from '../components/CardGrid.jsx';
import Section from '../components/Section.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { BENEFITS } from '../data/content.js';

export default function WhyPr() {
  return (
    <Section id="why-pr" aria-labelledby="why-title">
      <div className="shell">
        <SectionHeading id="why-title" eyebrow="Why PR" title="What good PR" accent="does for you.">
          PR is how people get to know you through voices they already trust. Marketing makes sure the right
          people hear it. Together, here is what that gives you.
        </SectionHeading>
        <CardGrid items={BENEFITS} columns={3} />
      </div>
    </Section>
  );
}
