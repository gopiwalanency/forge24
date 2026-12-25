import brandLaunch from '../assets/cards/brand-launch.jpg';
import breakingStory from '../assets/cards/breaking-story.jpg';
import goLive from '../assets/cards/go-live.jpg';
import onAir from '../assets/cards/on-air.jpg';
import pressKit from '../assets/cards/press-kit.jpg';
import trustedVoices from '../assets/cards/trusted-voices.jpg';

// All editable site copy lives in this file.

export const PAGES = ['home', 'about', 'services', 'public-media-relations', 'contact'];

export const SERVICES = [
  {
    slug: 'corporate-reputation-advisory',
    title: 'Corporate Reputation Management',
    summary:
      'We build resilient brand perception through strategic positioning, trusted visibility and agile reputation control.',
    highlights: ['Reputation Mapping', 'Stakeholder Trust'],
    deliverables: ['Reputation audits', 'Stakeholder engagement', 'Leadership positioning', 'Perception tracking'],
  },
  {
    slug: 'strategic-communication',
    title: 'Strategic Communication & Thought Leadership',
    summary:
      'Clear, data-driven communication systems that align purpose, messaging and audience engagement.',
    highlights: ['Message Architecture', 'Communication Design'],
    deliverables: ['Message frameworks', 'Thought-leadership programs', 'Executive communication', 'Internal communication'],
  },
  {
    slug: 'experiential-pr-events',
    title: 'Experiential PR & Brand Launches',
    summary: 'Immersive experiences that connect audiences, spark conversation and elevate your presence.',
    highlights: ['Event Storycraft', 'Audience Immersion'],
    deliverables: ['Brand launch events', 'Press conferences', 'Experiential activations', 'Media meets and roundtables'],
  },
  {
    slug: 'digital-influence-pr',
    title: 'Digital & Influence PR',
    summary: 'We amplify your voice through digital ecosystems, creators and always-on engagement.',
    highlights: ['Influence Strategy', 'Digital Reach'],
    deliverables: ['Influencer partnerships', 'Social media PR', 'Online reputation management', 'Digital media outreach'],
  },
  {
    slug: 'crisis-communication',
    title: 'Crisis Communication & Risk Mitigation',
    summary:
      'Fast, precise guidance that protects reputation, stabilizes narratives and restores confidence.',
    highlights: ['Rapid Response', 'Narrative Control'],
    deliverables: ['Crisis readiness plans', 'Rapid response desk', 'Spokesperson briefing', 'Post-crisis recovery'],
  },
  {
    slug: 'content-storytelling',
    title: 'Content & Narrative Development',
    summary:
      'Content systems that shape identity, build loyalty and strengthen messaging across channels.',
    highlights: ['Story Architecture', 'Multi-Channel Content'],
    deliverables: ['Press releases and articles', 'Brand storytelling', 'Case studies and reports', 'Video and social content'],
  },
];

export const FAQS = [
  { question: 'How quickly can we start?', answer: 'Most engagements begin within a week of the discovery call.' },
  {
    question: 'How do you measure results?',
    answer: 'We report on coverage, reach, sentiment and share of voice against goals agreed up front.',
  },
];

// Photo credits: see README.
export const REEL_CARDS = [
  { title: 'ON AIR 24/7', tag: 'ALWAYS ON', image: onAir },
  { title: 'BREAKING STORY', tag: 'NEWS', image: breakingStory },
  { title: 'PRESS KIT', tag: 'MEDIA', image: pressKit },
  { title: 'BRAND LAUNCH', tag: 'LAUNCH', image: brandLaunch },
  { title: 'TRUSTED VOICES', tag: 'TRUST', image: trustedVoices },
  { title: 'GO LIVE', tag: 'LIVE', image: goLive },
];

// Sample figures: replace with the agency's real numbers.
export const STATS = [
  { value: 15, label: 'Years of PR practice' },
  { value: 50, label: 'Professionals' },
  { value: 400, label: 'Clients served' },
  { value: 24, label: 'Hours, every day' },
];

export const VALUES = [
  { title: 'Brand', text: 'We shape powerful narratives rooted in clarity, positioning and purpose.' },
  {
    title: 'Trust',
    text: 'We build credibility through transparent communication and long-term stakeholder alignment.',
  },
  { title: 'Impact', text: 'We focus on measurable outcomes: visibility, influence and reputation strength.' },
];

export const PROCESS_TABS = [
  {
    title: 'Discovery',
    text: 'We learn your business, audience and landscape.',
    points: ['Stakeholder and media audit', 'Competitor and sentiment scan', 'Goal and KPI alignment'],
  },
  {
    title: 'Strategy',
    text: 'We turn insight into a clear plan.',
    points: ['Positioning and key messages', 'Channel and media roadmap', 'Calendar and budget'],
  },
  {
    title: 'Execution',
    text: 'Our team delivers across every touchpoint.',
    points: ['Press, content and events', 'Spokesperson preparation', 'Real-time media monitoring'],
  },
  {
    title: 'Evaluation',
    text: 'We measure what moved and refine.',
    points: ['Coverage and reach reports', 'Sentiment and share of voice', 'Quarterly strategy reviews'],
  },
];

export const STEPS = [
  { title: 'Understand', text: 'Insight before ideas.' },
  { title: 'Strategize', text: 'Clear goals and messaging.' },
  { title: 'Execute', text: 'Creative, timely delivery.' },
  { title: 'Measure', text: 'Reputation gain, quantified.' },
];

export const EDGE_POINTS = [
  'We manage perception, not just communication',
  'National reach with regional intelligence',
  'Relationship-first philosophy',
  'Data-driven strategy with creative execution',
  'Ethical, transparent, consistent delivery',
];

// Sample testimonials: replace with real client quotes.
export const TESTIMONIALS = [
  {
    quote: '“Forge 24 made our launch feel effortless. The coverage spoke for itself.”',
    source: 'Sample testimonial · Marketing Head, Healthcare brand',
  },
  {
    quote: '“Responsive, strategic and always a step ahead of the news cycle.”',
    source: 'Sample testimonial · Director, Education group',
  },
  {
    quote: '“Our reputation stayed steady through a difficult quarter. That’s the Forge difference.”',
    source: 'Sample testimonial · CEO, Manufacturing company',
  },
];

export const INSIGHTS = [
  {
    title: 'Press & Media Outreach',
    text: 'Targeted pitching, press releases and media kits that get noticed.',
  },
  {
    title: 'Editorial Partnerships',
    text: 'Bylines, interviews and features that position your leaders as voices of authority.',
  },
  { title: 'Media Monitoring', text: 'Real-time tracking of coverage, sentiment and share of voice.' },
];
