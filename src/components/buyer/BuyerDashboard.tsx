import Link from 'next/link';
import { Profile, BuyerProfile } from '@/types/database';
import { 
  ShoppingBag, 
  Shirt, 
  ClipboardList, 
  PackageCheck, 
  ArrowRight, 
  Palette,
  Scissors
} from 'lucide-react';

interface BuyerDashboardProps {
  profile: Profile;
  buyerProfile: BuyerProfile | null;
}

export default function BuyerDashboard({ profile, buyerProfile }: BuyerDashboardProps) {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-kfc-blush via-kfc-ivory to-kfc-blushdeep border border-kfc-line p-6 sm:p-8 shadow-xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-kfc-cherry/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-kfc-card/90 border border-kfc-rose/60 text-kfc-berry text-xs font-semibold mb-4">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Buyer Mode Active</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-kfc-plum mb-2">
            Welcome back, {profile.full_name || 'Fashion Explorer'}
          </h1>
          <p className="text-kfc-plumsoft text-sm sm:text-base leading-relaxed">
            Discover bespoke garments, manage your dream wardrobe, and collaborate directly with independent tailors and student designers across the ecosystem.
          </p>

          {buyerProfile?.preferred_styles && buyerProfile.preferred_styles.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs text-kfc-plumsoft">Your Style Tags:</span>
              {buyerProfile.preferred_styles.map((style) => (
                <span key={style} className="text-xs bg-kfc-blush text-kfc-berry px-2.5 py-0.5 rounded-full border border-kfc-line">
                  {style}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Access Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Card 1: Dream Wardrobe */}
        <Link 
          href="/wardrobe" 
          className="bg-kfc-card/80 border border-kfc-line rounded-2xl p-5 hover:border-kfc-rose/50 transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-kfc-cherry/10 text-kfc-berry flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Shirt className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-kfc-plum text-base mb-1">Dream Wardrobe</h3>
            <p className="text-kfc-plumsoft text-xs leading-relaxed">
              Organize what you own and curate desired wishlist garments for seamless styling.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-kfc-line flex items-center justify-between text-xs text-kfc-berry font-medium">
            <span>Open Closet</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        {/* Card 2: Custom Request */}
        <Link 
          href="/requests" 
          className="bg-kfc-card/80 border border-kfc-line rounded-2xl p-5 hover:border-kfc-cherry/50 transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-kfc-cherry/10 text-kfc-berry flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <ClipboardList className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-kfc-plum text-base mb-1">Custom Request</h3>
            <p className="text-kfc-plumsoft text-xs leading-relaxed">
              Post an outfit concept with inspiration photos, your measurements, and budget.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-kfc-line flex items-center justify-between text-xs text-kfc-berry font-medium">
            <span>Post Request</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        {/* Card 3: Style Quiz & ₹9 Colour Analysis */}
        <Link 
          href="/quiz" 
          className="bg-kfc-card/80 border border-kfc-line rounded-2xl p-5 hover:border-violet-500/50 transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Palette className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-kfc-plum text-base mb-1">Style & Colour Test</h3>
            <p className="text-kfc-plumsoft text-xs leading-relaxed">
              Discover your aesthetic archetype and seasonal color palette with instant recommendations.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-kfc-line flex items-center justify-between text-xs text-violet-700 font-medium">
            <span>Start Analysis</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        {/* Card 4: Orders & Tracking */}
        <Link 
          href="/orders" 
          className="bg-kfc-card/80 border border-kfc-line rounded-2xl p-5 hover:border-emerald-500/50 transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <PackageCheck className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-kfc-plum text-base mb-1">Order Tracking</h3>
            <p className="text-kfc-plumsoft text-xs leading-relaxed">
              Follow real-time tailoring stages with photo proofs from cutting to stitching.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-kfc-line flex items-center justify-between text-xs text-emerald-700 font-medium">
            <span>View Timeline</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

      </div>

      {/* Dual Role Reminder Callout */}
      <div className="p-5 rounded-2xl bg-kfc-card/40 border border-kfc-line/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-kfc-cherry/10 text-kfc-berry">
            <Scissors className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-kfc-plum">Are you also a designer or tailor?</h4>
            <p className="text-xs text-kfc-plumsoft">
              You do not need a second login. Switch into your Designer Studio anytime from the top bar to publish collections and quote for client jobs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
