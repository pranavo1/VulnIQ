
import { BrainCircuit, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function AIAnalysis() {
  return (
    <div className="min-h-screen bg-[#080d19]">
      <Navbar />
      <main className="mx-auto max-w-7xl px-5 py-12">
        <div className="flex items-center gap-3">
          <BrainCircuit className="text-cyan-400" size={34} />
          <h1 className="text-3xl font-bold text-white">AI Security Analysis</h1>
        </div>

        <div className="mt-8 rounded-2xl border border-cyan-400/20 bg-[#101827] p-8">
          <Sparkles className="mb-4 text-cyan-400" size={28} />
          <h2 className="text-xl font-semibold text-white">
            AI-Assisted Vulnerability Explanation
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-400">
            This workspace will provide understandable vulnerability explanations,
            potential security impact and remediation guidance using Google Gemini.
          </p>
          <p className="mt-5 text-sm text-slate-500">
            AI integration is planned for a later development phase.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
