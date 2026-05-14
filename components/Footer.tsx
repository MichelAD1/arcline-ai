export default function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-white/[0.04]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold">
            <span className="gradient-text">Arcline</span>
            <span className="text-white/40 font-light ml-1">AI</span>
          </span>
          <span className="text-white/10">|</span>
          <span className="text-xs text-white/20">
            &copy; {new Date().getFullYear()}
          </span>
        </div>
        <div className="flex items-center gap-8 text-xs text-white/20">
          <a
            href="#services"
            className="hover:text-white/50 transition-colors duration-300"
          >
            Services
          </a>
          <a
            href="#process"
            className="hover:text-white/50 transition-colors duration-300"
          >
            Process
          </a>
          <a
            href="#why-us"
            className="hover:text-white/50 transition-colors duration-300"
          >
            Why Us
          </a>
          <a
            href="#contact"
            className="hover:text-white/50 transition-colors duration-300"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
