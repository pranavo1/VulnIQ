
import { useState } from 'react';
import { BrainCircuit, ArrowRight, Info, ShieldCheck } from 'lucide-react';

import PageLayout from '../layouts/PageLayout';

export default function AIAnalysis() {
  const [cveId, setCveId] = useState('CVE-2021-44228');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <PageLayout>
      <div className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
          Workspace / Intelligence
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">AI Analysis</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
          Prepare vulnerability records for AI-assisted explanations and remediation guidance.
        </p>
      </div>

      <div className="mb-6 flex gap-3 rounded-md border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
        <Info size={19} className="mt-0.5 shrink-0" />
        <p>
          <strong>Integration preview:</strong> Gemini API is not connected yet. Submitting this form only validates the CVE identifier; it does not generate an AI response.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)]">
        <section className="rounded-lg border border-gray-200 p-5 dark:border-white/10 md:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-md border border-gray-200 p-2 dark:border-white/10">
              <BrainCircuit size={21} />
            </div>
            <div>
              <h2 className="font-semibold">Analysis request</h2>
              <p className="mt-1 text-xs text-gray-500">Enter a CVE identifier to prepare a request.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <label htmlFor="cve-id" className="mb-2 block text-sm font-medium">
              CVE identifier
            </label>
            <input
              id="cve-id"
              value={cveId}
              onChange={(event) => {
                setCveId(event.target.value);
                setSubmitted(false);
              }}
              placeholder="Example: CVE-2021-44228"
              className="w-full rounded-md border border-gray-300 bg-white px-3 py-3 font-mono text-sm outline-none focus:border-black dark:border-white/20 dark:bg-[#111] dark:focus:border-white"
              required
              pattern="CVE-[0-9]{4}-[0-9]{4,}"
              title="Enter a CVE identifier such as CVE-2021-44228"
            />

            <button
              type="submit"
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-black px-5 py-3 text-sm font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
            >
              Prepare analysis <ArrowRight size={16} />
            </button>
          </form>

          {submitted && (
            <p className="mt-4 rounded-md border border-gray-200 bg-gray-50 p-3 text-sm text-gray-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-300">
              CVE identifier format is valid. Connect the backend and Gemini API to process this request.
            </p>
          )}
        </section>

        <section className="rounded-lg border border-gray-200 p-5 dark:border-white/10 md:p-6">
          <h2 className="font-semibold">Planned analysis output</h2>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            The completed integration is expected to provide these analysis sections.
          </p>

          <div className="mt-6 space-y-5">
            <div className="flex gap-3">
              <ShieldCheck size={19} className="mt-0.5 shrink-0 text-gray-500" />
              <div>
                <h3 className="text-sm font-medium">Vulnerability explanation</h3>
                <p className="mt-1 text-sm text-gray-500">A plain-language explanation of the security issue.</p>
              </div>
            </div>

            <div className="flex gap-3">
              <ShieldCheck size={19} className="mt-0.5 shrink-0 text-gray-500" />
              <div>
                <h3 className="text-sm font-medium">Potential impact</h3>
                <p className="mt-1 text-sm text-gray-500">An explanation of possible effects on affected systems.</p>
              </div>
            </div>

            <div className="flex gap-3">
              <ShieldCheck size={19} className="mt-0.5 shrink-0 text-gray-500" />
              <div>
                <h3 className="text-sm font-medium">Remediation guidance</h3>
                <p className="mt-1 text-sm text-gray-500">Suggested steps to reduce vulnerability risk.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
