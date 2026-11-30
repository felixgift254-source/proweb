import React, { useState } from 'react';
import { LINKS, RESUME_DATA } from '../constants';
import Modal from './Modal';
import { DownloadIcon } from './Icons';

const ElevatorPitchContent: React.FC = () => (
    <div className="space-y-4 text-stone-300 text-lg leading-relaxed">
        <p>
            As a seasoned Full Stack Developer and Network Engineer, I bridge the gap between high-performance code and resilient infrastructure.
        </p>
        <p>
            I specialize in crafting dynamic, AI-enhanced web applications with React and Node.js, while ensuring they run on secure, scalable networks I design and manage. My value lies in my holistic approach—I don't just build features, I engineer complete, end-to-end solutions that are robust, efficient, and future-proof.
        </p>
        <p>
            Whether it's architecting a complex data visualization platform or deploying a containerized microservices environment, I deliver technical excellence that drives business results.
        </p>
    </div>
);

// A simple parser to convert the resume string into styled JSX elements.
const parseResume = (text: string) => {
  const lines = text.trim().split('\n');
  const elements: React.ReactNode[] = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith('###')) {
      elements.push(<h3 key={i} className="text-xl font-bold text-white mt-4 mb-1">{line.replace('### ', '')}</h3>);
    } else if (line.startsWith('##')) {
      elements.push(<h2 key={i} className="text-2xl font-bold text-white mt-6 mb-3 border-b border-stone-600 pb-2">{line.replace('## ', '')}</h2>);
    } else if (line.startsWith('#')) {
      const parts = line.replace('# ', '').split(' - ');
      elements.push(
        <div key={i} className="mb-6">
          <h1 className="text-4xl font-extrabold text-white">{parts[0]}</h1>
          <p className="text-emerald-400 text-xl">{parts[1]}</p>
        </div>
      );
    } else if (line.startsWith('- **')) {
      const [key, value] = line.replace('- **', '').split(':**');
      elements.push(<p key={i} className="mb-1"><strong className="font-semibold text-stone-200">{key}:</strong> {value}</p>);
    } else if (line.startsWith('-')) {
      elements.push(<li key={i} className="mb-2 list-disc ml-5 text-stone-300">{line.substring(2)}</li>);
    } else if (line.trim() !== '') {
      elements.push(<p key={i} className="text-stone-300 mb-3 leading-relaxed">{line}</p>);
    }
  }
  return elements;
};


const ResumeContent: React.FC = () => {
    return (
      <div className="space-y-6">
        <div className="p-4 rounded-xl bg-stone-900/80 border border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-white font-bold text-base">Curriculum Vitae</span>
              <span className="text-[11px] font-semibold bg-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/30">Official PDF</span>
            </div>
            <p className="text-xs text-stone-400 mt-1">
              Download the verified PDF formatted for recruiters and hiring managers.
            </p>
          </div>
          <a
            href="/Felix_Onyango_Resume.pdf"
            download="Felix_Onyango_Resume.pdf"
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg transition-colors shadow-md shadow-emerald-500/20 whitespace-nowrap"
          >
            <DownloadIcon className="w-4 h-4" />
            <span>Download PDF</span>
          </a>
        </div>
        <div className="prose prose-invert max-w-none">{parseResume(RESUME_DATA)}</div>
      </div>
    );
};

const Links: React.FC = () => {
  const [isPitchModalOpen, setIsPitchModalOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const handleOpenPitchModal = () => setIsPitchModalOpen(true);
  const handleClosePitchModal = () => setIsPitchModalOpen(false);

  const handleOpenResumeModal = () => setIsResumeModalOpen(true);
  const handleCloseResumeModal = () => setIsResumeModalOpen(false);

  return (
    <>
      <section className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
        <h2 className="text-4xl font-bold text-white mb-12 text-center">Resources & Downloads</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {LINKS.map((link) => {
            const cardContent = (
              <>
                <div className="w-16 h-16 text-emerald-400 mb-4 transition-transform duration-300 group-hover:scale-110">
                  {link.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{link.name}</h3>
                <p className="text-stone-400">{link.description}</p>
              </>
            );

            if (link.href === '#pitch') {
              return (
                <button
                  key={link.name}
                  onClick={handleOpenPitchModal}
                  className="group bg-stone-800 p-8 rounded-lg border border-stone-700 flex flex-col items-center text-center transition-all duration-300 hover:border-emerald-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/20 w-full"
                >
                  {cardContent}
                </button>
              );
            }

             if (link.href === '#resume') {
              return (
                <div
                  key={link.name}
                  className="group bg-stone-800 p-8 rounded-lg border border-stone-700 flex flex-col items-center text-center transition-all duration-300 hover:border-emerald-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/20 w-full"
                >
                  <div className="w-16 h-16 text-emerald-400 mb-4 transition-transform duration-300 group-hover:scale-110">
                    {link.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{link.name}</h3>
                  <p className="text-stone-400 mb-6">{link.description}</p>
                  
                  <div className="flex flex-col sm:flex-row items-center gap-3 w-full mt-auto">
                    <button
                      onClick={handleOpenResumeModal}
                      className="w-full sm:flex-1 py-2.5 px-3 rounded-lg bg-stone-700/80 hover:bg-stone-700 text-stone-200 text-sm font-medium border border-stone-600 transition-colors"
                    >
                      View Online
                    </button>
                    <a
                      href="/Felix_Onyango_Resume.pdf"
                      download="Felix_Onyango_Resume.pdf"
                      className="w-full sm:flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold transition-colors shadow-md shadow-emerald-500/20"
                    >
                      <DownloadIcon className="w-4 h-4" />
                      <span>PDF</span>
                    </a>
                  </div>
                </div>
              );
            }
            
            const commonClasses = "group bg-stone-800 p-8 rounded-lg border border-stone-700 flex flex-col items-center text-center transition-all duration-300";
            const isPlaceholder = link.href === '#';
            
            if (isPlaceholder) {
              return (
                <div key={link.name} className={`${commonClasses} opacity-60 cursor-not-allowed`}>
                    {cardContent}
                </div>
              );
            }
            
            const isExternal = link.href.startsWith('http');

            return (
              <a
                key={link.name}
                href={link.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className={`${commonClasses} hover:border-emerald-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/20`}
              >
                {cardContent}
              </a>
            );
          })}
        </div>
      </section>

      <Modal
        isOpen={isPitchModalOpen}
        onClose={handleClosePitchModal}
        title="My Elevator Pitch"
      >
        <ElevatorPitchContent />
      </Modal>

      <Modal
        isOpen={isResumeModalOpen}
        onClose={handleCloseResumeModal}
        title="Felix Onyango's Resume"
        headerAction={
          <a
            href="/Felix_Onyango_Resume.pdf"
            download="Felix_Onyango_Resume.pdf"
            className="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors shadow shadow-emerald-500/20"
          >
            <DownloadIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Download</span> PDF
          </a>
        }
      >
        <ResumeContent />
      </Modal>
    </>
  );
};

export default Links;