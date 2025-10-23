import React from 'react';
import type { Project, Skill, Testimonial, LinkItem, BlogPost } from './types';
import { ReactIcon, TypeScriptIcon, TailwindIcon, GeminiIcon, NodeIcon, FigmaIcon, NetworkIcon, LaravelIcon, DockerIcon, AIAutomationIcon, DocumentIcon, CertificateIcon, GithubIcon, CaseStudyIcon, PresentationIcon, MicrophoneIcon } from './components/Icons';

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Blog', href: '#blog' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Resources', href: '#resources' },
  { name: 'Contact', href: '#contact' },
];

export const SKILLS: Skill[] = [
  { name: 'React', icon: <ReactIcon /> },
  { name: 'TypeScript', icon: <TypeScriptIcon /> },
  { name: 'Tailwind CSS', icon: <TailwindIcon /> },
  { name: 'Gemini API', icon: <GeminiIcon /> },
  { name: 'Node.js', icon: <NodeIcon /> },
  { name: 'Laravel', icon: <LaravelIcon /> },
  { name: 'Networking', icon: <NetworkIcon /> },
  { name: 'Docker', icon: <DockerIcon /> },
  { name: 'AI Automation', icon: <AIAutomationIcon /> },
  { name: 'Figma', icon: <FigmaIcon /> },
];

export const PROJECTS: Project[] = [
  {
    title: 'Alpha-A',
    description: 'A cutting-edge data visualization platform that provides real-time analytics for enterprise clients. Built with D3.js and React.',
    tags: ['React', 'D3.js', 'TypeScript', 'Node.js'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'BizFlow Suite',
    description: 'An e-commerce solution with a custom Gemini-powered chatbot for customer support, enhancing user engagement and sales.',
    tags: ['Next.js', 'Gemini API', 'Stripe', 'PostgreSQL'],
    imageUrl: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'AI-Powered Workflow Automation',
    description: 'An automation suite that leverages the Gemini API to streamline repetitive tasks like email summarization and code documentation.',
    tags: ['AI Automation', 'Python', 'Gemini API', 'Node.js'],
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-2858200f7456?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Network Home-Lab',
    description: 'A comprehensive home-lab setup for network testing, security research, and IoT device management, containerized with Docker.',
    tags: ['Networking', 'Docker', 'Security', 'pfSense'],
    imageUrl: 'https://images.unsplash.com/photo-1528312174323-e40e40a40549?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    liveUrl: '#',
    githubUrl: '#',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'Demystifying Network Subnetting',
    excerpt: 'A deep dive into the fundamentals of IP subnetting, why it\'s crucial for network performance, and how to master it.',
    tags: ['Networking', 'Security', 'Tutorial'],
    url: '#',
  },
  {
    title: 'Building a Performant React App with Gemini API',
    excerpt: 'Explore best practices for integrating the Gemini API into a React application without compromising on speed or user experience.',
    tags: ['React', 'Gemini API', 'Performance'],
    url: '#',
  },
   {
    title: 'The Power of Containerization with Docker',
    excerpt: 'An introduction to Docker and how it revolutionizes development workflows, from local environments to production deployments.',
    tags: ['Docker', 'DevOps', 'Best Practices'],
    url: '#',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Felix is a remarkable engineer who combines technical prowess with a keen eye for design. His ability to translate complex requirements into elegant, functional solutions was instrumental to our project's success.",
    name: "Evans Wekesa",
    affiliation: "CEO, Tech Solutions Inc."
  },
  {
    quote: "Working with Felix was a masterclass in collaboration. He's not only a skilled full-stack developer but also an excellent communicator who elevates the entire team. I would highly recommend him.",
    name: "Janet Chepkurui",
    affiliation: "Lead Product Manager, Innovate Co."
  }
];

// --- RESOURCES & DOWNLOADS ---
// Instructions:
// The "My Resume" link now opens an interactive digital resume page.
// The content is pulled from the RESUME_DATA constant below.
// To update other links, replace the placeholder '#' href values.
export const LINKS: LinkItem[] = [
  {
    name: 'My Elevator Pitch',
    description: 'A quick summary of my professional value.',
    href: '#pitch',
    icon: <MicrophoneIcon />,
  },
  {
    name: 'My Resume',
    description: 'View my detailed professional resume.',
    href: '#resume',
    icon: <DocumentIcon />,
  },
  {
    name: 'Certificates',
    description: 'Browse my collection of technical certifications.',
    href: '#',
    icon: <CertificateIcon />,
  },
  {
    name: 'Case Studies',
    description: 'In-depth analysis of key projects and their impact.',
    href: '#projects',
    icon: <CaseStudyIcon />,
  },
  {
    name: 'GitHub Repositories',
    description: 'Explore all my public code and contributions.',
    href: 'https://github.com/felixonyango',
    icon: <GithubIcon />,
  },
  {
    name: 'Presentation Slides',
    description: 'Slides from talks on tech and development topics.',
    href: '#',
    icon: <PresentationIcon />,
  },
];

export const RESUME_DATA = `
# Felix Onyango - Full Stack Developer & Network Engineer

## Summary
A highly skilled and motivated Full Stack Developer & Network Engineer with over 8 years of experience specializing in web application development and network infrastructure management. Proven ability to lead projects, architect robust applications and secure networks, and integrate cutting-edge technologies like the Gemini API to build exceptional, AI-enhanced solutions.

## Skills
- **Languages:** TypeScript, JavaScript (ES6+), HTML5, CSS3, Python, PHP
- **Frameworks/Libraries:** React, Next.js, Node.js, Express, Laravel, Redux
- **Styling:** Tailwind CSS, Styled-Components, SCSS
- **Databases:** PostgreSQL, MongoDB, Firebase
- **APIs & AI:** Google Gemini API, RESTful APIs, GraphQL, AI Automation
- **Networking & Infra:** TCP/IP, DNS, CDNs, Docker, Cisco, VPN, Firewalls, pfSense
- **Tools:** Git, Webpack, Vite, Figma, Jira

## Experience

### Lead Full Stack & Network Engineer | Tech Solutions Inc. | 2020 - Present
- Led the full stack development of a flagship data analytics dashboard using React, D3.js, and a Node.js backend, resulting in a 30% increase in user engagement.
- Architected and integrated the Gemini API to create an AI-powered code assistant for internal developers, involving both frontend and backend services, boosting productivity by 15%.
- Designed and maintained the company's internal network infrastructure, improving reliability and security.
- Mentored junior engineers, conducted code reviews, and established best practices for full stack development.

### Full Stack Developer & Jr. Network Admin | Innovate Co. | 2017 - 2020
- Developed and maintained a high-traffic e-commerce platform using React, Redux, and Node.js, handling both the responsive user interface and the back-end order processing logic.
- Managed network devices, performed regular maintenance, and provided technical support for network-related issues.
- Collaborated with UX/UI designers to translate Figma mockups into pixel-perfect, functional components and robust APIs.
- Improved application performance by 40% through front-end optimization, lazy loading techniques, and back-end query optimization.

## Projects

### Alpha-A
A data visualization platform providing real-time analytics. Tech stack: React, D3.js, TypeScript, Node.js.

### BizFlow Suite
An e-commerce solution with a Gemini-powered chatbot for customer support. Tech stack: Next.js, Gemini API, Stripe, PostgreSQL.

### AI-Powered Workflow Automation
An automation suite using the Gemini API to streamline tasks like email summarization and code documentation. Tech stack: AI Automation, Python, Gemini API.

### Network Home-Lab
A home lab for network testing and security research using Docker and pfSense. Tech stack: Networking, Docker, Security, pfSense.
`;