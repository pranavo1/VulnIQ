
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-5 py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl text-center">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-cyan-300">
          <Sparkles size={16} />
          Intelligent Vulnerability Management
        </div>

        <div className="mb-6 flex justify-center">
          <ShieldCheck className="h-16 w-16 text-cyan-400" />
        </div>

        <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
          Understand Threats.
          <span className="block text-cyan-400">Strengthen Security.</span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
          VulnIQ helps security teams analyse vulnerability reports,
          understand CVE risks and explore AI-assisted remediation insights
          through one intelligent platform.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Explore Dashboard <ArrowRight size={18} />
          </Link>

          <Link
            to="/ai-analysis"
            className="rounded-xl border border-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/5"
          >
            Explore AI Analysis
          </Link>
        </div>
      </div>
    </section>
  );
}
