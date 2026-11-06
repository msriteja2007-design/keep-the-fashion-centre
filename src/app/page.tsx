import Link from 'next/link';
import { 
  ShoppingBag, 
  Scissors, 
  ArrowRight, 
  CheckCircle2,
  RefreshCw
} from 'lucide-react';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { getUserSessionData } from '@/app/actions/auth';

export default async function HomePage() {
  const configured = isSupabaseConfigured();
  let userLoggedIn = false;

  if (configured) {
    try {
      const { profile } = await getUserSessionData();
      userLoggedIn = Boolean(profile);
    } catch {
      userLoggedIn = false;
    }
  }

  return (
    <div className="flex flex-col items-center justify-center">
      
      {/* Hero Section */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28 text-center">
        
        {/* Glow backdrop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-gradient-to-tr from-kfc-cherry/10 via-kfc-rose/10 to-transparent blur-3xl pointer-events-none" />

        {/* Company & Product Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-kfc-card border border-kfc-line text-xs font-medium text-kfc-plumsoft mb-8 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-kfc-cherry animate-pulse" />
          <span>A YAS Initiative</span>
          <span className="text-kfc-plumfaint">•</span>
          <span className="text-kfc-berry font-semibold">Dual-Role Fashion Platform</span>
        </div>

        {/* Hero Title */}
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-kfc-plum max-w-4xl mx-auto leading-[1.1] mb-6">
          Keep the <span className="bg-gradient-to-r from-kfc-cherry via-kfc-rose to-kfc-cherry bg-clip-text text-transparent">Fashion Centre</span>
        </h1>

        <p className="text-base sm:text-xl text-kfc-plumsoft max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          A personalized fashion ecosystem connecting customers directly with independent designers, fashion students, master tailors, and skilled garment workers.
        </p>

        {/* Primary CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16">
          {userLoggedIn ? (
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-kfc-cherry to-kfc-rose hover:from-kfc-cherry hover:to-kfc-rose text-white font-semibold text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <span>Go to Your Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <>
              <Link
                href="/register"
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-kfc-cherry to-kfc-rose hover:from-kfc-cherry hover:to-kfc-rose text-white font-semibold text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>Join the Ecosystem</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/login"
                className="w-full sm:w-auto px-6 py-3.5 bg-kfc-card hover:bg-kfc-blush text-kfc-plum font-medium text-sm rounded-xl border border-kfc-line transition-all"
              >
                Sign In
              </Link>
            </>
          )}
        </div>

        {/* Dual Role Feature Pill Callout */}
        <div className="max-w-2xl mx-auto p-4 rounded-2xl bg-kfc-card/60 border border-kfc-line/80 backdrop-blur-sm flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-kfc-plumsoft">
          <div className="flex items-center gap-2 text-kfc-berry font-semibold">
            <ShoppingBag className="w-4 h-4" />
            <span>Buyer Mode</span>
          </div>
          <span className="text-kfc-plumfaint hidden sm:inline">&harr;</span>
          <div className="flex items-center gap-1.5 text-kfc-plumsoft">
            <RefreshCw className="w-3.5 h-3.5 text-kfc-berry" />
            <span>One Account, Instant Switch</span>
          </div>
          <span className="text-kfc-plumfaint hidden sm:inline">&harr;</span>
          <div className="flex items-center gap-2 text-kfc-berry font-semibold">
            <Scissors className="w-4 h-4" />
            <span>Designer Studio</span>
          </div>
        </div>

      </section>

      {/* Two Pillars Section: Buyer vs Designer */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-kfc-line/60">
        <div className="text-center mb-12">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-kfc-plum mb-3">
            Built for Both Creators and Customers
          </h2>
          <p className="text-sm text-kfc-plumsoft max-w-lg mx-auto">
            Operate as a conscious fashion consumer or showcase your artisanal craftsmanship without needing separate accounts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Pillar 1: For Buyers */}
          <div className="rounded-3xl bg-kfc-card/50 border border-kfc-line p-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-kfc-cherry/10 text-kfc-berry flex items-center justify-center mb-6">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-kfc-plum mb-2">As a Buyer</h3>
              <p className="text-kfc-plumsoft text-xs sm:text-sm mb-6 leading-relaxed">
                Experience bespoke fashion tailored to your exact measurements, color palette, and lifestyle.
              </p>
              
              <ul className="space-y-3 text-xs sm:text-sm text-kfc-plumsoft">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-kfc-berry flex-shrink-0 mt-0.5" />
                  <span><strong>Dream Wardrobe:</strong> Catalog owned garments and curate wishlist items.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-kfc-berry flex-shrink-0 mt-0.5" />
                  <span><strong>Custom Clothing RFQs:</strong> Post garment ideas with budgets and target delivery dates.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-kfc-berry flex-shrink-0 mt-0.5" />
                  <span><strong>₹9 Simulated Colour Analysis:</strong> Discover seasonal shades that elevate your undertones.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-kfc-berry flex-shrink-0 mt-0.5" />
                  <span><strong>Visual Milestone Tracking:</strong> Receive photo updates during cutting and stitching.</span>
                </li>
              </ul>
            </div>
            
            <div className="mt-8 pt-6 border-t border-kfc-line/80">
              <span className="text-xs font-semibold text-kfc-berry flex items-center gap-1.5">
                Included in your account from day one
              </span>
            </div>
          </div>

          {/* Pillar 2: For Designers & Tailors */}
          <div className="rounded-3xl bg-kfc-card/50 border border-kfc-line p-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-kfc-cherry/10 text-kfc-berry flex items-center justify-center mb-6">
                <Scissors className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-kfc-plum mb-2">As a Designer or Artisan</h3>
              <p className="text-kfc-plumsoft text-xs sm:text-sm mb-6 leading-relaxed">
                Empower your craft with transparent quotation tools, portfolio lookbooks, and verified client jobs.
              </p>
              
              <ul className="space-y-3 text-xs sm:text-sm text-kfc-plumsoft">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-kfc-berry flex-shrink-0 mt-0.5" />
                  <span><strong>Designer Portfolio:</strong> Publish seasonal collections and individual signature creations.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-kfc-berry flex-shrink-0 mt-0.5" />
                  <span><strong>Smart Pricing Calculator:</strong> Transparent formula: Material + Labour + Platform Fee + Delivery.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-kfc-berry flex-shrink-0 mt-0.5" />
                  <span><strong>Student & Artisan Friendly:</strong> Dedicated badges for fashion students and independent master tailors.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-kfc-berry flex-shrink-0 mt-0.5" />
                  <span><strong>Job Marketplace:</strong> Review custom clothing requests and submit competitive quotes.</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-kfc-line/80">
              <span className="text-xs font-semibold text-kfc-berry flex items-center gap-1.5">
                Toggle to your studio anytime with one click
              </span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
