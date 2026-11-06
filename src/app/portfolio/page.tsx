import type { Metadata } from 'next';
import { getUserSessionData } from '@/app/actions/auth';
import { DEMO_DESIGNS } from '@/data/demo';
import GarmentVisual from '@/components/common/GarmentVisual';
import DemoBadge from '@/components/common/DemoBadge';
import Link from 'next/link';
import { Upload, ArrowRight } from 'lucide-react';

export const metadata: Metadata = { title: 'Portfolio — KFC by YAS' };
export const dynamic = 'force-dynamic';

export default async function PortfolioPage() {
  const { profile, designerProfile } = await getUserSessionData();
  const brand = designerProfile?.brand_name || profile?.full_name || 'My Studio';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-kfc-plum">{brand} — Portfolio</h1>
          <p className="text-sm text-kfc-plumsoft mt-1">Your lookbook and signature pieces.</p>
        </div>
        <div className="flex items-center gap-3">
          <DemoBadge />
          <button
            disabled
            title="Storage upload coming soon — connect your Supabase storage bucket"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-kfc-blush text-kfc-plumsoft text-sm font-medium rounded-xl border border-kfc-line cursor-not-allowed"
          >
            <Upload className="w-4 h-4" /> Upload piece
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-kfc-cherry/20 bg-kfc-cherry/5 p-4 text-xs text-kfc-berry/80 flex items-start gap-2">
        <span className="mt-0.5">💡</span>
        <p>Portfolio pieces below are <strong>sample designs</strong> shown so you can preview the layout. Real uploads will appear here once connected to your <code className="text-kfc-berry">portfolio-media</code> storage bucket.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {DEMO_DESIGNS.slice(0, 8).map((d) => (
          <div key={d.id} className="group rounded-3xl overflow-hidden bg-kfc-card/70 border border-kfc-line hover:border-kfc-line transition-all hover:-translate-y-1">
            <div className="relative aspect-[4/5]">
              <GarmentVisual gradient={d.gradient} emoji={d.emoji} className="group-hover:scale-105 transition-transform duration-500" emojiClassName="text-6xl" />
              <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-kfc-ivory/70 text-kfc-plumsoft border border-kfc-line backdrop-blur-sm">{d.theme}</span>
            </div>
            <div className="p-4">
              <p className="text-sm font-semibold text-kfc-plum line-clamp-1">{d.title}</p>
              <p className="text-[11px] text-kfc-plumfaint mt-0.5">{d.garment}</p>
              <p className="text-sm font-bold text-kfc-berry mt-2">₹{d.price.toLocaleString('en-IN')}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Link href="/discover" className="inline-flex items-center gap-2 text-sm text-kfc-berry hover:text-kfc-berry font-medium">
          See all community designs <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
