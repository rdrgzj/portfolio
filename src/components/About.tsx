import Terminal from "./Terminal";

export function About() {
  return (
    <section id="about" className="flex items-center px-8 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-2 lg:gap-12">
        <div className="items-center">
          <h2 className="text-6xl sm:text-5xl mb-12 font-mono font-bold">
            {'<About Me />'}
          </h2>
          
          <div className="mb-8">
            <h4 className="text-2xl font-bold leading-tight">
              Lazy enough to dislike repetitive tasks.
            </h4>
            <h3 className="text-4xl font-bold leading-tight mt-2">
              Curious enough to build solutions for them.
            </h3>
          </div>

          <p className="text-lg fptext-gray-600 mt-5">
            This mindset has driven me to develop useful
            applications, streamline organizational workflows,
            find more efficient ways of getting things done,
            and focus on things that really matter.
          </p>
        </div>
        <div>
          <Terminal />
          <p className="text-md text-center text-gray-400 mt-3">
            Use the terminal to know more about me.
          </p>
        </div>
      </div>
    </section>
  );
}
