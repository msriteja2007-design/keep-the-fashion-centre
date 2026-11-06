'use client';

import { useState } from 'react';
import Link from 'next/link';
import { signInAction } from '@/app/actions/auth';
import { Sparkles, ArrowRight, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    try {
      const res = await signInAction(formData);
      if (res?.error) {
        setError(res.error);
        setIsSubmitting(false);
      }
    } catch {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-kfc-ivory text-kfc-plum">
      <div className="w-full max-w-md space-y-8 bg-kfc-card/90 border border-kfc-line p-8 rounded-2xl shadow-2xl backdrop-blur-sm">
        
        {/* Brand header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-tr from-kfc-cherry to-kfc-rose mb-2">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-kfc-plum">
            Welcome Back
          </h1>
          <p className="text-sm text-kfc-plumsoft">
            Keep the Fashion Centre <span className="text-kfc-berry font-semibold">by YAS</span>
          </p>
        </div>

        {error && (
          <div className="p-3.5 bg-kfc-cherry/10 border border-kfc-cherry/40 rounded-xl text-kfc-berry text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-medium text-kfc-plumsoft mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="you@domain.com"
              className="w-full px-3.5 py-2.5 bg-kfc-ivory border border-kfc-line rounded-xl text-kfc-plum text-sm focus:outline-none focus:border-kfc-cherry focus:ring-1 focus:ring-kfc-cherry placeholder-kfc-plumfaint"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-medium text-kfc-plumsoft">
                Password
              </label>
            </div>
            <input
              type="password"
              name="password"
              required
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 bg-kfc-ivory border border-kfc-line rounded-xl text-kfc-plum text-sm focus:outline-none focus:border-kfc-cherry focus:ring-1 focus:ring-kfc-cherry placeholder-kfc-plumfaint"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 px-4 bg-gradient-to-r from-kfc-cherry to-kfc-rose hover:from-kfc-cherry hover:to-kfc-rose text-white font-semibold text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <p className="text-center text-xs text-kfc-plumsoft">
          New to the ecosystem?{' '}
          <Link href="/register" className="text-kfc-berry hover:underline font-semibold">
            Create an account
          </Link>
        </p>

      </div>
    </div>
  );
}
