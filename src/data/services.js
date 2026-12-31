import publicRelations from '../assets/services/public-relations.webp';
import publicRelationsCard from '../assets/services/public-relations-card.webp';
import brandStorytelling from '../assets/services/brand-storytelling.webp';
import brandStorytellingCard from '../assets/services/brand-storytelling-card.webp';
import digitalCommunication from '../assets/services/digital-communication.webp';
import digitalCommunicationCard from '../assets/services/digital-communication-card.webp';
import onScreenOnAir from '../assets/services/on-screen-on-air.webp';
import onScreenOnAirCard from '../assets/services/on-screen-on-air-card.webp';
import leadershipCommunication from '../assets/services/leadership-communication.webp';
import leadershipCommunicationCard from '../assets/services/leadership-communication-card.webp';
import speakingRecognition from '../assets/services/speaking-recognition.webp';
import speakingRecognitionCard from '../assets/services/speaking-recognition-card.webp';
import reputationManagement from '../assets/services/reputation-management.webp';
import reputationManagementCard from '../assets/services/reputation-management-card.webp';
import corporateCommunication from '../assets/services/corporate-communication.webp';
import corporateCommunicationCard from '../assets/services/corporate-communication-card.webp';

// The eight service pages, in menu order. "title" is [plain part, highlighted part].
// "photo.credit" links to the photographer's page; leave it out when no credit is needed.
export const SERVICES = [
  {
    path: '/services/public-relations',
    name: 'Public Relations',
    tagline: 'Media relations, press releases and coverage',
    icon: 'public-relations',
    title: ['Public', 'Relations'],
    intro:
      'How people see you shapes every decision they make about you. We plan clear, honest communication with the audiences that matter, as one connected programme.',
    photo: {
      src: publicRelations,
      card: publicRelationsCard,
      alt: 'A business leader answering questions in a filmed media interview',
    },
    how: {
      title: ['How public relations', 'works.'],
      paragraphs: [
        'We learn how you are seen today, then shape a clear story for the people who matter most to you.',
        'We share it through media relations, press releases and interviews. Earned coverage is never guaranteed, and paid placements are always labelled.',
      ],
      steps: [
        { title: 'Listen', text: 'How you are seen today.' },
        { title: 'Shape', text: 'The story only you can tell.' },
        { title: 'Communicate', text: 'Press, media and interviews.' },
        { title: 'Review', text: 'Honest, regular reports.' },
      ],
    },
  },
  {
    path: '/services/brand-storytelling',
    name: 'Brand Storytelling',
    tagline: 'The narrative behind your brand',
    icon: 'brand-storytelling',
    title: ['Brand', 'Storytelling'],
    intro:
      'Every business has a story worth telling. The right one is remembered. We shape the human, practical and surprising parts of your journey into one clear narrative.',
    photo: {
      src: brandStorytelling,
      card: brandStorytellingCard,
      alt: 'A woman writing her story in a notebook at a bright café table',
    },
    how: {
      title: ['How brand storytelling', 'works.'],
      paragraphs: [
        'We listen to your founders and teams, and find the moments that make your journey yours.',
        'Then we turn them into one clear story and tell it the same way on your website, profiles and articles.',
      ],
      steps: [
        { title: 'Discover', text: 'Your journey and your team.' },
        { title: 'Define', text: 'One story in plain words.' },
        { title: 'Create', text: 'Copy for every channel.' },
        { title: 'Refresh', text: 'Kept current as you grow.' },
      ],
    },
  },
  {
    path: '/services/digital-communication',
    name: 'Digital Communication',
    tagline: 'A consistent presence online',
    icon: 'digital-communication',
    title: ['Digital', 'Communication'],
    intro:
      'Most people meet you online before anywhere else. We give you one clear, consistent story across your website, social channels and online profiles.',
    photo: {
      src: digitalCommunication,
      card: digitalCommunicationCard,
      alt: 'Hands holding a phone filled with social and media apps',
    },
    how: {
      title: ['How digital communication', 'works.'],
      paragraphs: [
        'We look at what people find when they search for you, and fix the gaps first.',
        'Then we plan the right channels, create content in your voice and publish it on a steady schedule.',
      ],
      steps: [
        { title: 'Audit', text: 'What people find today.' },
        { title: 'Plan', text: 'Channels, themes and dates.' },
        { title: 'Publish', text: 'Content in your own voice.' },
        { title: 'Review', text: 'Keep what works.' },
      ],
    },
  },
  {
    path: '/services/on-screen-on-air',
    name: 'On-Screen & On-Air',
    tagline: 'TV interviews, video and podcasts',
    icon: 'on-screen-on-air',
    title: ['On-Screen', '& On-Air'],
    intro:
      'People trust a face and a voice. We help you find the right shows, prepare for the conversation and sound like yourself once you are on.',
    photo: {
      src: onScreenOnAir,
      card: onScreenOnAirCard,
      alt: 'Microphones, headphones and a sound mixer set up for a podcast',
      credit: 'https://unsplash.com/photos/_1J2AioiNC0',
    },
    how: {
      title: ['How on-air coverage', 'works.'],
      paragraphs: [
        'We find the TV, radio, video and podcast shows your audience already follows, and pitch a topic that suits each one.',
        'We prepare you for the questions and turn the best moments into short clips. Producers choose their guests, so a slot is never guaranteed, and paid slots are always made clear.',
      ],
      steps: [
        { title: 'Match', text: 'Shows that suit you.' },
        { title: 'Prepare', text: 'Key points and practice.' },
        { title: 'Appear', text: 'TV, video and podcasts.' },
        { title: 'Share', text: 'Clips for your channels.' },
      ],
    },
  },
  {
    path: '/services/leadership-communication',
    name: 'Leadership Communication',
    tagline: 'Clear voices for founders and leaders',
    icon: 'leadership-communication',
    title: ['Leadership', 'Communication'],
    intro:
      'People trust people. A clear voice makes a leader credible. We help founders and leaders share their thinking clearly with their teams, partners and wider audience.',
    photo: {
      src: leadershipCommunication,
      card: leadershipCommunicationCard,
      alt: 'A leader speaking to an audience from behind a lectern',
    },
    how: {
      title: ['How leadership communication', 'works.'],
      paragraphs: [
        'We find the few topics you can speak on with real authority.',
        'Then we build articles, talks and media training around them, in a voice that stays yours.',
      ],
      steps: [
        { title: 'Understand', text: 'Your expertise and goals.' },
        { title: 'Position', text: 'Topics you can own.' },
        { title: 'Build', text: 'Articles, talks and bios.' },
        { title: 'Grow', text: 'Reviewed as you develop.' },
      ],
    },
  },
  {
    path: '/services/speaking-recognition',
    name: 'Speaking & Recognition',
    tagline: 'Events, stages and awards',
    icon: 'speaking-recognition',
    title: ['Speaking', '& Recognition'],
    intro:
      'A good stage puts you in front of the right people, and a fair award gives them one more reason to trust you. We help you find both and prepare for them.',
    photo: {
      src: speakingRecognition,
      card: speakingRecognitionCard,
      alt: 'A long row of silver trophies on a table before a ceremony',
      credit: 'https://unsplash.com/photos/qk8R17BT5FY',
    },
    how: {
      title: ['How speaking and recognition', 'work.'],
      paragraphs: [
        'We shortlist the events, panels and awards that are respected in your field and worth your time.',
        'Then we write your proposals and entries from facts you can prove. Juries decide, so we never promise a win, and any fee is made clear first.',
      ],
      steps: [
        { title: 'Shortlist', text: 'Events and awards that fit.' },
        { title: 'Apply', text: 'Entries built on proof.' },
        { title: 'Prepare', text: 'The talk and the media.' },
        { title: 'Follow up', text: 'News and new contacts.' },
      ],
    },
  },
  {
    path: '/services/reputation-management',
    name: 'Reputation Management',
    tagline: 'Strengthening how you are seen',
    icon: 'reputation-management',
    title: ['Reputation', 'Management'],
    intro:
      'When people look you up, what they find shapes what they think. We help you understand how you are seen, respond openly and build a steady record of accurate information.',
    photo: {
      src: reputationManagement,
      card: reputationManagementCard,
      alt: 'Hands on a laptop beside a five-star review bubble',
    },
    how: {
      title: ['How reputation management', 'works.'],
      paragraphs: [
        'We start with an honest picture of what people see in search, news, reviews and social media.',
        'We help you reply openly, correct errors through proper channels and build a steady record of accurate information.',
      ],
      steps: [
        { title: 'Audit', text: 'What people see today.' },
        { title: 'Respond', text: 'Honest, factual replies.' },
        { title: 'Build', text: 'Accurate, genuine content.' },
        { title: 'Monitor', text: 'Spot issues early.' },
      ],
    },
  },
  {
    path: '/services/corporate-communication',
    name: 'Corporate Communication',
    tagline: 'One clear voice for your organisation',
    icon: 'corporate-communication',
    title: ['Corporate', 'Communication'],
    intro:
      'How an organisation speaks shapes how much people trust it. We keep communication with employees, partners and the public clear and consistent, so everyone hears the same story.',
    photo: {
      src: corporateCommunication,
      card: corporateCommunicationCard,
      alt: 'A woman presenting to her team around a boardroom table',
    },
    how: {
      title: ['How corporate communication', 'works.'],
      paragraphs: [
        'We agree on what your organisation stands for, and on the few messages that matter most to your people.',
        'Then we keep every announcement, internal update and press release consistent, and help you plan for a crisis.',
      ],
      steps: [
        { title: 'Align', text: 'What you stand for.' },
        { title: 'Define', text: 'A few shared messages.' },
        { title: 'Communicate', text: 'News, releases and updates.' },
        { title: 'Review', text: 'Refined as you grow.' },
      ],
    },
  },
];
