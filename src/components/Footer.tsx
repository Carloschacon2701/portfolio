import { FiTerminal } from "react-icons/fi";
import {
  FaTwitter,
  FaGithub,
  FaLinkedin,
  FaDribbble,
} from "react-icons/fa";

const links = [
  { label: "Twitter", icon: FaTwitter, href: "#" },
  { label: "GitHub", icon: FaGithub, href: "#" },
  { label: "LinkedIn", icon: FaLinkedin, href: "#" },
  { label: "Dribbble", icon: FaDribbble, href: "#" },
];

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-primary/10 glass">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-primary/20 p-1.5 rounded-lg">
            <FiTerminal className="text-primary text-xl" />
          </div>
          <span className="text-lg font-bold">Dev.Alex</span>
        </div>

        {/* Social links */}
        <div className="flex gap-8 text-sm font-medium text-slate-400">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-primary transition-colors flex items-center gap-2"
            >
              <link.icon />
              {link.label}
            </a>
          ))}
        </div>

        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Alex. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
