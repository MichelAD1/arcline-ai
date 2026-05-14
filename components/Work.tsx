"use client";

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    description:
      "Full-stack e-commerce platform with inventory management, payment processing, and real-time analytics dashboard.",
    gradient: "from-[#00d4ff]/10 to-[#7b61ff]/10",
    metrics: ["3x conversion rate", "Sub-2s load time"],
  },
  {
    title: "Operations Automation Suite",
    category: "AI Automation",
    description:
      "Automated reporting, invoice processing, and client communication for a logistics company — saving 40+ hours per week.",
    gradient: "from-[#7b61ff]/10 to-[#ff6b6b]/10",
    metrics: ["40h/week saved", "Zero manual errors"],
  },
  {
    title: "Client Portal & CRM",
    category: "Custom Software",
    description:
      "Custom client management platform with AI-powered lead scoring, automated follow-ups, and team collaboration tools.",
    gradient: "from-[#ff6b6b]/10 to-[#00d4ff]/10",
    metrics: ["2x client retention", "Fully custom"],
  },
];

export default function Work() {
  return (
    <section id="work" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16 fade-up">
          <div>
            <p className="text-[#00d4ff] text-sm font-medium uppercase tracking-widest mb-4">
              Our Work
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              Projects that
              <br />
              <span className="text-white/30">speak for themselves.</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="cta-secondary px-6 py-3 rounded-full text-sm font-medium self-start sm:self-auto"
          >
            Start Your Project &rarr;
          </a>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 stagger">
          {projects.map((project, i) => (
            <div
              key={i}
              className="group glass-card rounded-2xl overflow-hidden fade-up"
            >
              {/* Preview area */}
              <div
                className={`h-52 sm:h-64 bg-gradient-to-br ${project.gradient} relative`}
              >
                {/* Placeholder pattern */}
                <div className="absolute inset-0 grid-pattern opacity-50" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-14 rounded-lg border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm" />
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <p className="text-xs uppercase tracking-widest text-[#00d4ff]/50 mb-3">
                  {project.category}
                </p>
                <h3 className="text-lg font-semibold mb-3">{project.title}</h3>
                <p className="text-white/30 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {project.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="text-xs text-white/40 flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#00d4ff]/50" />
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
