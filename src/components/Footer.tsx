import { FiGithub, FiInstagram, FiLinkedin } from 'react-icons/fi';

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start">
          <a href="#" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
            Portfolio
          </a>
          <p className="text-slate-500 text-sm flex items-center gap-1">
            Built by Umesh Patil
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a href="https://github.com/Umeshpatil26" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-cyan-400 transition-colors">
            <span className="sr-only">GitHub</span>
            <FiGithub size={20} />
          </a>
          <a href="https://linkedin.com/in/umesh-patil-67b7b732a" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-cyan-400 transition-colors">
            <span className="sr-only">LinkedIn</span>
            <FiLinkedin size={20} />
          </a>
          <a href="https://instagram.com/umeshpatil_7997" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-cyan-400 transition-colors">
            <span className="sr-only">Instagram</span>
            <FiInstagram size={20} />
          </a>
        </div>

        <div className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Umesh Patil. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
