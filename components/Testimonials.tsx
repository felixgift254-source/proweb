import React from 'react';
import { TESTIMONIALS } from '../constants';
import { QuoteIcon } from './Icons';

const Testimonials: React.FC = () => {
  return (
    <section className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
      <h2 className="text-4xl font-bold text-white mb-12 text-center">What Others Say</h2>
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {TESTIMONIALS.map((testimonial, index) => (
          <blockquote key={index} className="bg-stone-800 p-8 rounded-lg border border-stone-700 flex flex-col justify-between">
            <div>
                <QuoteIcon className="w-10 h-10 text-emerald-500 mb-4" />
                <p className="text-stone-300 italic leading-relaxed">
                "{testimonial.quote}"
                </p>
            </div>
            <footer className="mt-6 text-right">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="text-stone-400 text-sm">{testimonial.affiliation}</p>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;