// The six service pages, in menu order. "title" is [plain part, highlighted part].
export const SERVICES = [
  {
    path: '/services/public-relations',
    name: 'Public Relations',
    tagline: 'Media relations, press releases and coverage',
    icon: 'public-relations',
    title: ['Public', 'Relations'],
    intro:
      'How people see you shapes every decision they make about you. Clear, honest communication with the audiences that matter, planned as one connected programme.',
    photo: {
      src: 'https://images.unsplash.com/photo-1559523275-98fb3c56faf6?w=1400&q=75&auto=format&fit=crop',
      alt: 'Two people in a media interview at a table with microphones',
      credit: 'https://unsplash.com/photos/L3OV19xVi8Q',
    },
    how: {
      title: ['How public relations', 'works.'],
      paragraphs: [
        'Public relations starts with understanding how you are seen today and how you want to be seen. From there, a clear story and a few key messages are shaped for the people who matter most: customers, partners, investors or your community.',
        'The story is then shared consistently over time, through the channels those audiences already trust. Progress is reviewed honestly, and the approach is refined as you grow.',
        "Typical work includes media relations, press releases, interviews and expert commentary, media training and crisis communication. If you choose a sponsored or paid placement, we tell you upfront and it is published with the publication's own paid-content label. Earned coverage is never guaranteed.",
      ],
      steps: [
        { title: 'Listen', text: 'Goals, audiences and how you are seen today.' },
        { title: 'Shape', text: 'The story and messages that set you apart.' },
        { title: 'Communicate', text: 'Media relations, press releases and interviews.' },
        { title: 'Review', text: 'Honest reporting and refinement.' },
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
      'Every business has a story worth telling. The right one is remembered. The human, practical and surprising parts of your journey, shaped into one clear narrative.',
    photo: {
      src: 'https://images.unsplash.com/photo-1758876019523-efcda041410c?w=1400&q=75&auto=format&fit=crop',
      alt: 'A woman mapping a brand story on sticky notes',
      credit: 'https://unsplash.com/photos/6D7Up2DKipU',
    },
    how: {
      title: ['How brand storytelling', 'works.'],
      paragraphs: [
        'Brand storytelling begins with listening: to founders, teams and the moments that shaped the business. The most human and distinctive parts of that journey become one clear narrative.',
        'That narrative is then written for each place it will appear, from your website and profiles to articles, so every touchpoint tells the same story.',
      ],
      steps: [
        { title: 'Discover', text: 'Conversations with founders and teams.' },
        { title: 'Define', text: 'One core narrative, in plain words.' },
        { title: 'Create', text: 'Profiles, articles and copy for each channel.' },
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
      'Most people meet you online first. First impressions start there. One clear, consistent story across your website, social channels and online profiles.',
    photo: {
      src: 'https://images.unsplash.com/photo-1724754608903-79368ccef14a?w=1400&q=75&auto=format&fit=crop',
      alt: 'A person holding a phone with social media open',
      credit: 'https://unsplash.com/photos/U3aZtpM-Vfg',
    },
    how: {
      title: ['How digital communication', 'works.'],
      paragraphs: [
        'Digital communication starts with a look at what people find when they search for you or visit your channels. Gaps and inconsistencies are identified first.',
        'A simple plan follows: which channels matter, what to say on each and how often. Content is created in your voice, published on a steady rhythm and reviewed regularly.',
      ],
      steps: [
        { title: 'Audit', text: 'What people find when they look for you.' },
        { title: 'Plan', text: 'Channels, themes and a realistic calendar.' },
        { title: 'Publish', text: 'Content in your voice, on a steady rhythm.' },
        { title: 'Review', text: 'Keep what works, adjust the rest.' },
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
      'People trust people. A clear voice makes a leader credible. Founders and leaders sharing their thinking with clarity, for their teams, partners and wider audience.',
    photo: {
      src: 'https://images.unsplash.com/photo-1760420940953-3958ad9f6287?w=1400&q=75&auto=format&fit=crop',
      alt: 'A speaker presenting on stage',
      credit: 'https://unsplash.com/photos/jc-f1vKsDGw',
    },
    how: {
      title: ['How leadership communication', 'works.'],
      paragraphs: [
        'Leadership communication starts with the leader: their expertise, goals and comfort with visibility. A few themes they can speak on with real authority are agreed together.',
        'Profiles, articles and talking points are then built around those themes, and the voice is refined over time so it stays authentic and credible.',
        'Typical work includes bylined articles, speaking opportunities, LinkedIn thought leadership, award entries and media training. Award entries are judged on merit; we never sell a guaranteed win.',
      ],
      steps: [
        { title: 'Understand', text: 'Your expertise and your goals.' },
        { title: 'Position', text: 'The topics you speak on with authority.' },
        { title: 'Build', text: 'Articles, talks, award entries and bios.' },
        { title: 'Grow', text: 'Reviewed as your voice develops.' },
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
      'When people look you up, what they find shapes what they think. Understanding how you are seen, responding openly and building a steady record of accurate information.',
    photo: null,
    how: {
      title: ['How reputation management', 'works.'],
      paragraphs: [
        'Reputation management begins with an honest picture of what people see today, across search, news, reviews and social conversation.',
        'Feedback is answered openly and factual errors are corrected through proper channels. Over time, a steady record of genuine, accurate information is built and monitored, so new issues are spotted early.',
      ],
      steps: [
        { title: 'Audit', text: 'What people see today, wherever they look.' },
        { title: 'Respond', text: 'Honest replies and factual corrections.' },
        { title: 'Build', text: 'A steady flow of genuine information.' },
        { title: 'Monitor', text: 'Watch, report and act early.' },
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
      'How an organisation speaks shapes how much people trust it. Clear, consistent communication with employees, partners and the public, so everyone hears the same story.',
    photo: {
      src: 'https://images.unsplash.com/photo-1551911560-6fc5cc46e990?w=1400&q=75&auto=format&fit=crop',
      alt: 'A business leader presenting to colleagues in an office',
      credit: 'https://unsplash.com/photos/0XFemDSL7uc',
    },
    how: {
      title: ['How corporate communication', 'works.'],
      paragraphs: [
        'Corporate communication starts by agreeing what the organisation stands for and the few messages that matter most to its employees, partners and the public.',
        'Those messages are then shared consistently across announcements, internal updates, the website and leadership communication, and reviewed as the organisation grows.',
        'Typical work includes press releases and announcements, internal communication, stakeholder updates and crisis communication planning.',
      ],
      steps: [
        { title: 'Align', text: 'What the organisation stands for.' },
        { title: 'Define', text: 'A few clear, shared messages.' },
        { title: 'Communicate', text: 'Announcements, releases and internal updates.' },
        { title: 'Review', text: 'Refined as the organisation grows.' },
      ],
    },
  },
];
