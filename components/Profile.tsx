import React from 'react';
import { LocationIcon, GithubIcon, LinkIcon, DownloadIcon } from './Icons';

const Profile: React.FC = () => {
  return (
    <section className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
      <span id="about" className="-mt-24 block" aria-hidden="true"></span>
      <div className="text-center mb-12">
        <p className="text-emerald-400 font-semibold uppercase tracking-wider text-sm mb-2">Get To Know Me</p>
        <h2 className="text-4xl font-bold text-white">Professional Profile</h2>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Profile Picture Card */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative group w-full max-w-sm">
            <div className="absolute -inset-1.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 rounded-3xl blur-lg opacity-40 group-hover:opacity-75 transition duration-500"></div>
            <div className="relative bg-stone-800 border border-stone-700/80 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/profile.jpg" 
                alt="Felix Onyango - Full Stack Developer & Network Engineer" 
                className="w-full h-96 sm:h-[420px] object-cover object-top transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="p-5 bg-stone-800/95 border-t border-stone-700/60 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">Felix Onyango</h3>
                  <p className="text-xs text-stone-400">Full Stack & Network Engineer</p>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-stone-300 bg-stone-700/60 px-2.5 py-1 rounded-full border border-stone-600">
                  <LocationIcon className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Nairobi, Kenya</span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-4 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Available for Full-time Roles & Contracts</span>
          </div>
        </div>

        {/* Right Column: Bio & Core Pillars */}
        <div className="lg:col-span-7 space-y-6 text-stone-300">
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
              Bridging High-Performance Code & Resilient Infrastructure
            </h3>
            <p className="text-base sm:text-lg text-stone-300 leading-relaxed">
              Hello! I'm <span className="text-white font-semibold">Felix</span>, a passionate Full Stack Developer and Network Engineer with over 4 years of hands-on industry experience. I specialize in designing scalable frontend applications with React and TypeScript, engineering performant backends with Node.js, and architecting rock-solid networks.
            </p>
            <p className="mt-3 text-base sm:text-lg text-stone-400 leading-relaxed">
              What sets my approach apart is the synergy between software engineering and systems infrastructure. Rather than viewing applications in isolation, I ensure they operate on secure, optimized foundations—leveraging Docker containerization, pfSense firewalls, TCP/IP network tuning, and modern automated CI/CD workflows.
            </p>
          </div>

          {/* Quick Metrics / Focus Cards */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="bg-stone-800/80 p-4 rounded-xl border border-stone-700/70">
              <span className="text-2xl font-black text-emerald-400">4+</span>
              <p className="text-sm font-semibold text-white mt-1">Years Experience</p>
              <p className="text-xs text-stone-400">Leading full-stack & network initiatives</p>
            </div>
            <div className="bg-stone-800/80 p-4 rounded-xl border border-stone-700/70">
              <span className="text-2xl font-black text-emerald-400">End-to-End</span>
              <p className="text-sm font-semibold text-white mt-1">Full Stack Scope</p>
              <p className="text-xs text-stone-400">React, TypeScript, Node.js & Laravel</p>
            </div>
            <div className="bg-stone-800/80 p-4 rounded-xl border border-stone-700/70">
              <span className="text-2xl font-black text-emerald-400">Infra First</span>
              <p className="text-sm font-semibold text-white mt-1">Network & DevOps</p>
              <p className="text-xs text-stone-400">Docker, pfSense, Cisco, VPNs & Security</p>
            </div>
            <div className="bg-stone-800/80 p-4 rounded-xl border border-stone-700/70">
              <span className="text-2xl font-black text-emerald-400">Enterprise</span>
              <p className="text-sm font-semibold text-white mt-1">High Reliability</p>
              <p className="text-xs text-stone-400">Focus on uptime, speed & security</p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap gap-4 pt-2">
            <a 
              href="#projects" 
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-lg transition-transform transform hover:scale-105 shadow-md shadow-emerald-500/20"
            >
              <LinkIcon className="w-5 h-5" />
              <span>Explore My Projects</span>
            </a>
            <a 
              href="/Felix_Onyango_Resume.pdf" 
              download="Felix_Onyango_Resume.pdf"
              className="inline-flex items-center gap-2 bg-stone-800 hover:bg-stone-700 text-emerald-400 border border-emerald-500/40 hover:border-emerald-400 font-semibold px-5 py-3 rounded-lg transition-transform transform hover:scale-105 shadow-md shadow-emerald-500/10"
            >
              <DownloadIcon className="w-5 h-5 text-emerald-400" />
              <span>Download CV</span>
            </a>
            <a 
              href="#contact" 
              className="inline-flex items-center gap-2 bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 font-semibold px-6 py-3 rounded-lg transition-transform transform hover:scale-105"
            >
              <span>Get In Touch</span>
            </a>
            <a 
              href="https://github.com/felixgift254-source" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-stone-800/60 hover:bg-stone-700 text-stone-300 border border-stone-700 px-4 py-3 rounded-lg transition-colors"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
