const skills = [
  'C', 'Java', 'Python', 'HTML', 'CSS', 'JavaScript', 'Github', 'Vercel'
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-100">Skills</h2>
          <div className="flex-1 h-px bg-slate-800"></div>
        </div>

        <div className="flex flex-wrap gap-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="px-6 py-3 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/50 cursor-default transition-all shadow-sm"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
