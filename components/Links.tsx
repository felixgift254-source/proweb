import React, { useState } from 'react';
import { LINKS } from '../constants';
import Modal from './Modal';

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

const Links: React.FC = () => {
  const [isPitchModalOpen, setIsPitchModalOpen] = useState(false);

  const handleOpenPitchModal = () => setIsPitchModalOpen(true);
  const handleClosePitchModal = () => setIsPitchModalOpen(false);

  return (
    <>
      <section className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
        <h2 className="text-4xl font-bold text-white mb-12 text-center">Resources & Downloads</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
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
              )
            }

            return (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-stone-800 p-8 rounded-lg border border-stone-700 flex flex-col items-center text-center transition-all duration-300 hover:border-emerald-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/20"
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
    </>
  );
};

export default Links;
