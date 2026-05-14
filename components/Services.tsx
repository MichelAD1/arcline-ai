"use client";

export default function Services() {
  return (
    <section id="services" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="max-w-2xl mb-16 fade-up">
          <p className="text-[#00d4ff] text-sm font-medium uppercase tracking-widest mb-4">
            Services
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6">
            Everything you need to
            <br />
            <span className="text-white/30">go digital, done right.</span>
          </h2>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 stagger">
          {/* Card 1 — Website Dev (large) */}
          <div className="lg:col-span-2 bento-featured accent-line rounded-2xl p-10 sm:p-12 fade-up">
            <div className="flex flex-col h-full">
              <div className="icon-box mb-6">
                <svg className="w-5 h-5 text-[#00d4ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold mb-3">
                Website & Web App Development
              </h3>
              <p className="text-white/30 leading-relaxed text-base mb-8 max-w-lg">
                From corporate websites to complex web platforms — we design and
                build digital products that look premium and perform flawlessly.
                Responsive, fast, and built to convert.
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {["Corporate Sites", "E-commerce", "Web Platforms", "Landing Pages", "Dashboards"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1.5 rounded-full border border-[#00d4ff]/10 text-[#00d4ff]/50 bg-[#00d4ff]/[0.03]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Card 2 — Mobile Apps */}
          <div className="glass-card accent-line rounded-2xl p-8 sm:p-10 fade-up">
            <div className="icon-box mb-6">
              <svg className="w-5 h-5 text-[#00d4ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">Mobile Apps</h3>
            <p className="text-white/30 leading-relaxed text-sm mb-6">
              Native-feeling mobile applications for iOS and Android. From
              concept to App Store — built to engage users and grow your reach.
            </p>
            <div className="flex flex-wrap gap-2">
              {["iOS", "Android", "Cross-platform"].map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1.5 rounded-full border border-white/[0.06] text-white/25 bg-white/[0.02]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Card 3 — AI Automation */}
          <div className="glass-card accent-line rounded-2xl p-8 sm:p-10 fade-up">
            <div className="icon-box mb-6">
              <svg className="w-5 h-5 text-[#00d4ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">AI Automation</h3>
            <p className="text-white/30 leading-relaxed text-sm mb-6">
              Replace repetitive manual work with intelligent automation. Data
              entry, reporting, customer replies, scheduling — we make it run
              itself.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Workflows", "Data Processing", "Auto-replies"].map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1.5 rounded-full border border-white/[0.06] text-white/25 bg-white/[0.02]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Card 4 — AI Integration */}
          <div className="glass-card accent-line rounded-2xl p-8 sm:p-10 fade-up">
            <div className="icon-box mb-6">
              <svg className="w-5 h-5 text-[#00d4ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">AI Integration</h3>
            <p className="text-white/30 leading-relaxed text-sm mb-6">
              Already have systems? We add AI on top — intelligent search,
              chatbots, smart analytics, document processing. Make your existing
              tools work smarter.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Chatbots", "Smart Search", "Analytics"].map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1.5 rounded-full border border-white/[0.06] text-white/25 bg-white/[0.02]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Card 5 — Custom Software */}
          <div className="glass-card accent-line rounded-2xl p-8 sm:p-10 fade-up">
            <div className="icon-box mb-6">
              <svg className="w-5 h-5 text-[#00d4ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">Custom Software</h3>
            <p className="text-white/30 leading-relaxed text-sm mb-6">
              When off-the-shelf doesn&apos;t cut it, we build exactly what your
              business needs. Internal tools, CRMs, booking systems, inventory
              management — from scratch.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Internal Tools", "CRM", "Management Systems"].map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1.5 rounded-full border border-white/[0.06] text-white/25 bg-white/[0.02]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
