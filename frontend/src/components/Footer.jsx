
import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-7">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-cyan-400" />
          <span className="font-semibold text-white">VulnIQ</span>
        </div>

        <p className="text-sm text-slate-500">
          AI-Assisted Vulnerability Analysis Platform
        </p>

        <p className="text-xs text-slate-500">
          © 2026 VulnIQ. Academic project.
        </p>
      </div>
    </footer>
  );
}
