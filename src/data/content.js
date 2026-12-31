import credibility from '../assets/why-pr/credibility.webp';
import recall from '../assets/why-pr/recall.webp';
import trust from '../assets/why-pr/trust.webp';
import visibility from '../assets/why-pr/visibility.webp';

// The photo cards in the Why PR section.
export const BENEFITS = [
  {
    icon: 'visibility',
    title: 'Visibility',
    text: 'Be found where your audience already looks.',
    photo: visibility,
    alt: 'A person on a dark stage under a red spotlight, facing a full arena',
  },
  {
    icon: 'reputation-management',
    title: 'Credibility',
    text: 'Respected voices give your story weight.',
    photo: credibility,
    alt: 'A person reading a newspaper by a window',
  },
  {
    icon: 'trust',
    title: 'Trust',
    text: 'One consistent story builds belief over time.',
    photo: trust,
    alt: 'A team with their hands stacked together',
  },
  {
    icon: 'recall',
    title: 'Recall',
    text: 'Be the name people remember and recommend.',
    photo: recall,
    alt: 'One person in a red coat standing still in a blurred, dark crowd',
  },
];

// Photographers credited in the footer. All photos are on Unsplash.
export const PHOTO_CREDITS = [
  { name: 'Priscilla Du Preez', id: 'GgtxccOjIXE' },
  { name: 'Rineshkumar Ghirao', id: 'UdDjFekHQuk' },
  { name: 'Árpád Czapp', id: 'Cg94g0QFHv4' },
  { name: 'Flipsnack', id: 'vKhHs0ZUP5Q' },
  { name: 'Sergey Zolkin', id: '_UeY8aTI6d0' },
  { name: 'Christina @ wocintechchat.com', id: 'Q80LYxv_Tbs' },
  { name: 'Hc Digital', id: '_1J2AioiNC0' },
  { name: 'Xavier Praillet', id: 'qk8R17BT5FY' },
  { name: 'Fotografía Editorial', id: 'bZfu7Tmtu90' },
];

// Chapters of the animated film in the hero.
export const FILM_CHAPTERS = [
  {
    name: 'Unknown',
    seconds: 6,
    text: 'Maya is brilliant at what she does. Search her name, and nothing comes up.',
  },
  { name: 'Story', seconds: 6, text: 'PR finds the story only she can tell and shows why it matters.' },
  {
    name: 'Audience',
    seconds: 6,
    text: 'Marketing finds the people who need to hear it and meets them where they already are.',
  },
  { name: 'Attention', seconds: 6, text: 'Her story shows up where they look. People start to notice.' },
  {
    name: 'Credibility',
    seconds: 6,
    text: 'When others tell her story, it carries weight. That credibility is earned.',
  },
  {
    name: 'Trust',
    seconds: 6,
    text: 'One clear message, everywhere, every time. Attention turns into trust.',
  },
  { name: 'Growth', seconds: 6, text: 'Trust opens doors: enquiries, partnerships, invitations to speak.' },
  {
    name: 'Reputation',
    seconds: 8,
    text: 'Search her name now, and a story people trust comes up. That is reputation.',
  },
];
