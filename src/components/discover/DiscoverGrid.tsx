'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Heart, ArrowUpRight } from 'lucide-react';
import { DEMO_DESIGNS, DEMO_DESIGNERS, THEMES, designerById, themeStyle, type FashionTheme, type DemoDesign } from '@/data/demo';
import GarmentVisual from '@/components/common/GarmentVisual';
import DemoBadge from '@/components/common/DemoBadge';

function DesignCard({ design }: { design: DemoDesign }) {
  const [saved, setSaved] = useState(false);
  const designer = designerById(design.designerId);
  const ts = themeStyle(design.theme);

  return (
    <div className="group relative break-inside-avoid mb-5 rounded-3xl overflow-hidden bg-kfc-card/70 border border-kfc-line/80 hover:border-kfc-line transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40">
      <Link href={`/designers/${design.designerId}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden">
          <GarmentVisual
            gradient={design.gradient}
            emoji={design.emoji}
            className="transition-transform duration-500 group-hover:scale-105"
            emojiClassName="text-7xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-kfc-plum/70 via-transparent to-transparent" />
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full border backdrop-blur-sm ${ts.chip}`}>
              {design.theme}
            </span>
          </div>
          <DemoBadge className="absolute top-3 right-12" />
          <button
            onClick={(e) => { e.preventDefault(); setSaved(!saved); }}
            aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm border transition-all ${
              saved
                ? 'bg-kfc-cherry text-kfc-plum border-kfc-rose scale-110'
                : 'bg-kfc-ivory/60 text-kfc-plumsoft border-kfc-line hover:text-kfc-berry hover:border-kfc-rose'
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>
        </div>
      </Link>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-semibold text-kfc-plum text-sm leading-snug line-clamp-1">{design.title}</h3>
            <p className="text-[11px] text-kfc-plumfaint mt-0.5">{design.garment}</p>
          </div>
          <span className="text-sm font-bold text-kfc-berry whitespace-nowrap">₹{design.price.toLocaleString('en-IN')}</span>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <Link href={`/designers/${design.designerId}`} className="flex items-center gap-2 min-w-0 group/designer">
            <span className={`w-6 h-6 rounded-full bg-gradient-to-br ${designer?.gradient ?? 'from-kfc-rose to-kfc-berry'} flex items-center justify-center text-[11px] shrink-0`}>
              {designer?.emoji}
            </span>
            <span className="text-xs text-kfc-plumsoft truncate group-hover/designer:text-kfc-berry transition-colors">
              {designer?.brand}
            </span>
          </Link>
          <span className="text-[11px] text-kfc-plumfaint">♥ {design.likes}</span>
        </div>
        {design.isCustomisable && (
          <p className="mt-2 text-[10px] font-semibold text-cyan-700/90 flex items-center gap-1">
            <ArrowUpRight className="w-3 h-3" /> Customisable on request
          </p>
        )}
      </div>
    </div>
  );
}

export default function DiscoverGrid() {
  const [activeTheme, setActiveTheme] = useState<FashionTheme | 'All'>('All');

  const designs = useMemo(() => {
    if (activeTheme === 'All') return DEMO_DESIGNS;
    return DEMO_DESIGNS.filter((d) => d.theme === activeTheme);
  }, [activeTheme]);

  return (
    <div>
      {/* Theme filter chips */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setActiveTheme('All')}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
            activeTheme === 'All'
              ? 'bg-white text-kfc-plum border-white'
              : 'bg-kfc-card/60 text-kfc-plumsoft border-kfc-line hover:border-stone-500'
          }`}
        >
          All Styles
        </button>
        {THEMES.map((t) => (
          <button
            key={t.label}
            onClick={() => setActiveTheme(t.label)}
            title={t.blurb}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              activeTheme === t.label ? t.chip + ' ring-1 ring-current' : 'bg-kfc-card/60 text-kfc-plumsoft border-kfc-line hover:border-kfc-line'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Pinterest-style masonry via CSS columns */}
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5">
        {designs.map((d) => (
          <DesignCard key={d.id} design={d} />
        ))}
      </div>

      <p className="mt-10 text-center text-xs text-kfc-plumfaint">
        Showing {designs.length} sample designs · {DEMO_DESIGNERS.length} demo designers · Content is illustrative
      </p>
    </div>
  );
}
