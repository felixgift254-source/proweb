import React, { useState, useMemo } from 'react';
import { PROJECTS } from '../constants';
import { GithubIcon, LinkIcon } from './Icons';

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const allTags = useMemo(() => ['All', ...Array.from(new Set(PROJECTS.flatMap(p => p.tags)))], []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return PROJECTS;
    }
    return PROJECTS.filter(project => project.tags.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
      <h2 className="text-4xl font-bold text-white mb-8 text-center">Projects</h2>
      
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {allTags.map(tag => (
          <button
            key={tag}
            onClick={() => setActiveFilter(tag)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${
              activeFilter === tag 
              ? 'bg-emerald-500 text-white' 
              : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
      
      <div className="grid md:grid-cols-2 gap-10">
        {filteredProjects.map((project, index) => (
          <div 
            key={project.title} 
            className="bg-stone-800 rounded-lg overflow-hidden flex flex-col transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/20 hover:-translate-y-2 animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <img src={project.imageUrl} alt={project.title} className="w-full h-56 object-cover" loading="lazy" />
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
              <p className="text-stone-400 mb-4 flex-grow">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 my-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="bg-emerald-900/50 text-emerald-300 text-sm font-medium px-3 py-1 rounded-full">{tag}</span>
                ))}
              </div>

              <div className="mt-auto pt-4 border-t border-stone-700 flex items-center space-x-6">
                {project.liveUrl && project.liveUrl !== '#' && (
                  <a 
                    href={project.liveUrl} 
                    target={project.liveUrl.startsWith('http') ? "_blank" : undefined} 
                    rel={project.liveUrl.startsWith('http') ? "noopener noreferrer" : undefined} 
                    className="inline-flex items-center gap-2 font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <LinkIcon className="w-5 h-5" />
                    {project.liveUrl.startsWith('#') ? 'Case Details' : 'Live Demo'}
                  </a>
                )}
                {project.githubUrl && project.githubUrl !== '#' && (
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-2 font-semibold text-stone-300 hover:text-emerald-400 transition-colors"
                  >
                    <GithubIcon className="w-6 h-6" />
                    View Code
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
