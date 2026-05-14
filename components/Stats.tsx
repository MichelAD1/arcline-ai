"use client";

export default function Stats() {
  return (
    <section className="py-24 px-6 fade-up">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {[
            { value: "50+", label: "Projects Delivered" },
            { value: "48h", label: "Average Turnaround" },
            { value: "10x", label: "Efficiency Gains" },
            { value: "99%", label: "Client Satisfaction" },
          ].map((stat, i) => (
            <div key={i} className="text-center md:border-r md:last:border-r-0 border-white/[0.04]">
              <div className="stat-line mx-auto" />
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold shimmer-text mb-2">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-white/20 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
