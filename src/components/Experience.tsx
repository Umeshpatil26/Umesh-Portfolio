
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    role: 'Learning Data Structures & Algorithms',
    description: 'Actively learning and practicing DSA to improve problem-solving and coding skills through regular practice.',
    skills: ['C', 'Java'],
  },
  {
    role: 'Frontend Development Journey',
    description: 'Learning and building user interfaces using HTML, CSS, JavaScript, and React. Focused on creating responsive and clean designs.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-100">Experience</h2>
          <div className="flex-1 h-px bg-slate-800"></div>
        </div>

        <div className="relative border-l border-slate-800 ml-3 md:ml-6 space-y-12 pb-12">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="relative pl-8 md:pl-12"
            >
              <div className="absolute -left-[21px] top-1 bg-slate-900 p-2 rounded-full border border-slate-700 text-cyan-400">
                <Briefcase size={16} />
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-slate-200">
                  {exp.role}
                </h3>
              </div>

              <p className="text-slate-400 mb-6 leading-relaxed">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-xs font-medium bg-slate-800 text-slate-300 rounded-full border border-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
