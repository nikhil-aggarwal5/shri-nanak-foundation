export const SITE_URL = 'https://shrinanakfoundation.org';
export const SITE_NAME = 'Shri Nanak Foundation';
export const DEFAULT_IMAGE = `${SITE_URL}/assets/img/collage.jpg`;

export interface PageSeo {
  title: string;
  description: string;
  image?: string;
}

/** SEO metadata per route path (without leading slash). */
export const PAGE_SEO: Record<string, PageSeo> = {
  '': {
    title: 'Shri Nanak Foundation | Best Charitable Trust in Delhi NCR',
    description:
      'Shri Nanak Foundation is a public charitable trust in Delhi NCR working for education, healthcare, MSME support, environmental protection and cultural preservation.',
  },
  'about-us': {
    title: 'About Us | Shri Nanak Foundation',
    description:
      'Learn about the vision, mission and motto of Shri Nanak Foundation, a charitable trust empowering underserved communities through education, healthcare and social welfare.',
  },
  msme: {
    title: 'MSME Support & Awareness Camps in Delhi | Shri Nanak Foundation',
    description:
      'Free MSME support in Delhi: Udyam and GeM registration, PMEGP and Mudra loan guidance, delayed payment filing and on-ground MSME awareness camps by Shri Nanak Foundation.',
    image: `${SITE_URL}/assets/img/msme.png`,
  },
  events: {
    title: 'Events & Social Initiatives | Shri Nanak Foundation',
    description:
      'Upcoming and past events by Shri Nanak Foundation: free Tally training, health checkup camps, yoga day, blanket donation drives, sports conferences and more.',
    image: `${SITE_URL}/assets/img/event.jpeg`,
  },
  'media-coverage': {
    title: 'Media Coverage | Shri Nanak Foundation',
    description:
      'Newspaper and media coverage of Shri Nanak Foundation, including the Ram Lalla Rath Yatra 2024 in Punjab Kesari, Amar Ujala and Hindustan.',
    image: `${SITE_URL}/assets/img/media-bg.jpg`,
  },
  gallery: {
    title: 'Photo Gallery | Shri Nanak Foundation',
    description:
      'Photos from the community drives, health camps, celebrations and events organised by Shri Nanak Foundation in Delhi.',
  },
  donation: {
    title: 'Donate | Shri Nanak Foundation',
    description:
      'Support the work of Shri Nanak Foundation. Donate to help education, healthcare and social welfare initiatives for underserved communities in Delhi.',
    image: `${SITE_URL}/assets/img/donation-bg.jpg`,
  },
};

/** SEO metadata for /events/:id */
export const EVENT_SEO: Record<string, PageSeo> = {
  '0': {
    title: 'Free Tally Training Program | Shri Nanak Foundation',
    description:
      'Free Tally training by Shri Nanak Foundation: practical, industry-oriented sessions with expert trainers and placement assistance for students, job seekers and small business owners.',
    image: `${SITE_URL}/assets/img/events/tally.jpeg`,
  },
  '1': {
    title: 'Sports Conference with Delhi Cestoball Association, 2nd August 2024 | Shri Nanak Foundation',
    description:
      'Shri Nanak Foundation and the Delhi Cestoball Association promote sports and outdoor activity among children to counter the effects of excessive screen time.',
    image: `${SITE_URL}/assets/img/events/cestoball-aug/cesto-1.jpeg`,
  },
  '2': {
    title: 'Mega Health Checkup Camp, 1st July 2024 | Shri Nanak Foundation',
    description:
      'Free health checkup camp at Bahubali Park, Anand Vihar, Delhi, organised by Shri Nanak Foundation with Indraprastha Apollo Hospital.',
    image: `${SITE_URL}/assets/img/events/health-july-24/health-camp-1.jpeg`,
  },
  '3': {
    title: 'International Yoga Day Celebration, 21st June 2024 | Shri Nanak Foundation',
    description:
      'Yoga sessions, meditation, pranayama and health checkups at Bahubali Park, Anand Vihar, Delhi on International Yoga Day 2024.',
    image: `${SITE_URL}/assets/img/events/yoga-june-24/yoga-june-2.jpeg`,
  },
  '4': {
    title: 'Shobha Yatra, 21st January 2024 | Shri Nanak Foundation',
    description:
      'A grand Shobha Yatra organised by Shri Nanak Foundation in Delhi celebrating the installation of Lord Shri Ram in Ayodhya.',
    image: `${SITE_URL}/assets/img/events/shobha-yatra/shobha-yatra-3.jpeg`,
  },
  '5': {
    title: 'Blanket Donation Drive, 7th January 2024 | Shri Nanak Foundation',
    description:
      'Shri Nanak Foundation distributed 500 blankets to people in need during the winter, bringing warmth and hope to the community.',
    image: `${SITE_URL}/assets/img/events/blanket-24/blanket-24-3.jpeg`,
  },
  '6': {
    title: 'Mega Health Checkup Camp, 17th December 2023 | Shri Nanak Foundation',
    description:
      'A Mega Health Checkup Camp by Shri Nanak Foundation that provided healthcare services to more than 250 people in Delhi.',
  },
};
