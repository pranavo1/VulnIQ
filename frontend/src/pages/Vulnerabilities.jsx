
import { Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Vulnerabilities() {
  return (
    <div className="min-h-screen bg-[#080d19]">
      <Navbar />
      <main className="mx-auto max-w-7xl px-5 py-12">
        <h1 className="text-3xl font-bold text-white">Vulnerability Reports</h1>
        <p className="mt-3 text-slate-400">
          Review and organise vulnerability records.
        </p>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#101827] p-8">
          <Search className="mb-4 text-cyan-400" size={28} />
          <h2 className="text-xl font-semibold text-white">CVE Report Workspace</h2>
          <p className="mt-2 text-sm text-slate-400">
            CSV upload and NVD enrichment interface will be implemented in a later phase.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
