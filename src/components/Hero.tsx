import { ArrowDown, FileDown } from 'lucide-react';
 
export function Hero() {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth'})
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-black text-white px-4">
      <div className="max-w-4xl text-center">
        <div className="mb-6 text-gray-500 font-mono">
          const <span className="text-white">developer</span> = {'{'}
        </div>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl mb-6 font-mono">Jana Rodriguez</h1>
        <div className="mb-8 text-gray-500 font-mono">{'}'}</div>
        <p className="text-xl sm:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto">
          AI Automation, Full-Stack WebDev
        </p>
        <div className="inline-flex font-mono gap-4">
          <button 
            onClick={scrollToProjects}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-mono hover:bg-gray-200 transition-colors"
          >
            view_projects()
            <ArrowDown size={20} />
          </button>
          <a
            href={`${import.meta.env.BASE_URL}Jana_Rodriguez_CV.pdf`}
            download="Jana_Rodriguez_CV.pdf"
            className="inline-flex items-center gap-2 px-8 py-4 border border-white text-white font-mono hover:bg-white hover:text-black transition-colors"
          >
            download_cv()
            <FileDown size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}
