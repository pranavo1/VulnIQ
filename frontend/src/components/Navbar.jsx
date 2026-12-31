
import { Link, NavLink } from 'react-router-dom';
import { ShieldCheck, LogIn } from 'lucide-react';
const links = [
  { name: 'Home', path: '/' },
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'Vulnerabilities', path: '/vulnerabilities' },
  { name: 'AI Analysis', path: '/ai-analysis' },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#080d19]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="rounded-xl bg-cyan-400/10 p-2">
            <ShieldCheck className="h-6 w-6 text-cyan-400" />
          </div>
          <span className="text-xl font-bold tracking-wide text-white">
            Vuln<span className="text-cyan-400">IQ</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm transition ${
                  isActive
                    ? 'font-semibold text-cyan-400'
                    : 'text-slate-400 hover:text-white'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <Link
          to="/login"
          className="flex items-center gap-2 rounded-lg border border-cyan-400/30 px-4 py-2 text-sm text-cyan-300 transition hover:bg-cyan-400/10"
        >
          <LogIn size={16} />
          Login
        </Link>
      </div>
    </nav>
  );
}

