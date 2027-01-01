
import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, FileUp, Download } from 'lucide-react';

import PageLayout from '../layouts/PageLayout';

const records = [
  { id: 'CVE-2024-3094', name: 'XZ Utils Backdoor', severity: 'Critical', score: 10.0, year: 2024 },
  { id: 'CVE-2023-44487', name: 'HTTP/2 Rapid Reset', severity: 'High', score: 7.5, year: 2023 },
  { id: 'CVE-2021-44228', name: 'Apache Log4j RCE', severity: 'Critical', score: 10.0, year: 2021 },
  { id: 'CVE-2023-34362', name: 'MOVEit Transfer SQL Injection', severity: 'Critical', score: 9.8, year: 2023 },
  { id: 'CVE-2022-22965', name: 'Spring Framework RCE', severity: 'Critical', score: 9.8, year: 2022 },
  { id: 'CVE-2023-23397', name: 'Microsoft Outlook Elevation of Privilege', severity: 'High', score: 9.8, year: 2023 },
  { id: 'CVE-2022-30190', name: 'Microsoft Support Diagnostic Tool RCE', severity: 'High', score: 7.8, year: 2022 },
  { id: 'CVE-2023-20198', name: 'Cisco IOS XE Privilege Escalation', severity: 'Critical', score: 10.0, year: 2023 },
];

const badgeStyles = {
  Critical: 'border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300',
  High: 'border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-300',
  Medium: 'border-yellow-200 bg-yellow-50 text-yellow-800 dark:border-yellow-900 dark:bg-yellow-950/40 dark:text-yellow-300',
};

export default function Vulnerabilities() {
  const [search, setSearch] = useState('');
  const [severity, setSeverity] = useState('All');

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesSearch =
        record.id.toLowerCase().includes(search.toLowerCase()) ||
        record.name.toLowerCase().includes(search.toLowerCase());

      const matchesSeverity = severity === 'All' || record.severity === severity;

      return matchesSearch && matchesSeverity;
    });
  }, [search, severity]);

  return (
    <PageLayout>
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Workspace / Security
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">Vulnerabilities</h1>
          <p className="mt-2 text-sm text-gray-500">
            Search and review vulnerability records.
          </p>
        </div>

        <button
          type="button"
          disabled
          title="CSV upload will be enabled after backend integration"
          className="inline-flex cursor-not-allowed items-center gap-2 rounded-md bg-black px-4 py-2.5 text-sm font-medium text-white opacity-60 dark:bg-white dark:text-black"
        >
          <FileUp size={16} /> Import CSV
        </button>
      </div>

      <div className="mb-5 rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
        <strong>Sample dataset:</strong> These records are for interface demonstration only. They have not been imported from a live NVD connection.
      </div>

      <section className="rounded-lg border border-gray-200 dark:border-white/10">
        <div className="flex flex-col gap-3 border-b border-gray-200 p-4 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search CVE ID or vulnerability..."
              className="w-full rounded-md border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm outline-none focus:border-black dark:border-white/20 dark:bg-[#111] dark:focus:border-white"
            />
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-gray-500" />
            <label htmlFor="severity-filter" className="text-sm text-gray-500">Severity</label>
            <select
              id="severity-filter"
              value={severity}
              onChange={(event) => setSeverity(event.target.value)}
              className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm dark:border-white/20 dark:bg-[#111]"
            >
              <option>All</option>
              <option>Critical</option>
              <option>High</option>
              <option>Medium</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs text-gray-500">
          <span>{filteredRecords.length} records shown</span>
          <span>Illustrative data · Not live</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500 dark:bg-white/5">
              <tr>
                <th className="px-5 py-4 font-medium">CVE identifier</th>
                <th className="px-5 py-4 font-medium">Description</th>
                <th className="px-5 py-4 font-medium">Severity</th>
                <th className="px-5 py-4 font-medium">CVSS score</th>
                <th className="px-5 py-4 font-medium">Year</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-white/10">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-white/5">
                  <td className="px-5 py-4 font-mono text-xs font-medium">{record.id}</td>
                  <td className="px-5 py-4">{record.name}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded border px-2 py-1 text-xs font-medium ${badgeStyles[record.severity]}`}>
                      {record.severity}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-medium">{record.score.toFixed(1)}</td>
                  <td className="px-5 py-4 text-gray-500">{record.year}</td>
                </tr>
              ))}

              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-5 py-12 text-center text-gray-500">
                    No matching vulnerability records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-5 flex items-start gap-3 text-sm text-gray-500">
        <Download size={17} className="mt-0.5 shrink-0" />
        <p>CSV import and export controls will be connected to the backend in a later development phase.</p>
      </div>
    </PageLayout>
  );
}
