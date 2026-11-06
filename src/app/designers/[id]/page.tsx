import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, Star, ArrowLeft, BadgeCheck, GraduationCap } from 'lucide-react';
import { DEMO_DESIGNERS, designsByDesigner, designerById, themeStyle } from '@/data/demo';
import GarmentVisual from '@/components/common/GarmentVisual';
import DemoBadge from '@/components/common/DemoBadge';

export function generateStaticParams() {
  return DEMO_DESIGNERS.map((d) => ({ id: d.id }));
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const designer = designerById(params.id);
  return { title: designer ? `${designer.brand} — KFC by YAS` : 'Designer — KFC by YAS' };
}

export default function DesignerProfilePage({ params }: { params: { id: string } }) {
  const designer = designerById(params.id);
  if (!designer) notFound();

  const pieces = designsByDesigner(designer.id);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/discover" className="inline-flex items-center gap-1.5 text-xs text-kfc-plumsoft hover:text-kfc-berry mb-6 transition-colors">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Discover
      </Link>

      {/* Profile header */}
      <div className="rounded-3xl bg-kfc-card/70 border border-kfc-line overflow-hidden mb-10">
        <div className={`h-32 bg-gradient-to-r ${designer.gradient} opacity-80`} />
        <div className="px-6 sm:px-8 pb-6 -mt-12 relative">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${designer.gradient} border-4 border-kfc-card flex items-center justify-center text-5xl shadow-xl`}>
              {designer.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-kfc-plum">{designer.brand}</h1>
                <DemoBadge />
                {designer.isVerified && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-700 border border-cyan-400/30">
                    <BadgeCheck className="w-3 h-3" /> Verified
                  </span>
                )}
                {designer.isStudent && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-700 border border-blue-400/30">
                    <GraduationCap className="w-3 h-3" /> Fashion Student
                  </span>
                )}
              </div>
              <p className="text-sm text-kfc-plumsoft mt-1">{designer.name} · {designer.tagline}</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="text-center">
                <p className="font-bold text-kfc-plum">{designer.rating.toFixed(1)}</p>
                <p className="text-[10px] text-kfc-plumfaint flex items-center gap-0.5"><Star className="w-3 h-3 fill-amber-400 text-kfc-berry" /> rating</p>
              </div>
              <div className="text-center">
                <p className="font-bold text-kfc-plum">{designer.piecesCount}</p>
                <p className="text-[10px] text-kfc-plumfaint">pieces</p>
              </div>
              <div className="text-center">
                <p className="font-bold text-kfc-berry">₹{designer.startingPrice.toLocaleString('en-IN')}+</p>
                <p className="text-[10px] text-kfc-plumfaint">starting at</p>
              </div>
            </div>
          </div>

          <p className="mt-5 text-sm text-kfc-plumsoft leading-relaxed max-w-2xl">{designer.bio}</p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs text-kfc-plumfaint flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {designer.location}</span>
            {designer.specialties.map((s) => (
              <span key={s} className="text-[11px] bg-kfc-blush text-kfc-plumsoft px-2.5 py-1 rounded-full border border-kfc-line">{s}</span>
            ))}
            {designer.themes.map((t) => {
              const ts = themeStyle(t);
              return (
                <span key={t} className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${ts.chip}`}>{t}</span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Portfolio grid */}
      <h2 className="font-serif text-xl font-bold text-kfc-plum mb-5">Portfolio · {pieces.length} pieces</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {pieces.map((d) => {
          const ts = themeStyle(d.theme);
          return (
            <Link key={d.id} href="/requests" className="group rounded-3xl overflow-hidden bg-kfc-card/70 border border-kfc-line hover:border-kfc-line transition-all hover:-translate-y-1">
              <div className="relative aspect-[4/5]">
                <GarmentVisual gradient={d.gradient} emoji={d.emoji} className="group-hover:scale-105 transition-transform duration-500" emojiClassName="text-6xl" />
                <span className={`absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full border backdrop-blur-sm ${ts.chip}`}>{d.theme}</span>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-kfc-plum line-clamp-1">{d.title}</p>
                  <p className="text-[11px] text-kfc-plumfaint">{d.garment}</p>
                </div>
                <span className="text-sm font-bold text-kfc-berry">₹{d.price.toLocaleString('en-IN')}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
