import type { Metadata } from 'next';
import PricingCalculator from '@/components/designer/PricingCalculator';
import DemoBadge from '@/components/common/DemoBadge';

export const metadata: Metadata = { title: 'Pricing Calculator — KFC by YAS' };

export default function CalculatorPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-kfc-plum">Smart Pricing Calculator</h1>
          <p className="text-sm text-kfc-plumsoft mt-1">Transparent quotes: Material + Labour + Platform Fee + Delivery.</p>
        </div>
        <DemoBadge />
      </div>
      <PricingCalculator />
    </div>
  );
}
