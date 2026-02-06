import { Link } from "react-router-dom";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 mt-20">
      <div className="absolute inset-0 bg-nebula-glow opacity-20 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 py-10 grid gap-8 md:grid-cols-3 text-sm">
        <div>
          <h3 className="text-lg font-semibold tracking-wide">
            Omni<span className="text-gold">Eskay</span>
          </h3>
          <p className="mt-3 text-gray-400 leading-relaxed">
            Web Developer with a cybersecurity-first mindset.
            Building secure, scalable, and future-ready digital systems.
          </p>
        </div>

        <div>
          <h4 className="font-medium mb-3 text-gray-200">Navigate</h4>
          <ul className="space-y-2 text-gray-400">
            <li>
              <Link to="/" className="hover:text-gold transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/projects" className="hover:text-gold transition">
                Projects
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-gold transition">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gold transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-medium mb-3 text-gray-200">
            Security & Presence
          </h4>
          <ul className="space-y-2 text-gray-400">
            <li className="text-xs text-gray-500">
              OWASP-aware • Defensive coding • Secure by design
            </li>

            <li>
              <a
                href="https://github.com/omnieskay"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition"
              >
                GitHub
              </a>
            </li>

            <li>
              <a
                href="https://www.instagram.com/omnieskay/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/5 text-center py-4 text-xs text-gray-500">
        © {currentYear} OmniEskay. Built with React.
      </div>
    </footer>
  );
}
