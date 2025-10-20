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
    details: 'Built using a modular architecture with React for the frontend, allowing for reusable components and efficient state management with Redux Toolkit. The backend is a Node.js Express server that serves a RESTful API. D3.js is used for creating dynamic and interactive charts, which are updated in real-time using WebSockets.',
    tags: ['React', 'D3.js', 'TypeScript', 'Node.js'],
    imageUrl: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1106&q=80',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'BizFlow Suite',
    description: 'An e-commerce solution with a custom Gemini-powered chatbot for customer support, enhancing user engagement and sales.',
    details: 'This project leverages Next.js for server-side rendering, ensuring optimal SEO and fast initial page loads. The chatbot is powered by the Google Gemini API, with a custom backend endpoint to handle prompt engineering and stream responses. Stripe integration handles secure payment processing, and a PostgreSQL database stores product and user data.',
    tags: ['Next.js', 'Gemini API', 'Stripe', 'PostgreSQL'],
    imageUrl: 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1332&q=80',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'AI-Powered Workflow Automation',
    description: 'An automation suite that leverages the Gemini API to streamline repetitive tasks like email summarization and code documentation.',
    details: 'Developed using Python, this project consists of several scripts that integrate with the Google Gemini API. One script monitors an email inbox, summarizes incoming messages, and categorizes them by urgency. Another script analyzes code commits, auto-generates documentation, and suggests improvements. This suite demonstrates practical applications of AI in boosting personal productivity.',
    tags: ['AI Automation', 'Python', 'Gemini API', 'Node.js'],
    imageUrl: 'https://images.unsplash.com/photo-1678483789107-003a3d5449a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Network Home-Lab',
    description: 'A comprehensive home-lab setup for network testing, security research, and IoT device management, containerized with Docker.',
    details: 'This ongoing project features a pfSense firewall for advanced routing and security, multiple VLANs to segment traffic for IoT, guest, and trusted devices, and a Pi-hole for network-wide ad-blocking. Containerized services like a Unifi Controller and various monitoring tools are managed using Docker, a sandboxed environment for experimenting with network configurations and security policies.',
    tags: ['Networking', 'Docker', 'Security', 'pfSense'],
    imageUrl: 'https://images.unsplash.com/photo-1590903348148-a7337a41985f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80',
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

export const LINKS: LinkItem[] = [
  {
    name: 'My Elevator Pitch',
    description: 'A quick summary of my professional value.',
    href: '#pitch',
    icon: <MicrophoneIcon />,
  },
  {
    name: 'My Resume',
    description: 'View or download my detailed professional resume.',
    href: '#',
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
    href: '#',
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