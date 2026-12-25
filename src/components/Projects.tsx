import { CodeXml, ExternalLink, ImageOff } from 'lucide-react';
import activitiesHub from '../assets/Activities-Hub.png';

const projects = [
  {
    id: 1,
    title: 'Activities Hub',
    description: "Centralized logistics hub for UP CURSOR's Activities Committee.",
    image: activitiesHub,
    demoUrl: 'https://logistics-gray-six.vercel.app/',
    sourceUrl: 'https://github.com/rdrgzj/activities-hub',
    tags: ['React', 'Typescript', 'Tailwind CSS', 'Vite', 'Vercel'],
  },
];

export function Projects() {
  return (
    <section id="projects" className="min-h-screen bg-black text-white px-4 py-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl mb-14 text-center font-mono font-bold">
          {'<Projects />'}
        </h2>

        <div className="flex flex-wrap justify-center gap-8">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="group w-full md:w-[calc(50%_-_1rem)] bg-white/5 hover:bg-white/10 transition-all duration-300 overflow-hidden border border-white/10"
            >
              <div className="grid aspect-video place-items-center overflow-hidden bg-gray-900">
                <img
                  key={project.image}
                  src={project.image}
                  alt={project.title}
                  onError={(event) => { event.currentTarget.hidden = true; }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <ImageOff aria-hidden="true" className="hidden text-gray-400 [[hidden]+&]:block" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl mb-3 font-mono">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="px-3 py-1 bg-white/10 text-sm border border-white/20 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 font-mono text-sm">
                  <button
                    onClick={() => window.open(project.demoUrl, '_blank', 'noreferrer')}
                    className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors"
                  >
                    <ExternalLink size={18} />
                    demo
                  </button>
                  <button
                    onClick={() => window.open(project.sourceUrl, '_blank', 'noreferrer')}
                    className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors"
                  >
                    <CodeXml size={18} />
                    source
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
