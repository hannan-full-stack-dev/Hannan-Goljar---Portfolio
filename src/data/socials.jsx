import { FaGithub, FaLinkedinIn, FaFacebookF, FaDiscord, FaEnvelope, FaRegFileAlt } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SITE } from './site.js';

/* একটাই source — Experience sidebar আর Contact page দুটোই এটা ব্যবহার করে */
const ALL = [
  { key: 'linkedin', label: 'LinkedIn', letter: 'C', Icon: FaLinkedinIn, color: '#0A66C2', url: SITE.socials.linkedin },
  { key: 'github', label: 'GitHub', letter: 'O', Icon: FaGithub, color: '#181717', url: SITE.socials.github },
  { key: 'resume', label: 'Resume', letter: 'N', Icon: FaRegFileAlt, color: '#4285F4', url: SITE.resumeUrl, newTab: true },
  { key: 'email', label: 'Email', letter: 'T', Icon: FaEnvelope, color: '#EA4335', url: SITE.email ? `mailto:${SITE.email}` : '' },
  { key: 'twitter', label: 'X', letter: 'A', Icon: FaXTwitter, color: '#000000', url: SITE.socials.twitter },
  { key: 'facebook', label: 'Facebook', letter: 'C', Icon: FaFacebookF, color: '#1877F2', url: SITE.socials.facebook },
  { key: 'discord', label: 'Discord', letter: 'T', Icon: FaDiscord, color: '#5865F2', url: SITE.socials.discord },
];

/* url ফাঁকা থাকলে লুকিয়ে যায় */
export const SIDEBAR_LINKS = ALL.filter((s) => s.url);
export const CONTACT_LINKS = ALL.filter((s) => s.url && ['github', 'linkedin', 'twitter', 'resume'].includes(s.key));
