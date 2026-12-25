import { Menu, X } from 'lucide-react';
import { useState } from 'react';
 
export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false)
    }   
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8y">
        <div className="flex justify-between items-center h-16">
          <button 
            onClick={() => scrollToSection('hero')} 
            className="text-white hover:text-gray-300 transition-colors font-mono"
          >
            {'<jana />'}
          </button>

          {/* desktop */}
          <div className="hidden md:flex space-x-8 font-mono">
            <button 
              onClick={() => scrollToSection('about')} 
              className="text-white hover:text-gray-300 transition-colors"
            >
              .about()
            </button>
            <button
              onClick={() => scrollToSection('projects')} 
              className="text-white hover:text-gray-300 transition-colors"
            >
              .projects()
            </button>
            <button
              onClick={() => scrollToSection('skills')} 
              className="text-white hover:text-gray-300 transition-colors"
            >
              .skills()
            </button>
            <button
              onClick={() => scrollToSection('contact')} 
              className="text-white hover:text-gray-300 transition-colors"
            >
              .contact()
            </button>
          </div>

          {/* mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* mobile */}
      {isMenuOpen && (
        <div className="md:hidden bg-black border-t border-white/10">
          <div className="px-4 py-4 space-y-4 font-mono">
            <button
              onClick={() => scrollToSection('about')} 
              className="block w-full text-left text-white hover:text-gray-300 transition-colors"
            >
              .about()
            </button>
            <button
              onClick={() => scrollToSection('projects')} 
              className="block w-full text-left text-white hover:text-gray-300 transition-colors"
            >
              .projects()
            </button>
            <button
              onClick={() => scrollToSection('skills')} 
              className="block w-full text-left text-white hover:text-gray-300 transition-colors"
            >
              .skills()
            </button>
            <button
              onClick={() => scrollToSection('contact')} 
              className="block w-full text-left text-white hover:text-gray-300 transition-colors"
            >
              .contact()
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
