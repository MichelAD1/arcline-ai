"use client";

export default function TrustStrip() {
  return (
    <section className="py-16 px-6 overflow-hidden fade-up">
      <div className="max-w-6xl mx-auto">
        <p className="text-center text-xs uppercase tracking-[0.25em] text-white/15 mb-10">
          Trusted by forward-thinking companies
        </p>

        {/* Marquee container */}
        <div className="relative">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#050505] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#050505] to-transparent z-10" />

          <div className="flex animate-marquee">
            {[...Array(2)].map((_, setIndex) => (
              <div key={setIndex} className="flex items-center gap-16 px-8 shrink-0">
                {[
                  "ENTERPRISE CO",
                  "STARTUP INC",
                  "GLOBAL TECH",
                  "RETAIL GROUP",
                  "FINTECH LTD",
                  "HEALTH PLUS",
                  "MEDIA HOUSE",
                  "TRADE HUB",
                ].map((name) => (
                  <div
                    key={`${setIndex}-${name}`}
                    className="text-white/[0.08] text-lg font-semibold tracking-wider whitespace-nowrap select-none"
                  >
                    {name}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
