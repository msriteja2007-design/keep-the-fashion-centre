import type { Metadata } from 'next';
import QuizClient from '@/components/quiz/QuizClient';
import DemoBadge from '@/components/common/DemoBadge';

export const metadata: Metadata = { title: 'Style Quiz — KFC by YAS' };

export default function QuizPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-3 mb-2">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-kfc-plum">Find Your Aesthetic</h1>
          <DemoBadge />
        </div>
        <p className="text-sm text-kfc-plumsoft">Five questions. One style archetype. Instant discovery of designs made for you.</p>
      </div>
      <QuizClient />
    </div>
  );
}
