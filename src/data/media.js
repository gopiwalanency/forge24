import theEconomicTimes from '../assets/media/the-economic-times.webp';
import moneycontrol from '../assets/media/moneycontrol.svg';
import yourstory from '../assets/media/yourstory.svg';
import aajTak from '../assets/media/aaj-tak.webp';
import theHindu from '../assets/media/the-hindu.webp';
import fortuneIndia from '../assets/media/fortune-india.webp';
import forbesIndia from '../assets/media/forbes-india.webp';
import financialExpress from '../assets/media/financial-express.webp';
import etNow from '../assets/media/et-now.webp';
import dna from '../assets/media/dna.webp';
import hindustanTimes from '../assets/media/hindustan-times.webp';
import timesOfIndia from '../assets/media/times-of-india.webp';

// Two rows of logos that scroll in opposite directions.
export const MEDIA_ROWS = [
  {
    reverse: false,
    speed: '96s',
    logos: [
      { name: 'The Economic Times', src: theEconomicTimes },
      { name: 'Moneycontrol', src: moneycontrol },
      { name: 'YourStory', src: yourstory },
      { name: 'Aaj Tak', src: aajTak },
      { name: 'The Hindu', src: theHindu },
      { name: 'Fortune India', src: fortuneIndia },
    ],
  },
  {
    reverse: true,
    speed: '112s',
    logos: [
      { name: 'Forbes India', src: forbesIndia },
      { name: 'Financial Express', src: financialExpress },
      { name: 'ET Now', src: etNow },
      { name: 'DNA', src: dna },
      { name: 'Hindustan Times', src: hindustanTimes },
      { name: 'Times of India', src: timesOfIndia },
    ],
  },
];
