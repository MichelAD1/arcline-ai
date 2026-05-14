"use client";

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We learn your business, map your workflows, and identify the highest-impact opportunities — where software and automation can save you the most time and money.",
    icon: (
      <svg className="w-5 h-5 text-[#00d4ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Design & Build",
    description:
      "We design the solution, get your sign-off, then build it fast. You see real progress in days, with full transparency at every step. No surprises.",
    icon: (
      <svg className="w-5 h-5 text-[#00d4ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Launch & Grow",
    description:
      "We deploy, test, and optimize. Then we train your team and stick around. As your business grows, we help you scale — new features, new systems, continuous improvement.",
    icon: (
      <svg className="w-5 h-5 text-[#00d4ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
];

export default function Process() {
  return (
    <section id="process" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 fade-up">
          <p className="text-[#00d4ff] text-sm font-medium uppercase tracking-widest mb-4">
            Our Process
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            From first call to launch,
            <br />
            <span className="text-white/30">in three clear steps.</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 stagger">
          {steps.map((step) => (
            <div key={step.number} className="glass-card rounded-2xl p-10 fade-up group relative">
              {/* Step number watermark */}
              <div className="absolute top-8 right-8 text-5xl font-black text-white/[0.02] group-hover:text-white/[0.04] transition-colors duration-500">
                {step.number}
              </div>

              <div className="icon-box mb-8">
                {step.icon}
              </div>

              <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
              <p className="text-white/30 leading-relaxed text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
