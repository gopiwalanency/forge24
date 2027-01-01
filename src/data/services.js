import brandContent from '../assets/services/brand-content.webp';
import brandContentCard from '../assets/services/brand-content-card.webp';
import socialMedia from '../assets/services/social-media.webp';
import socialMediaCard from '../assets/services/social-media-card.webp';
import prMedia from '../assets/services/pr-media.webp';
import prMediaCard from '../assets/services/pr-media-card.webp';
import personalBranding from '../assets/services/personal-branding.webp';
import personalBrandingCard from '../assets/services/personal-branding-card.webp';
import reputationManagement from '../assets/services/reputation-management.webp';
import reputationManagementCard from '../assets/services/reputation-management-card.webp';

// The service pages, in menu order. "title" is [plain part, highlighted part]. "tagline" shows in the
// header's Services list. "photoFirst" puts the photo on the left. "how.look" picks the design of the
// four steps (see ServicePage.jsx): brand, social, press, stage or reputation.
export const SERVICES = [
  {
    path: '/services/brand-content',
    name: 'Brand & Content',
    tagline: 'Branding, brand storytelling and content writing',
    icon: 'brand-content',
    title: ['Brand', '& Content'],
    intro:
      'Every business has a story worth telling. The right one is remembered. We bring in the right specialists in branding, brand storytelling and content writing, and keep the work on course from the first brief to the final draft.',
    photo: {
      src: brandContent,
      card: brandContentCard,
      alt: 'A woman writing her story in a notebook at a bright café table',
    },
    how: {
      look: 'brand',
      title: ['How your story', 'takes shape.'],
      paragraphs: [
        'It starts with a conversation about why you began, who you serve and what makes you worth choosing. We turn that into a short, clear brief.',
        'A brand writer then shapes your message and puts it into words for your profiles, pitches and articles, so you sound like the same brand everywhere.',
      ],
      steps: [
        { title: 'Discover', text: 'Why you started, who you serve and what you want to be known for.' },
        { title: 'Define', text: 'One clear message, a tone of voice and the words that belong to you.' },
        { title: 'Write', text: 'Copy and content for your profiles, pitches and articles.' },
        { title: 'Refine', text: 'Your feedback goes in before anything is final.' },
      ],
    },
  },
  {
    path: '/services/social-media',
    name: 'Social Media Placement',
    tagline: 'Pages and creators your audience already follows',
    icon: 'social-media',
    title: ['Social Media', 'Placement'],
    intro:
      'People discover new brands while they scroll. We connect you with specialists who arrange social media placement with pages, creators and communities your audience already follows, and coordinate every step.',
    photo: {
      src: socialMedia,
      card: socialMediaCard,
      alt: 'Hands holding a phone filled with social and media apps',
    },
    photoFirst: true,
    how: {
      look: 'social',
      title: ['How a placement', 'goes live.'],
      paragraphs: [
        'Not every big page is the right page. We look at who follows it, how real the engagement is and whether your brand belongs there.',
        'You see the options, the cost and the content before anything goes live. Paid placements carry a clear paid label, so your audience always knows.',
      ],
      steps: [
        { title: 'Shortlist', text: 'Pages and creators your audience already follows.' },
        { title: 'Approve', text: 'You see the page, the post and the price first.' },
        { title: 'Publish', text: 'Your post or reel goes live, labelled if it is paid.' },
        { title: 'Report', text: 'Reach, clicks and comments, shown as they are.' },
      ],
    },
  },
  {
    path: '/services/pr-media',
    name: 'PR & Media',
    tagline: 'Press releases and media outreach',
    icon: 'pr-media',
    title: ['PR', '& Media'],
    intro:
      'When others tell your story, it carries more weight. We connect startups with PR specialists for press release writing, press release distribution and media outreach, and coordinate it all from the first angle to the final report.',
    photo: {
      src: prMedia,
      card: prMediaCard,
      alt: 'A business leader answering questions in a filmed media interview',
    },
    how: {
      look: 'press',
      title: ['How your news', 'reaches editors.'],
      paragraphs: [
        'News needs a reason to be news. We look for yours: a launch, a milestone, new funding, a useful number or a strong opinion.',
        'A PR specialist writes the release and approaches the media. Earned coverage is never guaranteed, as editors decide. If you choose a paid placement, we tell you the cost first and it is always labelled as paid.',
      ],
      steps: [
        { title: 'Angle', text: "What is new, true and worth a reader's time." },
        { title: 'Release', text: 'A press release with facts an editor can check.' },
        { title: 'Outreach', text: 'Sent to journalists who cover your field.' },
        { title: 'Follow-up', text: 'Questions answered, and results shared as they are.' },
      ],
    },
  },
  {
    path: '/services/personal-branding',
    name: 'Personal Branding',
    tagline: 'For founders, CEOs and experts',
    icon: 'personal-branding',
    title: ['Personal', 'Branding'],
    intro:
      'People trust people. We connect founders, CEOs and experts with personal branding specialists for LinkedIn profiles, interviews, podcasts, stages and awards, so the right people know your name and what you stand for.',
    photo: {
      src: personalBranding,
      card: personalBrandingCard,
      alt: 'A leader speaking to an audience from behind a lectern',
    },
    photoFirst: true,
    how: {
      look: 'stage',
      title: ['How a name', 'becomes known.'],
      paragraphs: [
        'People remember leaders who stand for something. We help you choose two or three topics you can speak on with real experience.',
        'Specialists then build your profile and approach hosts and organisers. Hosts and juries decide, so a slot or a win is never promised, and any fee is made clear first.',
      ],
      steps: [
        { title: 'Position', text: 'The topics you want your name tied to.' },
        { title: 'Profile', text: 'A sharp bio and a LinkedIn profile to match.' },
        { title: 'Speak', text: 'Interviews, podcasts and events that suit you.' },
        { title: 'Recognition', text: 'Awards worth entering, with honest entries.' },
      ],
    },
  },
  {
    path: '/services/reputation-management',
    name: 'Reputation Management',
    tagline: 'Present, consistent and true to who you are',
    icon: 'reputation-management',
    title: ['Reputation', 'Management'],
    intro:
      'People like to know a brand before they choose it. We connect you with online reputation management specialists who help you stay present, consistent and true to who you are, wherever people look you up.',
    photo: {
      src: reputationManagement,
      card: reputationManagementCard,
      alt: 'Hands on a laptop beside a five-star review bubble',
    },
    how: {
      look: 'reputation',
      title: ['How trust is', 'built and kept.'],
      paragraphs: [
        'A good reputation grows from good work, shared clearly. We start by understanding what you do well and how people see your brand today.',
        'A specialist then helps you keep your profiles up to date, stay in touch with your audience and share genuine customer feedback. Everything stays true to your work.',
      ],
      steps: [
        { title: 'Understand', text: 'What you do well and how people see you today.' },
        { title: 'Plan', text: 'What to share, and where to share it.' },
        { title: 'Build', text: 'Clear profiles, regular updates and genuine feedback.' },
        { title: 'Maintain', text: 'Steady care, so your brand stays consistent.' },
      ],
    },
  },
];
