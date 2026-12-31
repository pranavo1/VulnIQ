
import { Database, BrainCircuit, FileUp } from 'lucide-react';import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Card from '../components/Card';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#080d19]">
      <Navbar />

      <main>
        <Hero />

        <section className="mx-auto max-w-7xl px-5 pb-20">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Platform Capabilities
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
              Smarter Vulnerability Intelligence
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Discover, understand and manage security vulnerabilities
              with an organised analysis workflow.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card
              icon={FileUp}
              title="CSV Vulnerability Import"
              description="Prepare vulnerability reports for analysis using a predefined CSV format."
              color="cyan"
            />

            <Card
              icon={Database}
              title="CVE Intelligence"
              description="Enrich vulnerability records with information from the National Vulnerability Database."
              color="purple"
            />

            <Card
              icon={BrainCircuit}
              title="AI Security Insights"
              description="Explore AI-assisted explanations of vulnerability impact and remediation."
              color="green"
            />
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-24">
          <div className="rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-cyan-400/10 to-blue-500/5 p-8 md:p-12">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="text-2xl font-bold text-white md:text-3xl">
                  Make Vulnerability Analysis Simpler
                </h2>
                <p className="mt-3 max-w-xl text-slate-400">
                  Explore the VulnIQ dashboard and its vulnerability
                  analysis interface.
                </p>
              </div>

              <a
                href="/dashboard"
                className="rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Open Dashboard
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

