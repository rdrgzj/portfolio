import { useState } from 'react';
import { Send } from 'lucide-react';
import { FaLinkedin, FaGithub } from "react-icons/fa";

const email = 'janafaye.rodriguez@gmail.com';

export function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');

  async function sendMessage(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    if (!String(data.get('message') ?? '').trim()) {
      setStatus('Please enter a message.');
      return;
    }

    setSending(true);
    setStatus('');
    try {
      const response = await fetch('https://formsubmit.co/ajax/' + email, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== 'true') {
        throw new Error('Submission failed');
      }
      form.reset();
      setStatus('Thanks! Your message was sent.');
    } catch {
      setStatus('Could not confirm submission. You can email me at ' + email);
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="min-h-screen flex items-center bg-black text-white px-4 py-20">
      <div className="max-w-4xl mx-auto text-center w-full">
        <h2 className="text-4xl sm:text-5xl mb-4 font-mono">{'<Contact />'}</h2>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-mono">
          // Open to new opportunities and collaborations
        </p>
        <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
          Have a problem worth solving, an idea worth exploring, or an opportunity to work together? Let's connect!
        </p>
        
        <form onSubmit={sendMessage} className="mx-auto max-w-xl text-left font-mono">
          <input type="hidden" name="_subject" value="New portfolio message" />
          <fieldset disabled={sending} className="space-y-5">
            <label className="block">
              Your email
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
                className="mt-2 block w-full border border-white/30 bg-white/5 p-3 focus:border-white"
              />
            </label>
            <label className="block">
              Message
              <textarea
                name="message"
                required
                rows={5}
                maxLength={5000}
                placeholder="What would you like to work on?"
                className="mt-2 block w-full resize-y border border-white/30 bg-white/5 p-3 focus:border-white"
              />
            </label>
            <button
              type="submit"
              className="mx-auto flex items-center gap-3 px-8 py-4 bg-white text-black hover:bg-gray-200 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait"
            >
              <Send size={20} />
              {sending ? 'sending...' : 'send_message()'}
            </button>
          </fieldset>
          <p role="status" className="mt-2 min-h-10 text-center break-words text-sm text-gray-300">{status}</p>
        </form>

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
