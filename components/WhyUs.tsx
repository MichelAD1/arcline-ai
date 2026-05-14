"use client";

const reasons = [
  {
    title: "Development Speed, Without Compromise",
    description:
      "We use AI-powered tools to build 5-10x faster than traditional teams. But faster doesn't mean sloppy — every project is engineered to last.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "You Own Everything",
    description:
      "No vendor lock-in. Every line of code, every design file, every system — it's yours. If you ever want to move on, you take everything with you.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "We Speak Your Language",
    description:
      "No technical jargon, no disappearing acts. You'll always know what we're building, why it matters, and how it impacts your bottom line.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    title: "Partners, Not Vendors",
    description:
      "We don't vanish after launch. We stay embedded with your team to iterate, support, and scale as your business grows. Long-term thinking, always.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-12">
          {/* Left: heading (2 cols) */}
          <div className="lg:col-span-2 fade-up lg:sticky lg:top-32 lg:self-start">
            <p className="text-[#00d4ff] text-sm font-medium uppercase tracking-widest mb-4">
              Why Arcline
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-6">
              The team you wish
              <br />
              <span className="text-white/30">you found sooner.</span>
            </h2>
            <p className="text-white/30 leading-relaxed">
              Small team, big output. We move fast, communicate clearly, and
              care about outcomes — not billable hours.
            </p>
            <div className="mt-8">
              <a
                href="#contact"
                className="cta-secondary px-6 py-3 rounded-full text-sm font-medium inline-block"
              >
                Work With Us &rarr;
              </a>
            </div>
          </div>

          {/* Right: cards (3 cols) */}
          <div className="lg:col-span-3 space-y-4 stagger">
            {reasons.map((reason, i) => (
              <div
                key={i}
                className="glass-card rounded-2xl p-8 fade-up group"
              >
                <div className="flex items-start gap-5">
                  <div className="icon-box flex-shrink-0 text-[#00d4ff]">
                    {reason.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      {reason.title}
                    </h3>
                    <p className="text-white/30 leading-relaxed text-[15px]">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
