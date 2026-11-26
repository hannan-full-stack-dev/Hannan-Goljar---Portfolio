/* ==========================================================================
   SITE CONFIG  —  সব personal info এক জায়গায়।
   নিচের  TODO  লাইনগুলো আপনার নিজের তথ্য দিয়ে বদলান, আর কোথাও হাত দিতে হবে না।
   ========================================================================== */

export const SITE = {
  name: 'Hannan Goljar',
  role: 'Full Stack Developer',
  tagline: 'I build modern, responsive web applications from idea to deployment.',

  // TODO: আপনার আসল email দিন (Contact page + footer এ ব্যবহার হয়)
  email: 'hghannan2@gmail.com',

  // TODO: resume.pdf ফাইলটা  public/  folder এ রাখুন (public/resume.pdf)
  resumeUrl: '/resume.pdf',

  // TODO: GitHub username দিলে About section এ আসল contribution graph দেখাবে।
  // ফাঁকা রাখলে শুধু decorative graph দেখাবে (কোনো fake সংখ্যা ছাড়া)।
  githubUsername: 'hannan-full-stack-dev',

  // TODO (optional): https://formspree.io এ free form বানিয়ে endpoint বসান,
  // যেমন 'https://formspree.io/f/xxxxxxx'  — তাহলে contact form সরাসরি আপনার inbox এ যাবে।
  // ফাঁকা রাখলে visitor এর email app খুলবে (mailto fallback)।
  formEndpoint: '',

  location: {
    country: 'Bangladesh',
    city: 'Dhaka',
    coords: '23.8103° N, 90.4125° E',
    gmt: 'GMT+6:00',
    timeZone: 'Asia/Dhaka',
  },

  // TODO: নিজের profile link গুলো দিন। যেটা ফাঁকা ('') রাখবেন সেটা site থেকে লুকিয়ে যাবে।
  socials: {
    github: 'https://github.com/hannan-full-stack-dev',
    linkedin: 'https://www.linkedin.com/in/hannan-full-stack-dev/',
    twitter: 'https://x.com/hannan__dev',
    facebook: 'https://www.facebook.com/hannan.full.stack.dev',
    discord: 'https://discord.com/users/1401421015686451202',
  },
};

/* Home page এর "Experience & Training" timeline — নিজের মতো edit করুন */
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
