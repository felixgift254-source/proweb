import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-[80vh] flex items-center justify-center text-center animate-fade-in-up">
      <div className="max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
          Full Stack Developer & <span className="text-emerald-400">Network Engineer</span>
        </h1>
        <p className="mt-6 text-xl md:text-2xl text-stone-400 max-w-3xl mx-auto">
          I craft exceptional digital experiences and robust network infrastructures, blending elegant design with powerful, AI-driven functionality.
        </p>
        <div className="mt-10">
          <a 
            href="#projects"
            className="bg-emerald-500 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-emerald-600 transition-transform transform hover:scale-105 shadow-lg shadow-emerald-500/30"
          >
            View My Work
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;