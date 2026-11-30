// Fix: Import ReactElement to resolve 'Cannot find namespace JSX' error.
import type { ReactElement } from 'react';

export interface Skill {
  name: string;
  icon: ReactElement;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  tags: string[];
  date: string;
  readTime: string;
  content: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  affiliation: string;
}

export interface LinkItem {
  name: string;
  description: string;
  href: string;
  icon: ReactElement;
}
