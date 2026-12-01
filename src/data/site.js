/* 
   SITE CONFIG  —  সব personal info এক জায়গায়
    */

export const SITE = {
  name: 'Hannan Goljar',
  role: 'Full Stack Developer',
  tagline: 'I build modern, responsive web applications from idea to deployment.',
  email: 'hghannan2@gmail.com',
  resumeUrl: '/files/My-CV.pdf',
 // TODO: GitHub username 
  githubUsername: 'hannan-full-stack-dev',

  formEndpoint: '',

  location: {
    country: 'Bangladesh',
    city: 'Dhaka',
    coords: '23.8103° N, 90.4125° E',
    gmt: 'GMT+6:00',
    timeZone: 'Asia/Dhaka',
  },

  // TODO: নিজের profile link 
  socials: {
    github: 'https://github.com/hannan-full-stack-dev',
    linkedin: 'https://www.linkedin.com/in/hannan-full-stack-dev/',
    resume: '/files/My-CV.pdf',
    twitter: 'https://x.com/hannan__dev',
    facebook: 'https://www.facebook.com/hannan.full.stack.dev',
    discord: 'https://discord.com/users/1401421015686451202',
  },
};

/* Home page এর "Experience & Training" timeline */
export const EXPERIENCE = [
  {
    id: 'dipti',
    period: 'Apr 2026 — Present',
    title: 'Full Stack Developer Program',
    place: 'DIPTI (Daffodil Institute of IT)',
    text: 'Completed modern frontend architecture; now building backend skills with PHP, Laravel and MySQL.',
    current: true,
  },
  {
    id: 'mern',
    period: '2026',
    title: 'MERN Stack Web Development',
    place: 'Professional Web Development Track',
    text: 'React.js, Node.js, Express and MongoDB — full-stack application architecture and REST APIs.',
  },
  {
    id: 'cst',
    period: '2022 — 2026',
    title: 'Diploma in Computer Science & Technology',
    place: 'Cumilla Govt. Polytechnic Institute',
    text: 'Core software engineering: data structures, databases, object-oriented programming.',
  },
];
