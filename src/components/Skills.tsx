// <CircleLetterE /> <LayoutTemplate /> <Wrench />

import { Code2, Layers, Wrench, LayoutTemplate } from 'lucide-react';

const skills = [
  {
    icon: Code2,
    title: 'Frontend',
    items: ['React', 'Typescript', 'Tailwind CSS'],
  },
  {
    icon: Layers,
    title: 'Backend',
    items: ['Python', 'Node.js'],
  },
  {
    icon: LayoutTemplate,
    title: 'Prototyping',
    items: ['Canva', 'Figma'],
  },
  // {
  //   icon: CircleLetterE,
  //   title: 'placeholder',
  //   items: ['Power Automate'],
  // },
  {
    icon: Wrench,
    title: 'Tools',
    items: ['Git'],
  },
];

export function Skills() {
  return (
    <section id="skills" className="min-h-screen bg-white text-black px-4 py-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl mb-8 text-center font-mono font-bold">{'<Skills />'}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <div 
                key={skill.title} 
                className="p-8 border-2 border-black hover:bg-black hover:text-white transition-all duration-300 group"
              >
                <Icon size={40} className="mb-4" />
                <h3 className="text-xl mb-4 font-mono">{skill.title}</h3>
                <ul className="space-y-2 text-gray-600 group-hover:text-gray-300 font-mono text-sm">
                  {skill.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="text-green-500 group-hover:text-green-400">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
