
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  FileSpreadsheet,
  Database,
  BrainCircuit,
  Activity,
  ChevronRight,
} from 'lucide-react';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const sampleVulnerabilities = [
  {
    id: 'CVE-2024-3094',
    name: 'XZ Utils Backdoor',
    severity: 'Critical',
    score: '10.0',
    source: 'NVD',
  },
  {
    id: 'CVE-2023-44487',
    name: 'HTTP/2 Rapid Reset',
    severity: 'High',
    score: '7.5',
    source: 'NVD',
  },
  {
    id: 'CVE-2021-44228',
    name: 'Apache Log4j RCE',
    severity: 'Critical',
    score: '10.0',
    source: 'NVD',
  },
];

const severityStyles = {
  Critical: 'bg-red-50 text-red-700 border-red-200',
  High: 'bg-orange-50 text-orange-700 border-orange-200',
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-950 dark:bg-[#090909] dark:text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-5">

        {/* Introduction */}
        <section className="border-b border-gray-200 py-16 dark:border-white/10 md:py-24">
          <div className="max-w-3xl">
            <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gray-500">
              <span className="h-2 w-2 rounded-full bg-green-600" />
              Vulnerability Intelligence Platform
            </p>

            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Understand your vulnerabilities.
              <span className="block text-gray-400 dark:text-gray-500">
                Make better security decisions.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-gray-600 dark:text-gray-400">
              VulnIQ helps security teams organise CVE records, review
              vulnerability severity and understand remediation priorities
              through an AI-assisted analysis workflow.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-md bg-black px-5 py-3 text-sm font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
              >
                Open dashboard
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/vulnerabilities"
                className="inline-flex items-center gap-2 rounded-md border border-gray-300 px-5 py-3 text-sm font-medium hover:bg-gray-50 dark:border-white/20 dark:hover:bg-white/5"
              >
                View vulnerabilities
              </Link>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="py-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold">
                Platform overview
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                A quick look at the VulnIQ analysis workflow.
              </p>
            </div>

            <span className="rounded border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800">
              Preview · Sample data
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-gray-200 p-5 dark:border-white/10">
              <FileSpreadsheet className="mb-5 text-gray-500" size={22} />
              <h3 className="font-semibold">Import CVE records</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Start with a structured CSV containing vulnerability
                identifiers.
              </p>
              <Link
                to="/vulnerabilities"
                className="mt-5 inline-flex items-center gap-1 text-sm font-medium hover:underline"
              >
                Explore workspace <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="rounded-lg border border-gray-200 p-5 dark:border-white/10">
              <Database className="mb-5 text-gray-500" size={22} />
              <h3 className="font-semibold">Enrich with NVD</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Retrieve CVE descriptions, CVSS scores and severity
                information from the NVD.
              </p>
              <Link
                to="/dashboard"
                className="mt-5 inline-flex items-center gap-1 text-sm font-medium hover:underline"
              >
                View dashboard <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="rounded-lg border border-gray-200 p-5 dark:border-white/10">
              <BrainCircuit className="mb-5 text-gray-500" size={22} />
              <h3 className="font-semibold">AI-assisted analysis</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Explain potential impact and explore remediation
                recommendations.
              </p>
              <Link
                to="/ai-analysis"
                className="mt-5 inline-flex items-center gap-1 text-sm font-medium hover:underline"
              >
                Explore AI analysis <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        {/* Vulnerability preview */}
        <section className="border-t border-gray-200 py-12 dark:border-white/10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold">
                Vulnerability examples
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Example CVE records to illustrate the interface.
              </p>
            </div>

            <Link
              to="/vulnerabilities"
              className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
            >
              View all <ChevronRight size={16} />
            </Link>
          </div>

          <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-white/10">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500 dark:bg-white/5">
                <tr>
                  <th className="px-5 py-4 font-medium">CVE identifier</th>
                  <th className="px-5 py-4 font-medium">Vulnerability</th>
                  <th className="px-5 py-4 font-medium">Severity</th>
                  <th className="px-5 py-4 font-medium">CVSS</th>
                  <th className="px-5 py-4 font-medium">Source</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200 dark:divide-white/10">
                {sampleVulnerabilities.map((item) => (
                  <tr
                    key={item.id}
                    className="transition hover:bg-gray-50 dark:hover:bg-white/5"
                  >
                    <td className="px-5 py-4 font-mono text-xs font-medium">
                      {item.id}
                    </td>
                    <td className="px-5 py-4">{item.name}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded border px-2 py-1 text-xs font-medium ${
                          severityStyles[item.severity]
                        }`}
                      >
                        {item.severity}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-medium">{item.score}</td>
                    <td className="px-5 py-4 text-gray-500">{item.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Project status */}
        <section className="mb-16 border-y border-gray-200 py-8 dark:border-white/10">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="flex items-start gap-3">
              <Activity className="mt-1 text-gray-500" size={21} />
              <div>
                <h2 className="font-semibold">Project development</h2>
                <p className="mt-1 text-sm text-gray-500">
                  CSV import, NVD integration and AI analysis are part
                  of the planned implementation.
                </p>
              </div>
            </div>

            <Link
              to="/dashboard"
              className="text-sm font-medium underline underline-offset-4"
            >
              Explore the interface
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
