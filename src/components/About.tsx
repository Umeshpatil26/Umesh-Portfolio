
import { Code2, Database, Layout } from 'lucide-react';

export function About() {
  const cards = [
    {
      title: 'Learning DSA',
      description: 'Building a strong foundation in Data Structures and Algorithms by solving problems and improving logical thinking.',
      icon: <Layout className="w-8 h-8 text-cyan-400" />,
    },
    {
      title: 'Frontend Development',
      description: 'Creating responsive and interactive user interfaces using HTML, CSS, JavaScript, and React.',
      icon: <Database className="w-8 h-8 text-blue-400" />,
    },
    {
      title: 'Hands-on Projects',
      description: 'Applying knowledge by creating practical and meaningful projects.',
      icon: <Code2 className="w-8 h-8 text-indigo-400" />,
    },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-100">About Me</h2>
          <div className="flex-1 h-px bg-slate-800"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div
            className="text-slate-400 space-y-6 text-lg leading-relaxed"
          >
            <p>
              I am a Computer Engineering student passionate about building web applications and improving my problem-solving skills. I am currently focused on learning Data Structures and Algorithms while practicing consistently on coding platforms.
            </p>
            <p>
              I am also exploring Full Stack Development using modern technologies like JavaScript and React, and I enjoy creating projects that solve real-world problems.
            </p>
            <p>
              My goal is to grow into a skilled software developer and contribute to impactful software solutions.
            </p>
          </div>

          <div className="grid gap-6">
            {cards.map((card) => (
              <div
                key={card.title}
                className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-colors group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-slate-950 group-hover:scale-110 transition-transform">
                    {card.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-200 mb-2">{card.title}</h3>
                    <p className="text-slate-400">{card.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
