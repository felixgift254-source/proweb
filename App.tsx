import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Profile from './components/Profile';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Blog from './components/Blog';
import Testimonials from './components/Testimonials';
import Links from './components/Links';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

const App: React.FC = () => {
  return (
    <div className="bg-stone-900 min-h-screen">
      <Header />
      <main className="container mx-auto px-6 md:px-12">
        <div id="home" className="pt-24">
          <Hero />
        </div>
        <div id="profile" className="pt-24">
          <Profile />
        </div>
        <div id="skills" className="pt-24">
          <Skills />
        </div>
        <div id="projects" className="pt-24">
          <Projects />
        </div>
        <div id="blog" className="pt-24">
          <Blog />
        </div>
        <div id="testimonials" className="pt-24">
          <Testimonials />
        </div>
        <div id="resources" className="pt-24">
          <Links />
        </div>
        <div id="contact" className="pt-24">
          <Contact />
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default App;
