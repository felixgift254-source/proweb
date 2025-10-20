
import React, { useState, useMemo } from 'react';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import { GithubIcon, LinkIcon, ArrowRightIcon } from './Icons';
import Modal from './Modal';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const handleViewDetails = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300); 
  };

  const allTags = useMemo(() => ['All', ...Array.from(new Set(PROJECTS.flatMap(p => p.tags)))], []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return PROJECTS;
    }
    return PROJECTS.filter(project => project.tags.includes(activeFilter));
  }, [activeFilter]);

  return (
    <>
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
              <img src={project.imageUrl} alt={project.title} className="w-full h-56 object-cover" />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-stone-400 mb-4 flex-grow">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 my-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="bg-emerald-900/50 text-emerald-300 text-sm font-medium px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>

                <div className="mt-auto pt-4 border-t border-stone-700">
                  <button 
                    onClick={() => handleViewDetails(project)}
                    className="group flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors font-semibold"
                    aria-label={`View details for ${project.title}`}
                  >
                    <span>View Details</span>
                    <ArrowRightIcon className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedProject && (
        <Modal 
          isOpen={isModalOpen} 
          onClose={handleCloseModal}
          title={selectedProject.title}
        >
          <div className="space-y-6">
            <img src={selectedProject.imageUrl} alt={selectedProject.title} className="w-full h-64 object-cover rounded-lg" />
            <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                    <span key={tag} className="bg-emerald-900/50 text-emerald-300 text-sm font-medium px-3 py-1 rounded-full">{tag}</span>
                ))}
            </div>
            <p className="text-stone-300 text-lg leading-relaxed">{selectedProject.details}</p>
            <div className="flex items-center space-x-6 mt-6 pt-6 border-t border-stone-700">
                {selectedProject.liveUrl && (
                    <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-lg font-semibold bg-emerald-500 text-white py-2 px-6 rounded-lg hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/20">
                    <LinkIcon className="w-5 h-5" />
                    Live Demo
                    </a>
                )}
                {selectedProject.githubUrl && (
                    <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-lg font-semibold text-stone-300 hover:text-emerald-400 transition-colors">
                    <GithubIcon className="w-6 h-6" />
                    View Code
                    </a>
                )}
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

export default Projects;