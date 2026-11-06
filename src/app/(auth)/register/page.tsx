'use client';

import { useState } from 'react';
import Link from 'next/link';
import { signUpAction } from '@/app/actions/auth';
import { Sparkles, Scissors, ShoppingBag, ArrowRight, AlertCircle } from 'lucide-react';

export default function RegisterPage() {
  const [initialRole, setInitialRole] = useState<'BUYER' | 'DESIGNER'>('BUYER');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    formData.set('initialRole', initialRole);

    try {
      const res = await signUpAction(formData);
      if (res?.error) {
        setError(res.error);
        setIsSubmitting(false);
      }
    } catch {
      // In Next.js redirect throws, so we catch errors gracefully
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
            Join the Ecosystem
          </h1>
          <p className="text-sm text-kfc-plumsoft">
            Keep the Fashion Centre <span className="text-kfc-berry font-semibold">by YAS</span>
          </p>
        </div>

        {/* Dual Role Education Notice */}
        <div className="p-3.5 bg-kfc-ivory/80 rounded-xl border border-kfc-line/80 text-xs text-kfc-plumsoft flex items-start gap-3">
          <div className="p-1 rounded bg-kfc-cherry/10 text-kfc-berry mt-0.5">
            <Sparkles className="w-4 h-4" />
          </div>
          <p>
            <strong className="text-kfc-berry">One Account, Dual Powers:</strong> You will be able to switch between <strong className="text-kfc-plum">Buyer</strong> and <strong className="text-kfc-plum">Designer</strong> mode anytime with one click.
          </p>
        </div>

        {error && (
          <div className="p-3.5 bg-kfc-cherry/10 border border-kfc-cherry/40 rounded-xl text-kfc-berry text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Initial Role Selector */}
          <div>
            <label className="block text-xs font-semibold text-kfc-plumsoft uppercase tracking-wider mb-2">
              Primary Starting Mode
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setInitialRole('BUYER')}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
                  initialRole === 'BUYER'
                    ? 'border-kfc-rose bg-kfc-cherry/40 text-kfc-plum shadow-sm ring-1 ring-kfc-rose'
                    : 'border-kfc-line bg-kfc-ivory text-kfc-plumsoft hover:border-kfc-line'
                }`}
              >
                <ShoppingBag className={`w-5 h-5 mb-1 ${initialRole === 'BUYER' ? 'text-kfc-berry' : 'text-kfc-plumfaint'}`} />
                <span className="text-xs font-semibold">Buyer Mode</span>
                <span className="text-[10px] text-kfc-plumsoft">Shop & commission</span>
              </button>

              <button
                type="button"
                onClick={() => setInitialRole('DESIGNER')}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
                  initialRole === 'DESIGNER'
                    ? 'border-kfc-cherry bg-kfc-cherry/40 text-kfc-plum shadow-sm ring-1 ring-kfc-cherry'
                    : 'border-kfc-line bg-kfc-ivory text-kfc-plumsoft hover:border-kfc-line'
                }`}
              >
                <Scissors className={`w-5 h-5 mb-1 ${initialRole === 'DESIGNER' ? 'text-kfc-berry' : 'text-kfc-plumfaint'}`} />
                <span className="text-xs font-semibold">Designer Studio</span>
                <span className="text-[10px] text-kfc-plumsoft">Design & earn</span>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-kfc-plumsoft mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              required
              placeholder="e.g. Priya Sharma"
              className="w-full px-3.5 py-2.5 bg-kfc-ivory border border-kfc-line rounded-xl text-kfc-plum text-sm focus:outline-none focus:border-kfc-cherry focus:ring-1 focus:ring-kfc-cherry placeholder-kfc-plumfaint"
            />
          </div>

          {initialRole === 'DESIGNER' && (
            <div>
              <label className="block text-xs font-medium text-kfc-plumsoft mb-1">
                Brand / Studio Name
              </label>
              <input
                type="text"
                name="brandName"
                placeholder="e.g. Atelier Vastra"
                className="w-full px-3.5 py-2.5 bg-kfc-ivory border border-kfc-line rounded-xl text-kfc-plum text-sm focus:outline-none focus:border-kfc-cherry focus:ring-1 focus:ring-kfc-cherry placeholder-kfc-plumfaint"
              />
            </div>
          )}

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
            <label className="block text-xs font-medium text-kfc-plumsoft mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              minLength={6}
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
              <span>Creating your account...</span>
            ) : (
              <>
                <span>Complete Registration</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <p className="text-center text-xs text-kfc-plumsoft">
          Already have an account?{' '}
          <Link href="/login" className="text-kfc-berry hover:underline font-semibold">
            Sign In here
          </Link>
        </p>

      </div>
    </div>
  );
}
