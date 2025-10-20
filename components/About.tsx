import React from 'react';

const About: React.FC = () => {
  return (
    <section className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
      <h2 className="text-4xl font-bold text-white mb-8 text-center">About Me</h2>
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/3">
          <img 
            src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1120&q=80" 
            alt="Abstract tech background with a laptop" 
            className="rounded-full shadow-lg border-4 border-stone-700 w-64 h-64 mx-auto object-cover"
          />
        </div>
        <div className="w-full md:w-2/3 text-lg text-stone-400 space-y-4">
          <p>
            Hello! I'm Felix, a passionate full stack developer and network engineer with a knack for building high-performance web applications and designing resilient network infrastructures. With over 8 years in the industry, I've honed my skills across the stack, from the React ecosystem to robust Node.js backends.
          </p>
          <p>
            My journey into tech was driven by a fascination with how code translates into tangible, interactive experiences. Today, I'm particularly excited about the intersection of frontend development and artificial intelligence, leveraging tools like the Gemini API to create smarter, more personalized applications.
          </p>
          <p>
            When I'm not coding, you can find me exploring new hiking trails, experimenting with new recipes, or contributing to open-source projects.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;