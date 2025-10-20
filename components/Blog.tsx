import React from 'react';
import { BLOG_POSTS } from '../constants';
import { ArrowRightIcon } from './Icons';

const Blog: React.FC = () => {
  return (
    <section className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
      <h2 className="text-4xl font-bold text-white mb-12 text-center">From the Blog</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {BLOG_POSTS.map((post) => (
          <a 
            key={post.title}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-stone-800 p-6 rounded-lg border border-stone-700 flex flex-col transition-all duration-300 hover:border-emerald-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/20"
          >
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">{post.title}</h3>
            <p className="text-stone-400 flex-grow">{post.excerpt}</p>
            <div className="flex flex-wrap gap-2 my-4">
              {post.tags.map((tag) => (
                <span key={tag} className="bg-stone-700 text-stone-300 text-xs font-medium px-2.5 py-1 rounded-full">{tag}</span>
              ))}
            </div>
            <div className="mt-auto flex items-center text-emerald-400 font-semibold">
              <span>Read More</span>
              <ArrowRightIcon className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Blog;