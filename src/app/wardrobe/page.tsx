import type { Metadata } from 'next';
import WardrobeClient from '@/components/buyer/WardrobeClient';
import DemoBadge from '@/components/common/DemoBadge';

export const metadata: Metadata = { title: 'Dream Wardrobe — KFC by YAS' };

export default function WardrobePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-kfc-plum">Dream Wardrobe</h1>
          <p className="text-sm text-kfc-plumsoft mt-1">Catalogue what you own and curate wishlist pieces for seamless styling.</p>
        </div>
        <DemoBadge />
      </div>
      <WardrobeClient />
    </div>
  );
}
