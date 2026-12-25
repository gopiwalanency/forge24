import CardGrid from '../components/CardGrid.jsx';
import Section from '../components/Section.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { PR_BASICS } from '../data/content.js';

export default function WhatIsPr() {
  return (
    <Section id="what-is-pr" aria-labelledby="what-title">
      <div className="shell">
        <SectionHeading
          id="what-title"
          eyebrow="PR and communication"
          title="How people come to know and"
          accent="trust you."
        >
          Public relations is the work of shaping how people see you: what they read, what they hear and what
          they believe about you, long before they ever meet you.
        </SectionHeading>
        <CardGrid items={PR_BASICS} />
      </div>
    </Section>
  );
}
