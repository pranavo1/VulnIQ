import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ShieldAlert,
  Database,
  ArrowRight,
} from 'lucide-react';

import PageLayout from '../layouts/PageLayout';

const stats = [
  {
    label: 'Total vulnerabilities',
    value: '128',
    description: 'Sample CVE records',
    icon: Database,
  },
  {
    label: 'Critical severity',
    value: '12',
    description: 'Require priority review',
    icon: ShieldAlert,
  },
  {
    label: 'High severity',
    value: '36',
    description: 'Require attention',
    icon: AlertTriangle,
  },
  {
    label: 'Analysis status',
    value: 'Preview',
    description: 'AI integration planned',
    icon: Activity,
  },
];

const vulnerabilities = [
  {
    id: 'CVE-2024-3094',
    name: 'XZ Utils Backdoor',
    severity: 'Critical',
    score: '10.0',
  },
  {
    id: 'CVE-2023-44487',
    name: 'HTTP/2 Rapid Reset',
    severity: 'High',
    score: '7.5',
  },
  {
    id: 'CVE-2021-44228',
    name: 'Apache Log4j RCE',
    severity: 'Critical',
    score: '10.0',
  },
  {
    id: 'CVE-2023-34362',
    name: 'MOVEit Transfer SQL Injection',
    severity: 'Critical',
    score: '9.8',
  },
];

const severityStyles = {
  Critical:
    'border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300',
  High:
    'border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-900/60 dark:bg-orange-950/40 dark:text-orange-300',
};

export default function Dashboard() {
  return (
    <PageLayout>
      <section className="border-b border-gray-200 pb-8 dark:border-white/10">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
          Security workspace
        </p>

        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Dashboard
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 dark:text-gray-400">
          Review vulnerability records, understand severity levels and
          monitor your analysis workspace.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/vulnerabilities"
            className="inline-flex items-center gap-2 rounded-md bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
          >
            View vulnerabilities
            <ArrowRight size={16} />
          </Link>

          <Link
            to="/ai-analysis"
            className="rounded-md border border-gray-300 px-5 py-3 text-sm font-medium transition hover:bg-gray-50 dark:border-white/20 dark:hover:bg-white/5"
          >
            Open AI analysis
          </Link>
        </div>
      </section>

      <section className="py-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">Security overview</h2>
            <p className="mt-1 text-sm text-gray-500">
              Summary of the example vulnerability dataset.
            </p>
          </div>

          <span className="rounded border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800">
            Preview · Sample data
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-lg border border-gray-200 p-5 dark:border-white/10"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">{item.label}</p>
                  <Icon size={19} className="text-gray-500" />
                </div>

                <p className="mt-5 text-3xl font-semibold tracking-tight">
                  {item.value}
                </p>

                <p className="mt-2 text-xs text-gray-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-gray-200 py-10 dark:border-white/10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">
              Recent vulnerabilities
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Example records displayed in the workspace.
            </p>
          </div>

          <Link
            to="/vulnerabilities"
            className="text-sm font-medium underline underline-offset-4"
          >
            View all records
          </Link>
        </div>

        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-white/10">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500 dark:bg-white/5">
              <tr>
                <th className="px-5 py-4 font-medium">CVE identifier</th>
                <th className="px-5 py-4 font-medium">Vulnerability</th>
                <th className="px-5 py-4 font-medium">Severity</th>
                <th className="px-5 py-4 font-medium">CVSS score</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-white/10">
              {vulnerabilities.map((item) => (
                <tr
                  key={item.id}
                  className="transition hover:bg-gray-50 dark:hover:bg-white/5"
                >
                  <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-medium">
                    {item.id}
                  </td>

                  <td className="px-5 py-4">{item.name}</td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded border px-2 py-1 text-xs font-medium ${severityStyles[item.severity]}`}
                    >
                      {item.severity}
                    </span>
                  </td>

                  <td className="px-5 py-4 font-medium">{item.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-gray-500">
          These figures are demonstration data, not live vulnerability
          statistics.
        </p>
      </section>
    </PageLayout>
  );
}