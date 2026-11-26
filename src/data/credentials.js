/* ==========================================================================
   CREDENTIALS DATA

   TODO: প্রতিটা  image: ''  এর জায়গায় আপনার certificate এর scan/photo দিন
   (ফাইলটা public/certificates/ এ রাখুন → image: '/certificates/ssc.webp')।
   ফাঁকা থাকলে একটা সুন্দর placeholder card দেখাবে।
   ========================================================================== */


export const credentialsData = [
  {
    id: 1,
    category: "academic",
    title: "Secondary School Certificate (SSC)",
    issuer: "Board of Intermediate & Secondary Education",
    date: "2016-2021",
    badge: "Completed",
    tags: ["ACADEMIC", "SCIENCE", "ANALYTICS"],
    description: "Completed secondary school education with strong academic standing in Science, developing a solid foundation in Mathematics, Computer Fundamentals, and logical reasoning.",
    image: ''
  },
  {
    id: 2,
    category: "academic",
    title: "Diploma in Computer Science & Technology (CST)",
    issuer: "Bangladesh Technical Education Board (BTEB)",
    date: "2022-2026",
    badge: "Diploma",
    tags: ["COMPUTER SCIENCE", "BTEB", "ENGINEERING"],
    description: "Gaining core software engineering knowledge, covering Data Structures & Algorithms, Database Management Systems (DBMS), Object-Oriented Programming, and System Architecture.",
    image: ''
  },
  {
    id: 3,
    category: "professional",
    title: "MERN Stack Web Development",
    issuer: "Professional Web Development Track",
    date: "2026",
    badge: "Certified",
    tags: ["REACT.JS", "NODE.JS", "EXPRESS", "MONGODB"],
    description: "Mastered full-stack web application architecture—building reactive UIs, secure JWT RESTful APIs, MongoDB database schema optimization, and state management.",
    image: ''
  },
  {
    id: 4,
    category: "professional",
    title: "Full Stack Developer",
    issuer: "DIPTI (Daffodil Institute of IT)",
    date: "April 2026 — Present",
    badge: "In Progress",
    tags: ["FULL STACK", "LARAVEL", "PHP", "MYSQL"],
    description: "Advancing full-stack web capabilities—successfully completed modern frontend architecture and currently mastering backend engineering using PHP, Laravel, and MySQL for enterprise applications.",
    image: ''
  }
];

export const skillNodes = [
  { name: "Computer Science & Technology (CST)", level: "Core", domain: "Academic" },
  { name: "Full-Stack Web (MERN & Laravel Ecosystem)", level: "Production", domain: "Professional" },
  { name: "RESTful APIs & Database Optimization", level: "Advanced", domain: "Backend" },
  { name: "Responsive UI Architecture & Tailwind", level: "Building", domain: "Infrastructure" }
];
