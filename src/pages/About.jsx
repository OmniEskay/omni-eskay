export default function About() {
  return (
    <section className="relative py-24 px-6">
      <div className="absolute inset-0 bg-nebula-glow opacity-30 pointer-events-none" />
      <div className="relative max-w-4xl mx-auto">
        <h1 className="text-gold text-4xl md:text-5xl font-bold mb-8">
          About
        </h1>
        <p className="text-gray-300 text-lg leading-relaxed mb-10">
          I’m a web developer with a strong cybersecurity mindset, focused on
          building scalable, resilient, and secure digital experiences.
          My work blends clean frontend architecture with defensive development
          principles — assuming real-world threats, not ideal conditions.
        </p>

        <div className="grid gap-6 md:grid-cols-3 mb-14">
          <div className="p-6 rounded-xl bg-black/40 border border-white/10">
            <h3 className="text-lg font-semibold mb-3 text-gold">
              Web Development
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Building modern React applications with clean architecture,
              maintainable codebases, and performance in mind.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-black/40 border border-white/10">
            <h3 className="text-lg font-semibold mb-3 text-gold">
              Cybersecurity Mindset
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              OWASP-aware development, secure defaults, input validation,
              least-privilege thinking, and protection against common
              attack vectors.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-black/40 border border-white/10">
            <h3 className="text-lg font-semibold mb-3 text-gold">
              Systems Thinking
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Designing systems that scale — from frontend components to
              data flows — with clarity, extensibility, and long-term
              maintainability.
            </p>
          </div>
        </div>

        <div className="border-l-4 border-gold pl-6">
          <p className="text-gray-300 italic leading-relaxed">
            “Secure software is not an afterthought — it’s a design decision
            made from the first line of code.”
          </p>
        </div>
      </div>
    </section>
  );
}
