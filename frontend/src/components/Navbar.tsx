
import { useState } from "react";
import { Link } from "react-router-dom";
import { Users, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Explore", href: "#categories" },
  { name: "Features", href: "#features" },
  { name: "How It Works", href: "#how-it-works" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isAuthenticated = Boolean(localStorage.getItem("token"));

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#080b18]/90 backdrop-blur-xl px-6 md:px-12">

      <div className="max-w-7xl mx-auto h-20 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
            <Users size={23} />
          </div>

          <span className="text-xl font-bold text-white">
            Collab<span className="text-purple-400">Sphere</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-gray-300 hover:text-purple-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          {isAuthenticated ? (
            <Link
              to="/profile"
              className="px-5 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-colors"
            >
              My Profile
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm text-gray-300 hover:text-white transition-colors"
              >
                Log In
              </Link>
              <Link
                to="/register"
                className="px-5 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-colors"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white p-2"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="lg:hidden border-t border-white/10 py-5 space-y-5">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-gray-300 hover:text-purple-400 text-sm"
            >
              {link.name}
            </a>
          ))}

          <div className="flex gap-4 pt-3 border-t border-white/10">
            {isAuthenticated ? (
              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold"
              >
                My Profile
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="text-gray-300 hover:text-white text-sm py-2"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

        </div>
      )}

    </nav>
  );
}
