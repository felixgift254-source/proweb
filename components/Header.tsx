import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';
import { LogoIcon, MenuIcon, CloseIcon } from './Icons';

const META_INFO = {
  home: {
    title: 'Felix Onyango - Full Stack Developer & Network Engineer',
    description: "Crafting exceptional digital experiences and robust network infrastructures, blending elegant design with powerful, AI-driven functionality.",
  },
  profile: {
    title: 'Profile | Felix Onyango',
    description: "Learn more about Felix Onyango, Lead Full Stack Developer & Network Engineer with 4+ years experience in React, Node.js, Docker, and infrastructure.",
  },
  about: {
    title: 'Profile | Felix Onyango',
    description: "Learn more about Felix Onyango, Lead Full Stack Developer & Network Engineer with 4+ years experience in React, Node.js, Docker, and infrastructure.",
  },
  skills: {
    title: 'Skills | Felix Onyango',
    description: 'Explore technical skills including React, TypeScript, Gemini API, Node.js, Networking, Docker, and AI Automation.',
  },
  projects: {
    title: 'Projects | Felix Onyango',
    description: 'Discover a portfolio of projects showcasing work in data visualization, e-commerce, AI automation, and network engineering.',
  },
  blog: {
    title: 'Blog | Felix Onyango',
    description: 'Read articles and tutorials on topics like network subnetting, React performance, and containerization with Docker.',
  },
  testimonials: {
    title: 'Testimonials | Felix Onyango',
    description: 'See what clients and colleagues say about working with Felix Onyango.',
  },
  resources: {
    title: 'Resources | Felix Onyango',
    description: 'Access professional documents, official CV download, case studies, and GitHub repositories.',
  },
  contact: {
    title: 'Contact | Felix Onyango',
    description: 'Get in touch with Felix Onyango to discuss projects, collaborations, or new opportunities.',
  },
};

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      
      const sections = ['home', 'profile', 'about', 'skills', 'projects', 'blog', 'testimonials', 'resources', 'contact'];
      let currentSection = 'home';
      
      for (const sectionId of sections) {
        const section = document.getElementById(sectionId);
        if (section && section.getBoundingClientRect().top < window.innerHeight / 2) {
          currentSection = sectionId;
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // This effect updates the page title and meta description based on the active section.
  useEffect(() => {
    const info = META_INFO[activeSection as keyof typeof META_INFO] || META_INFO.home;
    
    document.title = info.title;

    const metaDescriptionTag = document.querySelector('meta[name="description"]');
    if (metaDescriptionTag) {
      metaDescriptionTag.setAttribute('content', info.description);
    }
  }, [activeSection]);
  
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
  }, [isMenuOpen]);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-stone-900/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
          <a href="#home" className="flex items-center gap-3 text-2xl font-bold text-white hover:text-emerald-400 transition-colors" aria-label="Felix Onyango - Navigate to home section">
            <LogoIcon className="w-8 h-8 text-emerald-400" />
            <span>Felix Onyango</span>
          </a>
          <nav className="hidden md:flex space-x-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-lg font-medium transition-all duration-300 relative ${isActive ? 'text-emerald-400' : 'text-stone-300 hover:text-emerald-400'}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.name}
                   {isActive && <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2 h-2 bg-emerald-400 rounded-full shadow-[0_0_10px_theme(colors.emerald.400)]" aria-hidden="true"></span>}
                </a>
              );
            })}
          </nav>
          <div className="md:hidden">
            <button 
              onClick={toggleMenu} 
              aria-label="Open main menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <MenuIcon className="w-8 h-8 text-white" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-menu-title"
        className={`fixed inset-0 z-40 bg-stone-900/95 backdrop-blur-lg flex items-center justify-center transition-opacity duration-300 md:hidden ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <h2 id="mobile-menu-title" className="sr-only">Main Menu</h2>
        <button 
          onClick={toggleMenu} 
          className="absolute top-8 right-8" 
          aria-label="Close main menu"
        >
          <CloseIcon className="w-10 h-10 text-white" />
        </button>
        <nav className="flex flex-col items-center space-y-8" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
                <a
                key={link.name}
                href={link.href}
                onClick={toggleMenu}
                className="text-3xl font-bold text-stone-300 hover:text-emerald-400 transition-colors"
                >
                {link.name}
                </a>
            ))}
        </nav>
      </div>
    </>
  );
};

export default Header;