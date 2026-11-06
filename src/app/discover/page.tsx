import type { Metadata } from 'next';
import DiscoverGrid from '@/components/discover/DiscoverGrid';

export const metadata: Metadata = {
  title: 'Discover — Keep the Fashion Centre by YAS',
  description: 'Browse bespoke designs from independent designers across every aesthetic.',
};

export default function DiscoverPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-kfc-plum">Discover</h1>
          <span className="text-xs text-kfc-plumsoft bg-kfc-blush/80 border border-kfc-line px-2.5 py-1 rounded-full">
            Community showcase
          </span>
        </div>
        <p className="text-sm text-kfc-plumsoft max-w-xl">
          Bespoke pieces from independent designers and fashion students. Save favourites to your wishlist — everything shown is sample content.
        </p>
      </div>
      <DiscoverGrid />
    </div>
  );
}
