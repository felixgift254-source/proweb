import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-[80vh] flex items-center animate-fade-in-up">
      <div className="flex flex-col md:flex-row items-center justify-between w-full gap-12">
        <div className="md:w-3/5 text-center md:text-left">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
            Full Stack Developer & <span className="text-emerald-400">Network Engineer</span>
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-stone-400 max-w-3xl mx-auto md:mx-0">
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
        <div className="md:w-2/5 flex justify-center">
            <img 
                src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1120&q=80" 
                alt="Abstract image of a laptop with glowing lights"
                className="rounded-full shadow-2xl border-4 border-stone-700 w-64 h-64 md:w-80 md:h-80 object-cover"
            />
        </div>
      </div>
    </section>
  );
};

export default Hero;