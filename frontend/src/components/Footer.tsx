
import {
  CodeXml,
  Mail,
  Globe,
  Network,
  Users,
  ArrowUpRight,
} from "lucide-react";

const footerLinks = {
  Platform: [
    { name: "Discover Students", href: "#categories" },
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
  ],

  Community: [
    { name: "Tech & Innovation", href: "#categories" },
    { name: "Creators & Designers", href: "#categories" },
    { name: "Gaming & Esports", href: "#categories" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060814] px-6 md:px-12 pt-16 pb-8">

      <div className="max-w-7xl mx-auto">

        {/* Main Footer Content */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">

          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-3">

              <div className="p-2.5 rounded-xl bg-purple-500/15 text-purple-400">
                <Globe size={25} />
              </div>

              <h2 className="text-2xl font-bold text-white">
                Collab<span className="text-purple-400">Sphere</span>
              </h2>

            </div>

            <p className="text-gray-400 text-sm leading-7 mt-5 max-w-sm">
              Connect beyond classrooms, collaborate beyond campuses
              and create something meaningful together.
              Discover talented students and turn your ideas into reality.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-7">

              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-lg border border-white/10 text-gray-400 hover:text-purple-400 hover:border-purple-500/40 hover:bg-purple-500/10 transition-all"
              >
                <CodeXml size={19} />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-lg border border-white/10 text-gray-400 hover:text-purple-400 hover:border-purple-500/40 hover:bg-purple-500/10 transition-all"
              >
                <Network size={19} />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-lg border border-white/10 text-gray-400 hover:text-purple-400 hover:border-purple-500/40 hover:bg-purple-500/10 transition-all"
              >
                <Users size={19} />
              </a>

              <a
                href="mailto:hello@collabsphere.example"
                aria-label="Email"
                className="p-2.5 rounded-lg border border-white/10 text-gray-400 hover:text-purple-400 hover:border-purple-500/40 hover:bg-purple-500/10 transition-all"
              >
                <Mail size={19} />
              </a>

            </div>
          </div>

          {/* Dynamic Footer Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (

            <div key={heading}>

              <h3 className="text-white font-semibold text-lg mb-6">
                {heading}
              </h3>

              <ul className="space-y-4">

                {links.map((link) => (

                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="group flex items-center gap-2 text-gray-400 text-sm hover:text-purple-400 transition-colors"
                    >
                      {link.name}

                      <ArrowUpRight
                        size={14}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </a>
                  </li>

                ))}

              </ul>
            </div>

          ))}

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 mt-16 pt-7 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-gray-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} CollabSphere. All rights reserved.
          </p>

          <p className="text-gray-500 text-sm text-center">
            Built to connect talent and turn ideas into reality.
          </p>

        </div>

      </div>

    </footer>
  );
}
