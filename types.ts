// Fix: Import ReactElement to resolve 'Cannot find namespace JSX' error.
import type { ReactElement } from 'react';

export interface Skill {
  name: string;
  icon: ReactElement;
}

export interface Project {
  title: string;
  description: string;
  details: string;
  tags: string[];
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface BlogPost {
  title: string;
  excerpt: string;
  tags: string[];
  url: string;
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

// Fix: Add ChatMessage type for use in GeminiChat component.
export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}