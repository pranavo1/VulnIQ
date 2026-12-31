
import { ShieldCheck } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Login() {
  return (
    <div className="min-h-screen bg-[#080d19]">
      <Navbar />
      <main className="flex min-h-[65vh] items-center justify-center px-5 py-12">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#101827] p-8">
          <div className="mb-5 flex justify-center">
            <ShieldCheck size={42} className="text-cyan-400" />
          </div>
          <h1 className="text-center text-2xl font-bold text-white">
            Welcome to VulnIQ
          </h1>
          <p className="mt-2 text-center text-sm text-slate-400">
            Sign in to your security workspace.
          </p>

          <form className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm text-slate-300">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-lg border border-white/10 bg-[#080d19] px-4 py-3 text-white outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full rounded-lg border border-white/10 bg-[#080d19] px-4 py-3 text-white outline-none focus:border-cyan-400"
              />
            </div>

            <button
              type="button"
              className="w-full rounded-lg bg-cyan-400 py-3 font-semibold text-slate-950"
            >
              Login UI Preview
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-500">
            Authentication is not connected yet.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
