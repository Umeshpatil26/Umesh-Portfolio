
import { ExternalLink } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';

const projects = [
  {
    title: 'Amazon Clone',
    description: 'A responsive e-commerce website inspired by Amazon. Built to practice UI design and layout structuring using modern frontend technologies.',
    image: 'Website Screenshot.png',
    tags: ['HTML', 'CSS'],
    github: 'https://github.com/Umeshpatil26/Amazone-Clone',
    live: 'https://amazone-clone-liard.vercel.app',
  },
  {
    title: 'Portfolio Website',
    description: 'A personal portfolio website to showcase my projects, skills, and learning journey. Designed with a clean and responsive UI.',
    image: 'Portfolio Screenshot.png',
    tags: ['React', 'Tailwind CSS', 'TypeScript'],
    github: 'https://github.com/Umeshpatil26/Umesh-Portfolio',
    live: 'https://umesh-portfolio-bb24.vercel.app',
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-100">Featured Projects</h2>
          <div className="flex-1 h-px bg-slate-800"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 flex flex-col h-full hover:border-cyan-500/50 transition-colors"
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10" />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-3 text-slate-400">
                    <a href={project.github} className="hover:text-cyan-400 transition-colors">
                      <FiGithub size={20} />
                    </a>
                    <a href={project.live} className="hover:text-cyan-400 transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>

                <p className="text-slate-400 mb-6 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-mono text-cyan-300 bg-cyan-950/50 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
