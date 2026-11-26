import {
  FaHtml5, FaCss3Alt, FaBootstrap, FaJs, FaReact, FaNodeJs, FaPhp, FaLaravel, FaGitAlt, FaCode, FaPlug,
} from 'react-icons/fa';
import { SiTailwindcss, SiExpress, SiMongodb, SiMysql, SiPostman, SiVite } from 'react-icons/si';

/* একটাই skills list — Education section এর marquee, Craft এর globe আর chips সবাই এটা ব্যবহার করে */
export const SKILLS = {
  html: { name: 'HTML5', Icon: FaHtml5, color: '#E34F26' },
  css: { name: 'CSS3', Icon: FaCss3Alt, color: '#1572B6' },
  bootstrap: { name: 'Bootstrap', Icon: FaBootstrap, color: '#7952B3' },
  tailwind: { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06B6D4' },
  js: { name: 'JavaScript', Icon: FaJs, color: '#F7DF1E' },
  react: { name: 'React.js', Icon: FaReact, color: '#61DAFB' },
  express: { name: 'Express.js', Icon: SiExpress, color: '#FFFFFF' },
  node: { name: 'Node.js', Icon: FaNodeJs, color: '#5FA04E' },
  php: { name: 'PHP', Icon: FaPhp, color: '#8892BF' },
  mongo: { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
  mysql: { name: 'MySQL', Icon: SiMysql, color: '#4479A1' },
  laravel: { name: 'Laravel', Icon: FaLaravel, color: '#FF2D20' },
  git: { name: 'Git & GitHub', Icon: FaGitAlt, color: '#F05032' },
  postman: { name: 'Postman', Icon: SiPostman, color: '#FF6C37' },
  vite: { name: 'Vite', Icon: SiVite, color: '#A78BFA' },
  rest: { name: 'REST APIs', Icon: FaPlug, color: '#60A5FA' },
  oop: { name: 'OOP & CS Fundamentals', Icon: FaCode, color: '#94A3B8' },
};

const pick = (...keys) => keys.map((k) => ({ id: k, ...SKILLS[k] }));

/* Home marquee */
export const MARQUEE_SKILLS = pick(
  'html', 'css', 'bootstrap', 'tailwind', 'js', 'react', 'express', 'node', 'php', 'mongo', 'mysql', 'laravel'
);

/* Craft page — 3D globe nodes (lat/lon radians) */
export const GLOBE_NODES = [
  { ...SKILLS.react, id: 'react', lat: 0.2, lon: 0.5 },
  { ...SKILLS.js, id: 'js', lat: -0.4, lon: 1.2 },
  { ...SKILLS.node, id: 'node', lat: 0.8, lon: -0.8 },
  { ...SKILLS.express, id: 'express', lat: -0.7, lon: 2.1 },
  { ...SKILLS.mongo, id: 'mongo', lat: 0.2, lon: -2.3 },
  { ...SKILLS.mysql, id: 'mysql', lat: -0.5, lon: -1.1 },
  { ...SKILLS.laravel, id: 'laravel', lat: 0.6, lon: 1.8 },
  { ...SKILLS.php, id: 'php', lat: -0.2, lon: 2.8 },
  { ...SKILLS.tailwind, id: 'tailwind', lat: 0.9, lon: 0.1 },
  { ...SKILLS.bootstrap, id: 'bootstrap', lat: -0.9, lon: -0.2 },
  { ...SKILLS.html, id: 'html', lat: 0.1, lon: 3.1 },
  { ...SKILLS.css, id: 'css', lat: -0.3, lon: -2.9 },
];

/* Craft page — accordion categories */
export const SKILL_CATEGORIES = [
  { id: 'frontend_dev', title: 'FRONTEND ENGINEERING', skills: pick('js', 'react', 'tailwind', 'bootstrap', 'html', 'css') },
  { id: 'backend_db', title: 'BACKEND ARCHITECTURE', skills: pick('node', 'express', 'php', 'laravel', 'mongo', 'mysql') },
  { id: 'tools_cs', title: 'DEVELOPER TOOLKIT', skills: pick('git', 'postman', 'vite', 'rest', 'oop') },
];
