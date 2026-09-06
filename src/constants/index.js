import {
  cybersecurity,
  redteam,
  blueteam,
  intelligence,
  digital,
  software,
  network,
  grc,
  javascript,
  crowdstrike,
  html,
  css,
  fortinet,
  kaspersky,
  imperva,
  git,
  kali,
  docker,
  python,
  mcafee,
  blockchain,
  websniper,
  dh3,
  aridax,
  deltaspike,
  cryptogen,
  securehive,
} from '../assets';

export const navLinks = [
  {
    id: 'about',
    title: 'About',
  },
  {
    id: 'projects',
    title: 'Projects',
  },
  {
    id: 'contact',
    title: 'Contact',
  },
];

const services = [
  {
    title: 'Cyber Security',
    icon: cybersecurity,
  },
  {
    title: 'Offensive Security / Red Team',
    icon: redteam,
  },
  {
    title: 'Defensive Security / Blue Team',
    icon: blueteam,
  },
  {
    title: 'Cyber Threat Intelligence (CTI)',
    icon: intelligence,
  },
  {
    title: 'Digital Forensics',
    icon: digital,
  },
  {
    title: 'Software Development Life Cycle (SDLC)',
    icon: software,
  },
  {
    title: 'Network Security',
    icon: network,
  },
  {
    title: 'Governance, Risk, and Compliance',
    icon: grc,
  },
];

const technologies = [
  {
    name: 'HTML 5',
    icon: html,
  },
  {
    name: 'CSS 3',
    icon: css,
  },
  {
    name: 'JavaScript',
    icon: javascript,
  },
  {
    name: 'Python',
    icon: python,
  },
  {
    name: 'Crowdstrike',
    icon: crowdstrike,
  },
  {
    name: 'Fortinet',
    icon: fortinet,
  },
  {
    name: 'Kaspersky',
    icon: kaspersky,
  },
  {
    name: 'Imperva',
    icon: imperva,
  },
  {
    name: 'Mcafee',
    icon: mcafee,
  },
  {
    name: 'git',
    icon: git,
  },
  {
    name: 'docker',
    icon: docker,
  },
  {
    name: 'Kali',
    icon: kali,
  },
];

const experiences = [
  {
    title: 'Information Security Consultant',
    company_name: 'Secure Hive Technologies LLC',
    icon: securehive,
    iconBg: '#FFFFFF',
    date: 'Dec 2025 - Present',
  },

  {
    title: 'Security Researcher',
    company_name: 'Aridax PVT LTD',
    icon: aridax,
    iconBg: '#FFFFFF',
    date: 'Feb 2025 - Present',
  },
  {
    title: 'Security Operation Center (SOC) Analyst',
    company_name: 'Delta Spike PTE LTD',
    icon: deltaspike,
    iconBg: '#FFFFFF',
    date: 'Feb 2024 - Jan 2025',
  },
  {
    title: 'Junior Cyber Security Analyst',
    company_name: 'CryptoGen PVT LTD',
    icon: cryptogen,
    iconBg: '#FFFFFF',
    date: 'Jun 2023 - Nov 2023',
  },
  {
    title: 'Cyber Security Officer - Intern',
    company_name: 'Dh3 Solutions PVT LTD',
    icon: dh3,
    iconBg: '#FFFFFF',
    date: 'Aug 2022 - May 2023',
  },
];

const projects = [
  {
    id: 'project-1',
    name: 'Blockchain',
    description: 'In our final year research project, we developed a blockchain-based criminal information management system. For my component, I worked on a "secure file management system in a decentralized network" using Cryptography,IPFS and Solidity.',
    tags: [
      {
        name: 'react',
        color: 'blue-text-gradient',
      },
      {
        name: 'mongodb',
        color: 'green-text-gradient',
      },
      {
        name: 'tailwind',
        color: 'pink-text-gradient',
      },
    ],
    image: blockchain,
    repo: 'https://github.com/mn-haseef',
    demo: 'https://www.irjiet.com/Volume-7/Issue-10-October-2023/Blockchain-Based-Criminal-Information-Management-System-in-Sri-Lanka/1854',
  },
  {
    id: 'project-2',
    name: 'W3bsnip3r',
    description:
      'Implement Research based MVP for Offensive Security, it is a web application security framework called as w3bsnip3r, by using this tool can perform multiple web application testing in one place.',
    tags: [
      {
        name: 'react',
        color: 'blue-text-gradient',
      },
      {
        name: 'restapi',
        color: 'green-text-gradient',
      },
      {
        name: 'scss',
        color: 'pink-text-gradient',
      },
    ],
    image: websniper,
    repo: 'https://github.com/mn-haseef/w3bsnip3r',
    demo: 'https://github.com/mn-haseef/w3bsnip3r',
  },
];

export { services, technologies, experiences, projects };
