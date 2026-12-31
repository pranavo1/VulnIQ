
import { ShieldCheck, AlertTriangle, Bug, Activity } from 'lucide-react';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Footer from '../components/Footer';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#080d19]">
      <Navbar />

      <main className="mx-auto max-w-7xl px-5 py-12">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Security Overview
          </p>
          <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">
            Vulnerability Dashboard
          </h1>
          <p className="mt-3 text-slate-400">
            Monitor your vulnerability analysis workspace.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Card icon={ShieldCheck} title="Security Status" value="Demo" description="Sample dashboard status" color="green" />
          <Card icon={Bug} title="Total CVEs" value="128" description="Illustrative sample records" color="cyan" />
          <Card icon={AlertTriangle} title="High Severity" value="24" description="Illustrative sample records" color="purple" />
          <Card icon={Activity} title="Reports" value="08" description="Illustrative sample records" color="green" />
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-[#101827] p-7">
          <h2 className="text-xl font-semibold text-white">Recent Activity</h2>
          <p className="mt-3 text-sm text-slate-400">
            Your vulnerability reports and analysis activity will appear here.
          </p>
          <div className="mt-6 rounded-xl border border-dashed border-white/15 p-8 text-center">
            <p className="text-slate-300">No reports have been uploaded yet.</p>
            <p className="mt-2 text-sm text-slate-500">
              This is a frontend demonstration. Backend integration will be added later.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
