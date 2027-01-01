
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ShieldAlert,
  FileSpreadsheet,
  ArrowUpRight,
  Clock3,
} from 'lucide-react';

import PageLayout from '../layouts/PageLayout';

const stats = [
  { label: 'Total CVE records', value: '128', note: 'Sample records', icon: FileSpreadsheet },
  { label: 'Critical', value: '12', note: 'Sample records', icon: ShieldAlert },
  { label: 'High severity', value: '36', note: 'Sample records', icon: AlertTriangle },
  { label: 'Analysis status', value: 'Preview', note: 'Backend not connected', icon: Activity },
];

const recentRecords = [
  { id: 'CVE-2024-3094', name: 'XZ Utils Backdoor', severity: 'Critical', score: '10.0' },
  { id: 'CVE-2023-44487', name: 'HTTP/2 Rapid Reset', severity: 'High', score: '7.5' },
  { id: 'CVE-2021-44228', name: 'Apache Log4j RCE', severity: 'Critical', score: '10.0' },
  { id: 'CVE-2023-34362', name: 'MOVEit Transfer SQL Injection', severity: 'Critical', score: '9.8' },
];

function SeverityBadge({ severity }) {
  const styles = {
    Critical: 'border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300',
    High: 'border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-300',
    Medium: 'border-yellow-200 bg-yellow-50 text-yellow-800 dark:border-yellow-900 dark:bg-yellow-950/40 dark:text-yellow-300',
  };

  return (
    <span className={`rounded border px-2 py-1 text-xs font-medium ${styles[severity] || 'border-gray-300 text-gray-600'}`}>
      {severity}
    </span>
  );
}

export default function Dashboard() {
  return (
    <PageLayout>
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Workspace / Overview
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
          <p className="mt-2 text-sm text-gray-500">
            Review vulnerability records and analysis activity.
          </p>
        </div>

        <Link
          to="/vulnerabilities"
          className="inline-flex items-center gap-2 rounded-md bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-black"
        >
          View vulnerabilities <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="mb-6 rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
        <strong>Demo workspace:</strong> The figures and records below are illustrative sample data. Live backend integration is not connected.
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.label} className="rounded-lg border border-gray-200 p-5 dark:border-white/10">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{item.label}</p>
                <Icon size={19} className="text-gray-400" />
              </div>
              <p className="mt-5 text-3xl font-semibold tracking-tight">{item.value}</p>
              <p className="mt-2 text-xs text-gray-500">{item.note}</p>
            </div>
          );
        })}
      </section>

      <section className="mt-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Recent vulnerability records</h2>
            <p className="mt-1 text-sm text-gray-500">Example records displayed for interface preview.</p>
          </div>
          <Link to="/vulnerabilities" className="text-sm font-medium underline underline-offset-4">
            All records
          </Link>
        </div>

        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-white/10">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500 dark:bg-white/5">
              <tr>
                <th className="px-5 py-4 font-medium">CVE ID</th>
                <th className="px-5 py-4 font-medium">Vulnerability</th>
                <th className="px-5 py-4 font-medium">Severity</th>
                <th className="px-5 py-4 font-medium">CVSS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-white/10">
              {recentRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-white/5">
                  <td className="px-5 py-4 font-mono text-xs">{record.id}</td>
                  <td className="px-5 py-4">{record.name}</td>
                  <td className="px-5 py-4"><SeverityBadge severity={record.severity} /></td>
                  <td className="px-5 py-4 font-medium">{record.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-gray-200 p-5 dark:border-white/10">
          <div className="flex items-center gap-2">
            <Clock3 size={18} className="text-gray-500" />
            <h2 className="font-semibold">Analysis workflow</h2>
          </div>
          <p className="mt-3 text-sm leading-6 text-gray-500">
            The planned workflow starts with CSV import, followed by NVD enrichment and AI-assisted explanations.
          </p>
          <Link to="/vulnerabilities" className="mt-5 inline-block text-sm font-medium underline underline-offset-4">
            Open CSV workspace
          </Link>
        </div>

        <div className="rounded-lg border border-gray-200 p-5 dark:border-white/10">
          <div className="flex items-center gap-2">
            <Activity size={18} className="text-gray-500" />
            <h2 className="font-semibold">AI analysis</h2>
          </div>
          <p className="mt-3 text-sm leading-6 text-gray-500">
            Review the planned AI-assisted explanation interface. Gemini integration will be added during backend development.
          </p>
          <Link to="/ai-analysis" className="mt-5 inline-block text-sm font-medium underline underline-offset-4">
            Open AI workspace
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
