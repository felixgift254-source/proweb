import React, { useState } from 'react';
import { BLOG_POSTS } from '../constants';
import type { BlogPost } from '../types';
import { ArrowRightIcon } from './Icons';
import Modal from './Modal';

// Parser to convert markdown into styled JSX elements inside the modal
const parseArticleMarkdown = (text: string) => {
  const lines = text.trim().split('\n');
  const elements: React.ReactNode[] = [];
  let inCodeBlock = false;
  let codeBuffer: string[] = [];
  let codeBlockKey = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith('```')) {
      if (inCodeBlock) {
        // Ending code block
        elements.push(
          <pre key={`code-${codeBlockKey++}`} className="bg-stone-900 border border-stone-700/80 rounded-lg p-4 font-mono text-emerald-300 text-sm overflow-x-auto my-4">
            <code>{codeBuffer.join('\n')}</code>
          </pre>
        );
        codeBuffer = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeBuffer.push(line);
      continue;
    }

    if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i} className="text-xl font-bold text-white mt-6 mb-2">
          {line.replace('### ', '')}
        </h3>
      );
    } else if (line.startsWith('## ')) {
      elements.push(
        <h2 key={i} className="text-2xl font-bold text-white mt-8 mb-3 border-b border-stone-700 pb-2">
          {line.replace('## ', '')}
        </h2>
      );
    } else if (line.startsWith('# ')) {
      elements.push(
        <h1 key={i} className="text-3xl font-extrabold text-white mb-4">
          {line.replace('# ', '')}
        </h1>
      );
    } else if (line.startsWith('---')) {
      elements.push(<hr key={i} className="border-stone-700 my-6" />);
    } else if (line.startsWith('- ')) {
      const itemText = line.substring(2);
      elements.push(
        <li key={i} className="list-disc ml-5 mb-1.5 text-stone-300 leading-relaxed">
          {renderFormattedText(itemText)}
        </li>
      );
    } else if (line.match(/^\d+\.\s/)) {
      const itemText = line.replace(/^\d+\.\s/, '');
      elements.push(
        <li key={i} className="list-decimal ml-5 mb-1.5 text-stone-300 leading-relaxed">
          {renderFormattedText(itemText)}
        </li>
      );
    } else if (line.trim() !== '') {
      elements.push(
        <p key={i} className="text-stone-300 mb-4 leading-relaxed text-base">
          {renderFormattedText(line)}
        </p>
      );
    }
  }

  return elements;
};

// Helper to support **bold** and `code` inline spans
const renderFormattedText = (str: string): React.ReactNode => {
  const parts = str.split(/(\*\*.*?\*\*|`.*?`)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={index} className="bg-stone-900 text-emerald-400 px-1.5 py-0.5 rounded text-sm font-mono border border-stone-700/60">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
};

const Blog: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<BlogPost | null>(null);

  const handleOpenArticle = (post: BlogPost) => {
    setSelectedArticle(post);
  };

  const handleCloseArticle = () => {
    setSelectedArticle(null);
  };

  return (
    <>
      <section className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
        <div className="text-center mb-12">
          <p className="text-emerald-400 font-semibold uppercase tracking-wider text-sm mb-2">Technical Insights</p>
          <h2 className="text-4xl font-bold text-white">From the Blog</h2>
          <p className="text-stone-400 max-w-2xl mx-auto mt-2 text-base">
            Articles and deep dives on software architecture, network infrastructure, and real-time systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {BLOG_POSTS.map((post) => (
            <button 
              key={post.id}
              onClick={() => handleOpenArticle(post)}
              className="group bg-stone-800 p-6 rounded-lg border border-stone-700 flex flex-col text-left transition-all duration-300 hover:border-emerald-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/20 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <div className="flex justify-between items-center text-xs text-stone-400 mb-3 w-full">
                <span>{post.date}</span>
                <span className="bg-stone-700/60 text-emerald-400 px-2.5 py-0.5 rounded-full font-medium border border-stone-600/60">
                  {post.readTime}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors leading-snug">
                {post.title}
              </h3>
              <p className="text-stone-400 flex-grow text-sm leading-relaxed mb-4">
                {post.excerpt}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <span key={tag} className="bg-stone-700 text-stone-300 text-xs font-medium px-2.5 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex items-center text-emerald-400 font-semibold text-sm">
                <span>Read Full Article</span>
                <ArrowRightIcon className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* In-App Reader Modal */}
      <Modal
        isOpen={!!selectedArticle}
        onClose={handleCloseArticle}
        title={selectedArticle?.title || 'Article'}
      >
        {selectedArticle && (
          <article className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 pb-4 border-b border-stone-700 text-sm">
              <span className="text-stone-400">{selectedArticle.date}</span>
              <span className="text-stone-600">•</span>
              <span className="text-emerald-400 font-medium">{selectedArticle.readTime}</span>
              <span className="text-stone-600">•</span>
              <div className="flex flex-wrap gap-1.5">
                {selectedArticle.tags.map((tag) => (
                  <span key={tag} className="bg-stone-700/60 text-stone-300 text-xs px-2 py-0.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 text-stone-300">
              {parseArticleMarkdown(selectedArticle.content)}
            </div>

            <div className="mt-8 pt-6 border-t border-stone-700 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img 
                  src="/profile.jpg" 
                  alt="Felix Onyango" 
                  className="w-10 h-10 rounded-full object-cover object-top border border-emerald-400"
                />
                <div>
                  <p className="text-sm font-semibold text-white">Felix Onyango</p>
                  <p className="text-xs text-stone-400">Lead Full Stack Developer & Network Engineer</p>
                </div>
              </div>
              <a 
                href="#contact" 
                onClick={handleCloseArticle}
                className="text-xs font-medium bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 rounded-md transition-colors"
              >
                Discuss Article
              </a>
            </div>
          </article>
        )}
      </Modal>
    </>
  );
};

export default Blog;
