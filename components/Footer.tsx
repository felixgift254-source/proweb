import React from 'react';
import { GithubIcon, LinkedInIcon, TwitterIcon } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="mt-24 border-t border-stone-800">
      <div className="container mx-auto px-6 md:px-12 py-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        <p className="text-stone-400 mb-4 md:mb-0">
          &copy; {new Date().getFullYear()} Felix Onyango. All Rights Reserved.
        </p>
        <div className="flex items-center space-x-6">
          <a 
            href="https://github.com/felixgift254-source" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-stone-400 hover:text-emerald-400 transition-transform transform hover:scale-110" 
            aria-label="Felix Onyango on GitHub"
          >
            <GithubIcon className="w-6 h-6" />
          </a>
          <a 
            href="https://www.linkedin.com/in/felixonyango" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-stone-400 hover:text-emerald-400 transition-transform transform hover:scale-110" 
            aria-label="Felix Onyango on LinkedIn"
          >
            <LinkedInIcon className="w-6 h-6" />
          </a>
          <a 
            href="https://twitter.com/felixonyango" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-stone-400 hover:text-emerald-400 transition-transform transform hover:scale-110" 
            aria-label="Felix Onyango on X"
          >
            <TwitterIcon className="w-6 h-6" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
