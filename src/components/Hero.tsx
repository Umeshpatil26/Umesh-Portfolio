
import { ArrowRight } from 'lucide-react';
import { FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden" id="home">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/20 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block py-1 px-3 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-sm font-medium mb-6">
            Computer Engineering Student
          </span>
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 text-slate-100">
            Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">Umesh</span>
            <br />
          </h1>
          <p className="text-2xl text-slate-400 mb-8 max-w-xl leading-relaxed">
            Building projects and improving problem-solving skills.
            Learning Data Structures and Algorithms step by step.<br />
            Exploring modern web technologies to create real-world applications.
          </p>

          <div className="flex flex-wrap gap-4 items-center mb-10">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold transition-all transform hover:-translate-y-1"
            >
              View My Projects
              <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold transition-all transform hover:-translate-y-1"
            >
              Contact Me
            </a>
          </div>

          <div className="flex gap-6 items-center">
            <a href="https://github.com/Umeshpatil26" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
              <FiGithub size={24} />
            </a>
            <a href="https://linkedin.com/in/umesh-patil-67b7b732a" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
              <FiLinkedin size={24} />
            </a>
            <a href="https://instagram.com/umeshpatil_7997" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
              <FiInstagram size={24} />
            </a>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="relative w-[500px] h-[500px] mx-auto">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 opacity-20 blur-2xl transform rotate-6"></div>
            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Developer workspace"
              className="relative w-full h-full object-cover rounded-2xl shadow-2xl border border-slate-800 z-10"
            />

          </div>
        </div>
      </div>
    </section>
  );
}
