import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-[75vh] flex items-center justify-center text-center animate-fade-in-up">
      <div className="max-w-4xl flex flex-col items-center">
        <div className="relative mb-6 group">
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full blur-md opacity-50 group-hover:opacity-80 transition duration-300"></div>
          <img 
            src="/profile.jpg" 
            alt="Felix Onyango" 
            className="relative w-28 h-28 md:w-36 md:h-36 rounded-full object-cover object-top border-2 border-emerald-400 shadow-xl"
            loading="eager"
          />
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800/80 border border-stone-700 text-stone-300 text-sm mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Lead Full Stack Developer & Network Engineer</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
          Engineering Resilient Code & <span className="text-emerald-400">Robust Infrastructure</span>
        </h1>
        <p className="mt-6 text-xl md:text-2xl text-stone-400 max-w-3xl mx-auto">
          I craft exceptional digital experiences and rock-solid network systems, blending elegant web development with enterprise-grade networking.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a 
            href="#projects"
            className="bg-emerald-500 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-emerald-600 transition-transform transform hover:scale-105 shadow-lg shadow-emerald-500/30"
          >
            View My Work
          </a>
          <a 
            href="#profile"
            className="bg-stone-800 text-stone-200 border border-stone-700 font-bold py-3 px-8 rounded-lg text-lg hover:bg-stone-700 hover:text-white transition-transform transform hover:scale-105"
          >
            About Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
