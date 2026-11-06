import Link from 'next/link';
import { Profile, DesignerProfile } from '@/types/database';
import { 
  Scissors, 
  Layers, 
  Calculator, 
  ClipboardList, 
  Package, 
  ArrowRight, 
  ShoppingBag
} from 'lucide-react';

interface DesignerDashboardProps {
  profile: Profile;
  designerProfile: DesignerProfile | null;
}

export default function DesignerDashboard({ profile, designerProfile }: DesignerDashboardProps) {
  const brandName = designerProfile?.brand_name || 'My Fashion Studio';
  const hourlyRate = designerProfile?.hourly_rate || 500;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Studio Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-kfc-blush via-kfc-ivory to-kfc-blushdeep border border-kfc-line p-6 sm:p-8 shadow-xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-kfc-cherry/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-kfc-card/90 border border-kfc-rose/60 text-kfc-berry text-xs font-semibold">
              <Scissors className="w-3.5 h-3.5" />
              <span>Designer Studio Mode</span>
            </div>
            {designerProfile?.is_student && (
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-blue-100 text-blue-700 border border-blue-200">
                Fashion Student
              </span>
            )}
            <span className="text-xs text-kfc-plumsoft">
              Base Rate: ₹{hourlyRate}/hr
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-kfc-plum mb-1">
            {brandName}
          </h1>
          <p className="text-xs text-kfc-berry/90 font-medium mb-3">
            Lead Artisan / Designer: {profile.full_name || profile.email}
          </p>
          <p className="text-kfc-plumsoft text-sm sm:text-base leading-relaxed">
            Welcome to your creator workshop. Showcase your signature pieces, calculate fair pricing, and quote for bespoke client commissions.
          </p>
        </div>
      </div>

      {/* Designer Studio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Card 1: Portfolio & Collections */}
        <Link 
          href="/portfolio" 
          className="bg-kfc-card/80 border border-kfc-line rounded-2xl p-5 hover:border-kfc-cherry/50 transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-kfc-cherry/10 text-kfc-berry flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-kfc-plum text-base mb-1">Portfolio & Collections</h3>
            <p className="text-kfc-plumsoft text-xs leading-relaxed">
              Upload garment photos, create seasonal lookbooks, and set starting prices.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-kfc-line flex items-center justify-between text-xs text-kfc-berry font-medium">
            <span>Manage Lookbook</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        {/* Card 2: Smart Pricing Calculator */}
        <Link 
          href="/calculator" 
          className="bg-kfc-card/80 border border-kfc-line rounded-2xl p-5 hover:border-cyan-500/50 transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Calculator className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-kfc-plum text-base mb-1">Pricing Calculator</h3>
            <p className="text-kfc-plumsoft text-xs leading-relaxed">
              Material cost + Labour cost + Platform fee + Delivery = Transparent final quote.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-kfc-line flex items-center justify-between text-xs text-cyan-700 font-medium">
            <span>Open Calculator</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        {/* Card 3: Request Marketplace */}
        <Link 
          href="/market-requests" 
          className="bg-kfc-card/80 border border-kfc-line rounded-2xl p-5 hover:border-kfc-rose/50 transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-kfc-cherry/10 text-kfc-berry flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <ClipboardList className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-kfc-plum text-base mb-1">Client Requests</h3>
            <p className="text-kfc-plumsoft text-xs leading-relaxed">
              Browse custom clothing RFQs posted by buyers and send tailored quotations.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-kfc-line flex items-center justify-between text-xs text-kfc-berry font-medium">
            <span>Explore Jobs</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        {/* Card 4: Order Pipeline */}
        <Link 
          href="/orders" 
          className="bg-kfc-card/80 border border-kfc-line rounded-2xl p-5 hover:border-emerald-500/50 transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Package className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-kfc-plum text-base mb-1">Production Pipeline</h3>
            <p className="text-kfc-plumsoft text-xs leading-relaxed">
              Update garment stages with cutting and stitching proof photos for clients.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-kfc-line flex items-center justify-between text-xs text-emerald-700 font-medium">
            <span>View Active Orders</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

      </div>

      {/* Dual Role Reminder Callout */}
      <div className="p-5 rounded-2xl bg-kfc-card/40 border border-kfc-line/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-kfc-cherry/10 text-kfc-berry">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-kfc-plum">Need to shop or order custom clothing yourself?</h4>
            <p className="text-xs text-kfc-plumsoft">
              Use the mode toggle at the top of the screen to switch to Buyer Mode anytime. Your designer profile and creations are always preserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
