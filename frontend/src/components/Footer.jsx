import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 px-5 py-7 dark:border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-gray-700 dark:text-gray-300" />
          <span className="font-semibold text-gray-950 dark:text-white">
            Vuln<span className="text-gray-400">IQ</span>
          </span>
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400">
          AI-Assisted Vulnerability Analysis Platform
        </p>

        <p className="text-xs text-gray-500 dark:text-gray-500">
          © 2027 VulnIQ. Academic project.
        </p>
      </div>
    </footer>
  );
}