import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Eye, EyeOff, ArrowRight } from 'lucide-react';

import PageLayout from '../layouts/PageLayout';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setMessage('Please enter your email and password.');
      return;
    }

    setMessage(
      'Your details have been entered. Authentication will be available after backend integration.'
    );
  };

  return (
    <PageLayout>
      <section className="mx-auto max-w-md py-8 md:py-12">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-black dark:bg-white">
            <ShieldCheck className="text-white dark:text-black" size={25} />
          </div>

          <h1 className="text-3xl font-semibold tracking-tight">
            Welcome to VulnIQ
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Sign in to access your vulnerability intelligence workspace.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-gray-200 p-6 dark:border-white/10"
        >
          <div className="mb-5">
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium"
            >
              Email address
            </label>

            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setMessage('');
              }}
              placeholder="you@example.com"
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-600 dark:border-white/20 dark:bg-white/5 dark:focus:border-white/60"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setMessage('');
                }}
                placeholder="Enter your password"
                className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 pr-12 text-sm outline-none transition focus:border-gray-600 dark:border-white/20 dark:bg-white/5 dark:focus:border-white/60"
              />

              <button
                type="button"
                onClick={() => setShowPassword((previous) => !previous)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-900 dark:hover:text-white"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-md bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
          >
            Sign in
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

          <p className="mt-5 text-center text-xs text-gray-500">
            Authentication is a planned backend integration.
          </p>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Return to{' '}
          <Link
            to="/"
            className="font-medium text-gray-950 underline underline-offset-4 dark:text-white"
          >
            Home page
          </Link>
        </p>
      </section>
    </PageLayout>
  );
}