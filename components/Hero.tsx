"use client";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center hero-gradient grid-pattern overflow-hidden">
      {/* Decorative orbs */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-[#00d4ff]/[0.025] rounded-full blur-[180px] animate-pulse-soft" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#7b61ff]/[0.02] rounded-full blur-[150px] animate-pulse-soft" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24">
        {/* Badge */}
        <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-white/[0.06] bg-white/[0.02] text-white/50 text-sm mb-14 fade-up">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-pulse-soft" />
          Software Development & AI Solutions
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.2rem] font-bold leading-[1.05] tracking-tight mb-8 fade-up">
          We design, build &
          <br />
          <span className="gradient-text">ship software</span>{" "}
          that
          <br className="hidden sm:block" />
          {" "}moves your business forward
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-white/35 max-w-2xl mx-auto mb-14 leading-relaxed font-light fade-up">
          Custom websites, web apps, and mobile solutions — built fast with
          AI-powered workflows. When your team is stuck on repetitive tasks, we
          automate those too.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 fade-up">
          <a
            href="#contact"
            className="cta-primary px-10 py-4 rounded-full text-white font-medium text-base"
          >
            <span>Start a Project</span>
          </a>
          <a
            href="#work"
            className="cta-secondary px-10 py-4 rounded-full font-medium text-base"
          >
            See Our Work
          </a>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#050505] to-transparent" />
    </section>
  );
}
