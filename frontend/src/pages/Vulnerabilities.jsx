import { useMemo, useState } from 'react';
import {
  Search,
  SlidersHorizontal,
  FileUp,
  Download,
} from 'lucide-react';

import PageLayout from '../layouts/PageLayout';

const records = [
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
    name: 'Apache Log4j Remote Code Execution',
    severity: 'Critical',
    score: '10.0',
  },
  {
    id: 'CVE-2023-34362',
    name: 'MOVEit Transfer SQL Injection',
    severity: 'Critical',
    score: '9.8',
  },
  {
    id: 'CVE-2022-22965',
    name: 'Spring Framework RCE',
    severity: 'Critical',
    score: '9.8',
  },
  {
    id: 'CVE-2023-23397',
    name: 'Microsoft Outlook Elevation of Privilege',
    severity: 'High',
    score: '9.8',
  },
  {
    id: 'CVE-2022-30190',
    name: 'Microsoft Support Diagnostic Tool RCE',
    severity: 'High',
    score: '7.8',
  },
  {
    id: 'CVE-2023-20198',
    name: 'Cisco IOS XE Privilege Escalation',
    severity: 'Critical',
    score: '10.0',
  },
];

const severityStyles = {
  Critical:
    'border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300',
  High:
    'border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-900/60 dark:bg-orange-950/40 dark:text-orange-300',
};

export default function Vulnerabilities() {
  const [search, setSearch] = useState('');
  const [severity, setSeverity] = useState('All');

  const filteredRecords = useMemo(() => {
    return records.filter((item) => {
      const matchesSearch =
        item.id.toLowerCase().includes(search.toLowerCase()) ||
        item.name.toLowerCase().includes(search.toLowerCase());

      const matchesSeverity =
        severity === 'All' || item.severity === severity;

      return matchesSearch && matchesSeverity;
    });
  }, [search, severity]);

  return (
    <PageLayout>
      <section className="border-b border-gray-200 pb-8 dark:border-white/10">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
          Security workspace
        </p>

        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Vulnerabilities
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 dark:text-gray-400">
          Search and review vulnerability identifiers, descriptions and
          severity information in one place.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            disabled
            title="CSV import will be connected in a future development phase"
            className="inline-flex cursor-not-allowed items-center gap-2 rounded-md bg-black px-5 py-3 text-sm font-medium text-white opacity-70 dark:bg-white dark:text-black"
          >
            <FileUp size={16} />
            Import CSV · Coming soon
          </button>

          <button
            type="button"
            disabled
            title="Export will be implemented in a future development phase"
            className="inline-flex cursor-not-allowed items-center gap-2 rounded-md border border-gray-300 px-5 py-3 text-sm font-medium opacity-60 dark:border-white/20"
          >
            <Download size={16} />
            Export · Coming soon
          </button>
        </div>
      </section>

      <section className="py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">CVE records</h2>
            <p className="mt-1 text-sm text-gray-500">
              Search the available example records.
            </p>
          </div>

          <span className="rounded border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800">
            Preview · Sample data
          </span>
        </div>

        <div className="mb-5 grid gap-3 md:grid-cols-[1fr_220px]">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search CVE ID or vulnerability name"
              className="w-full rounded-md border border-gray-300 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-gray-600 dark:border-white/20 dark:bg-white/5 dark:focus:border-white/60"
            />
          </div>

          <div className="relative">
            <SlidersHorizontal
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              value={severity}
              onChange={(event) => setSeverity(event.target.value)}
              className="w-full appearance-none rounded-md border border-gray-300 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-gray-600 dark:border-white/20 dark:bg-[#111] dark:focus:border-white/60"
            >
              <option value="All">All severities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>

        <div className="mb-3 text-sm text-gray-500">
          Showing {filteredRecords.length} of {records.length} records
        </div>

        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-white/10">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500 dark:bg-white/5">
              <tr>
                <th className="px-5 py-4 font-medium">CVE identifier</th>
                <th className="px-5 py-4 font-medium">Vulnerability</th>
                <th className="px-5 py-4 font-medium">Severity</th>
                <th className="px-5 py-4 font-medium">CVSS score</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-white/10">
              {filteredRecords.map((item) => (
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

              {filteredRecords.length === 0 && (
                <tr>
                  <td
                    colSpan="4"
                    className="px-5 py-12 text-center text-sm text-gray-500"
                  >
                    No vulnerabilities match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-gray-500">
          The records shown are sample data. Live NVD enrichment and CSV
          import are planned integrations.
        </p>
      </section>
    </PageLayout>
  );
}