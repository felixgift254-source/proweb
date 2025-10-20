
import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <section className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
      <h2 className="text-4xl font-bold text-white mb-12 text-center">Technical Skills</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
        {SKILLS.map((skill, index) => (
          <div 
            key={skill.name}
            className="bg-stone-800 p-6 rounded-lg flex flex-col items-center justify-center gap-4 transition-transform transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/20 animate-float"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            <div className="w-16 h-16 text-emerald-400">
              {skill.icon}
            </div>
            <span className="text-lg font-semibold text-white">{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;