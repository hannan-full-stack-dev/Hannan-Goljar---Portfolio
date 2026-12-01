/* ==========================================================================
   SERVICES DATA

   প্রতিটা service একটা project এর সাথে বাঁধা (projectId → data/projects.js এর id)।
   তাই project এর image, live link আর GitHub link একবারই (projects.js এ) বদলালে
   Services page এও নিজে থেকে বদলে যাবে।
   ========================================================================== */

export const SERVICES_LEAD =
  'I take on four kinds of projects as a freelance full-stack developer. Each one links to a live project you can open and try.';

export const SERVICES = [
  {
    id: 'websites',
    title: 'Responsive websites and landing pages',
    summary: 'Fast, mobile-first sites for businesses, personal brands and campaigns.',
    points: [
      'Layouts that work from small phones to large desktop screens',
      'Clear structure, readable type and keyboard-friendly navigation',
      'Smooth motion that switches off for visitors who prefer reduced motion',
      'Deployed live on Vercel with routing set up',
    ],
    tech: ['React', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3'],
    projectId: 'featured-2',
    proofName: 'Golap portfolio',
  },
  {
    id: 'storefronts',
    title: 'E-commerce storefronts',
    summary: 'Online shops where customers can browse, filter, add to cart and check out.',
    points: [
      'Product catalog with search and multi-facet filters that live in the URL',
      'Cart and checkout with promo codes',
      'Local payment rules such as bKash, Nagad and Cash on Delivery advance fees',
      'Animated product cards and cart feedback built with plain CSS',
    ],
    tech: ['React', 'Vite', 'React Router', 'Context API'],
    projectId: 'featured-1',
    proofName: 'Aurora',
  },
  {
    id: 'dashboards',
    title: 'Dashboards and admin panels',
    summary: 'Turn orders, customers and sales numbers into views your team can read at a glance.',
    points: [
      'KPI cards that compare with the previous period',
      'Interactive charts for revenue, categories, statuses and regions',
      'Sortable, searchable tables with CSV export',
      'Light and dark themes, plus a data layer ready for a real API',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Recharts'],
    projectId: 'featured-4',
    proofName: 'AnalyzePro',
  },
  {
    id: 'booking',
    title: 'Booking and multi-step apps',
    summary: 'Search, choose and confirm flows for tickets, appointments or reservations.',
    points: [
      'Step-by-step flow from search to a printable confirmation',
      'Interactive selection, like a live seat map with a hold timer',
      'Booking rules covered by automated unit tests',
      'Accessible controls for keyboard and screen reader users',
    ],
    tech: ['React', 'Framer Motion', 'State management', 'Unit testing'],
    projectId: 'featured-3',
    proofName: 'Jatra',
  },
];

/* Contact page এর "What happens next" এর সাথে মিলিয়ে রাখা হয়েছে */
export const PROCESS = [
  ['You send the brief', 'Goals, scope and a rough timeline.'],
  ['I reply within 24 hours', 'Questions, ideas and a rough estimate.'],
  ['We build in short milestones', 'Regular updates, so you see progress early.'],
  ['Launch', 'Live on the web and tested on phone, tablet and desktop.'],
];

export const SERVICES_CTA = {
  title: 'Have a project in mind?',
  text: 'Tell me what you are building. Need a backend too? I connect interfaces to REST APIs built with Node.js, Express and MongoDB, and I am adding Laravel and MySQL.',
};
