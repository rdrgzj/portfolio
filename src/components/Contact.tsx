import { Mail } from 'lucide-react';
import { FaLinkedin, FaGithub } from "react-icons/fa";

export function Contact() {
  return (
    <section id="contact" className="min-h-screen flex items-center bg-black text-white px-4 py-20">
      <div className="max-w-4xl mx-auto text-center w-full">
        <h2 className="text-4xl sm:text-5xl mb-4 font-mono">{'<Contact />'}</h2>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-mono">
          // Open to new opportunities and collaborations
        </p>
        <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
          Whether you're looking to build a new product, need help with an existing project, 
          or just want to discuss technology, I'd love to hear from you.
        </p>
        
        <a 
          href="mailto:janafaye.rodriguez@gmail.com" 
          className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black hover:bg-gray-200 transition-colors font-mono mb-12"
        >
          <Mail size={24} />
          get_in_touch()
        </a>

        <div className="flex justify-center gap-6 mb-12">
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-12 h-12 flex items-center justify-center border border-white/20 hover:bg-white hover:text-black transition-all"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={24} />
          </a>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-12 h-12 flex items-center justify-center border border-white/20 hover:bg-white hover:text-black transition-all"
            aria-label="GitHub"
          >
            <FaGithub size={24} />
          </a>
        </div>

        <div className="border-t border-white/10 pt-8">
          <p className="text-gray-500 font-mono text-sm">© 2026</p>
        </div>
      </div>
    </section>
  );
}