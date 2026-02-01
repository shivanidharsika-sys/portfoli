
import React, { useState, useEffect } from 'react';
import Section from './components/Section';
import ChatWidget from './components/ChatWidget';
import { PERSONAL_INFO, PROJECTS, EXPERIENCES, SKILLS } from './constants';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-indigo-500/30">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 py-4' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="text-xl font-display font-bold tracking-tighter">
            Shivani<span className="text-indigo-500">.</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#contact" className="bg-white text-zinc-950 px-4 py-2 rounded-full hover:bg-zinc-200 transition-colors">Contact Me</a>
          </div>
          <button className="md:hidden text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 px-6 min-h-[90vh] flex flex-col justify-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-indigo-600/10 blur-[120px] rounded-full -z-10"></div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-12">
          <div className="animate-in fade-in slide-in-from-left duration-700">
            <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-6">
              Hello I'm
            </div>
            <h1 className="text-6xl md:text-8xl font-display font-bold mb-6 leading-[0.9] tracking-tighter">
              SHIVANI M
            </h1>
            <p className="text-xl text-zinc-400 max-w-lg mb-8 leading-relaxed">
              {PERSONAL_INFO.bio}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg shadow-indigo-500/20 hover:-translate-y-1">
                View My Work
              </a>
              <a href="#contact" className="border border-zinc-800 hover:bg-zinc-800 text-white px-8 py-4 rounded-full font-semibold transition-all">
                Let's Talk
              </a>
            </div>
          </div>
          <div className="relative group animate-in fade-in slide-in-from-right duration-700 delay-150 hidden md:block">
            <div className="absolute inset-0 bg-indigo-500/20 blur-[60px] rounded-full group-hover:bg-indigo-500/30 transition-all"></div>
            <img 
              src="https://picsum.photos/seed/portrait/600/600" 
              alt="Shivani M" 
              className="relative rounded-3xl grayscale hover:grayscale-0 transition-all duration-700 w-full aspect-[4/5] object-cover border border-zinc-800/50 shadow-2xl"
            />
          </div>
        </div>
      </header>

      {/* Featured Projects */}
      <Section id="projects" title="Featured Work" subtitle="A selection of my recent projects where I've tackled complex engineering challenges.">
        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <div key={project.id} className="group glass rounded-3xl overflow-hidden hover:border-zinc-700 transition-all hover:-translate-y-2">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map(t => (
                    <span key={t} className="px-2 py-1 bg-zinc-800 rounded text-[10px] font-bold text-zinc-400 uppercase tracking-wider">{t}</span>
                  ))}
                </div>
                <h3 className="text-2xl font-display font-bold mb-3 group-hover:text-indigo-400 transition-colors">{project.title}</h3>
                <p className="text-zinc-400 text-sm mb-6 leading-relaxed">{project.description}</p>
                <div className="flex items-center gap-4">
                  <a href={project.link} className="flex items-center gap-2 text-sm font-semibold hover:text-indigo-400 transition-colors">
                    Visit Project
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Experience Section */}
      <div id="experience" className="bg-zinc-900/30 border-y border-zinc-800">
        <div className="max-w-4xl mx-auto py-24 px-6 text-center md:text-left">
          <h2 className="text-3xl font-display font-bold mb-12 tracking-tight text-center">Educational History</h2>
          <div className="space-y-12 max-w-2xl mx-auto">
            {EXPERIENCES.map(exp => (
              <div key={exp.id} className="relative pl-10 border-l border-zinc-800 text-left">
                <div className="absolute top-0 left-[-5px] w-2.5 h-2.5 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
                <div className="mb-2 text-xs font-bold text-indigo-400 uppercase tracking-widest">{exp.period}</div>
                <h3 className="text-2xl font-bold">{exp.role}</h3>
                <div className="text-zinc-400 text-base font-medium mb-4">{exp.company}</div>
                <ul className="space-y-3 text-sm text-zinc-500 leading-relaxed">
                  {exp.description.map((desc, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-indigo-500 mt-1">•</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <Section id="contact" title="Get In Touch">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="glass p-8 rounded-3xl border-zinc-800">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Your Name</label>
                <input 
                  type="text" 
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  placeholder="john@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>
              <button className="w-full bg-white text-zinc-950 hover:bg-zinc-200 py-4 rounded-xl font-bold transition-all transform active:scale-[0.98]">
                Send Message
              </button>
            </form>
          </div>
          <div className="flex flex-col justify-center gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4">Contact Information</h3>
            </div>
            <div className="space-y-4">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-4 text-zinc-400 hover:text-white transition-colors cursor-pointer group">
                <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:bg-indigo-500/10 group-hover:border-indigo-500/30">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </div>
                <span>{PERSONAL_INFO.email}</span>
              </a>
              <a href={`tel:${PERSONAL_INFO.phone}`} className="flex items-center gap-4 text-zinc-400 hover:text-white transition-colors cursor-pointer group">
                <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:bg-indigo-500/10 group-hover:border-indigo-500/30">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <span>{PERSONAL_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-zinc-900 text-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-zinc-500">
            <a href={PERSONAL_INFO.socials.github} className="hover:text-white transition-colors">GitHub</a>
            <a href={PERSONAL_INFO.socials.linkedin} className="hover:text-white transition-colors">LinkedIn</a>
            <a href={PERSONAL_INFO.socials.twitter} className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </footer>

      {/* Gemini AI Assistant */}
      <ChatWidget />
    </div>
  );
};

export default App;
