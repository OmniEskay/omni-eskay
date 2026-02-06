import { NavLink } from "react-router-dom";
import { useState } from "react";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/projects" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-black/40 border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        <NavLink
          to="/"
          className="text-xl font-semibold tracking-wide"
          onClick={() => setIsOpen(false)}
        >
          Omni<span className="text-gold">Eskay</span>
        </NavLink>

        <ul className="hidden md:flex gap-8 text-sm">
          {navItems.map(item => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `transition hover:text-gold ${
                    isActive ? "text-gold" : "text-gray-300"
                  }`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-300 focus:outline-none focus:ring-2 focus:ring-gold rounded"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          <span className="block w-6 h-0.5 bg-current mb-1" />
          <span className="block w-6 h-0.5 bg-current mb-1" />
          <span className="block w-6 h-0.5 bg-current" />
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden bg-black/80 backdrop-blur border-t border-white/10">
          <ul className="flex flex-col px-6 py-4 space-y-4 text-sm">
            {navItems.map(item => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block transition hover:text-gold ${
                      isActive ? "text-gold" : "text-gray-300"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
