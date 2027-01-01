import { useState } from 'react';
import {
  BrainCircuit,
  Info,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';

import PageLayout from '../layouts/PageLayout';

export default function AIAnalysis() {
  const [cveId, setCveId] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const validCVE = /^CVE-\d{4}-\d{4,}$/i.test(cveId.trim());

    if (!validCVE) {
      setMessage('Enter a valid CVE identifier, such as CVE-2021-44228.');
      return;
    }

    setMessage(
      'CVE format is valid. Gemini-powered analysis will be available after backend integration.'
    );
  };

  return (
    <PageLayout>
      <section className="border-b border-gray-200 pb-8 dark:border-white/10">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
          Intelligence workspace
        </p>

        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          AI Vulnerability Analysis
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 dark:text-gray-400">
          Understand vulnerability descriptions, potential security
          impact and possible remediation through an AI-assisted workflow.
        </p>
      </section>

      <section className="grid gap-8 py-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="mb-5">
            <h2 className="text-xl font-semibold">Start an analysis</h2>
            <p className="mt-1 text-sm text-gray-500">
              Enter a CVE identifier to prepare an analysis request.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-gray-200 p-6 dark:border-white/10"
          >
            <label
              htmlFor="cveId"
              className="mb-2 block text-sm font-medium"
            >
              CVE identifier
            </label>

            <input
              id="cveId"
              type="text"
              value={cveId}
              onChange={(event) => {
                setCveId(event.target.value);
                setMessage('');
              }}
              placeholder="Example: CVE-2021-44228"
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 font-mono text-sm outline-none transition focus:border-gray-600 dark:border-white/20 dark:bg-white/5 dark:focus:border-white/60"
            />

            <p className="mt-2 text-xs text-gray-500">
              Expected format: CVE-YYYY-NNNN
            </p>

            <button
              type="submit"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
            >
              Validate CVE
              <ArrowRight size={16} />
            </button>

            {message && (
              <p
                role="status"
                className="mt-4 rounded-md border border-gray-200 bg-gray-50 p-3 text-sm text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
              >
                {message}
              </p>
            )}
          </form>
        </div>

        <div>
          <h2 className="mb-5 text-xl font-semibold">
            Analysis information
          </h2>

          <div className="rounded-lg border border-gray-200 p-6 dark:border-white/10">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-md bg-gray-100 p-3 dark:bg-white/10">
                <BrainCircuit size={22} />
              </div>

              <div>
                <h3 className="font-semibold">AI-assisted intelligence</h3>
                <p className="mt-1 text-xs text-gray-500">
                  Planned Gemini integration
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div className="border-t border-gray-200 pt-4 dark:border-white/10">
                <h3 className="text-sm font-semibold">
                  Vulnerability explanation
                </h3>
                <p className="mt-1 text-sm leading-6 text-gray-500">
                  Understand the technical details of a CVE in simpler
                  language.
                </p>
              </div>

              <div className="border-t border-gray-200 pt-4 dark:border-white/10">
                <h3 className="text-sm font-semibold">Potential impact</h3>
                <p className="mt-1 text-sm leading-6 text-gray-500">
                  Review possible effects on affected systems and
                  applications.
                </p>
              </div>

              <div className="border-t border-gray-200 pt-4 dark:border-white/10">
                <h3 className="text-sm font-semibold">
                  Remediation guidance
                </h3>
                <p className="mt-1 text-sm leading-6 text-gray-500">
                  Explore suggested steps to reduce vulnerability risk.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-200 py-8 dark:border-white/10">
        <div className="flex items-start gap-3">
          <Info size={19} className="mt-0.5 shrink-0 text-gray-500" />

          <div>
            <h3 className="text-sm font-semibold">Development status</h3>
            <p className="mt-1 text-sm leading-6 text-gray-500">
              This page currently validates the CVE identifier format.
              Actual vulnerability enrichment and AI-generated explanations
              require the backend and Gemini API integration.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}