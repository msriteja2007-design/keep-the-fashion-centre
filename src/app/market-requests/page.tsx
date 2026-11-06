import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { DEMO_REQUESTS, themeStyle } from '@/data/demo';
import DemoBadge from '@/components/common/DemoBadge';
import QuoteForm from '@/components/market/QuoteForm';
import { ClipboardList, Lock } from 'lucide-react';

export const metadata: Metadata = { title: 'Client Requests — KFC by YAS' };
export const dynamic = 'force-dynamic';

interface RequestRow {
  id: string;
  title: string;
  description: string;
  max_budget: number | null;
  deadline: string | null;
  status: string;
  created_at: string;
}

export default async function MarketRequestsPage() {
  let requests: RequestRow[] = [];
  let dbError = false;

  if (isSupabaseConfigured()) {
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('custom_requests')
        .select('id, title, description, max_budget, deadline, status, created_at')
        .eq('status', 'OPEN')
        .order('created_at', { ascending: false })
        .limit(20);
      if (error) dbError = true;
      else requests = data ?? [];
    } catch {
      dbError = true;
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-kfc-plum">Client Request Marketplace</h1>
        <p className="text-sm text-kfc-plumsoft mt-1">Browse open custom clothing requests and send quotations.</p>
      </div>

      {/* Real open requests */}
      <section>
        <h2 className="font-serif text-xl font-bold text-kfc-plum mb-4">Open requests</h2>
        {dbError ? (
          <p className="text-sm text-kfc-plumfaint">Could not load live requests right now.</p>
        ) : requests.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-kfc-line p-8 text-center text-sm text-kfc-plumfaint">
            No open requests yet — check back soon, or browse the demo examples below.
          </div>
        ) : (
          <div className="space-y-4">
            {requests.map((r) => (
              <div key={r.id} className="rounded-3xl bg-kfc-card/70 border border-kfc-line p-6">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-kfc-plum">{r.title}</h3>
                    <p className="text-xs text-kfc-plumsoft mt-1 line-clamp-2">{r.description}</p>
                    <div className="mt-2 flex items-center gap-3 text-xs text-kfc-plumfaint">
                      {r.max_budget != null && <span className="text-kfc-berry font-semibold">Budget ₹{r.max_budget.toLocaleString('en-IN')}</span>}
                      {r.deadline && <span>Due {r.deadline}</span>}
                      <span>Posted {new Date(r.created_at).toLocaleDateString('en-IN')}</span>
                    </div>
                  </div>
                  <QuoteForm requestId={r.id} requestTitle={r.title} />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Demo requests */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <h2 className="font-serif text-xl font-bold text-kfc-plum">Example requests</h2>
          <DemoBadge />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DEMO_REQUESTS.map((r) => {
            const ts = themeStyle(r.theme);
            return (
              <div key={r.id} className="rounded-2xl bg-kfc-card/50 border border-kfc-line p-5 opacity-90">
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${ts.chip}`}>{r.theme}</span>
                  <span className="text-[11px] text-kfc-plumfaint">{r.quotesCount} quotes</span>
                </div>
                <h3 className="font-semibold text-kfc-plum text-sm mb-1">{r.title}</h3>
                <p className="text-xs text-kfc-plumsoft line-clamp-2 mb-3">{r.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-kfc-berry font-semibold">₹{r.budget.toLocaleString('en-IN')}</span>
                  <span className="text-[11px] text-kfc-plumfaint flex items-center gap-1"><Lock className="w-3 h-3" /> Demo — quoting disabled</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <p className="text-center text-xs text-kfc-plumfaint flex items-center justify-center gap-1.5">
        <ClipboardList className="w-3.5 h-3.5" /> Quotations on real requests are stored in Supabase and enforce the pricing formula automatically
      </p>
    </div>
  );
}
