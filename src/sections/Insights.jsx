import Button from '../components/Button.jsx';
import Section from '../components/Section.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { ARTICLES } from '../data/content.js';

function Cover({ category, cover }) {
  return (
    <div
      className="brushed relative overflow-hidden aspect-[16/9] rounded-2xl transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[0.985]"
      style={{ background: cover.background }}
      aria-hidden="true"
    >
      <div className="absolute inset-0" style={{ background: cover.gradient }} />
      <div
        className="absolute -top-[10%] h-[120%] w-[2px] bg-ember shadow-[0_0_24px_6px_rgba(237,23,52,0.5)]"
        style={{ left: cover.beam.left, transform: `rotate(${cover.beam.rotate})` }}
      />
      <span className="absolute bottom-4 left-5 right-5 font-display text-[clamp(2.5rem,7vw,5rem)] uppercase leading-[0.85] text-white/[0.07]">
        {category}
      </span>
    </div>
  );
}

export default function Insights({ titleAs }) {
  return (
    <Section id="insights" aria-labelledby="insights-title">
      <div className="shell">
        <SectionHeading
          id="insights-title"
          as={titleAs}
          eyebrow="Insights"
          title="Stories, perspectives and"
          accent="conversations."
        />
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {ARTICLES.map((article) => (
            <article className="group relative" key={article.title} data-reveal>
              <Cover {...article} />
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ash">
                <span className="font-semibold text-ember-text">{article.category}</span>
                <span className="border border-dashed border-white/30 px-2 py-0.5 text-xs font-semibold text-bone/70">
                  Coming soon
                </span>
              </div>
              <h3 className="mt-3 font-display text-[clamp(1.6rem,2vw,1.95rem)] uppercase leading-[0.98] text-white">
                {article.title}
              </h3>
            </article>
          ))}
        </div>
        <div className="mt-12 text-center" data-reveal>
          <Button href="/contact" variant="ghost" arrow>
            Suggest a topic
          </Button>
        </div>
      </div>
    </Section>
  );
}
