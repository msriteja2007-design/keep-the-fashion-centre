import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { DEMO_REQUESTS, themeStyle } from '@/data/demo';
import DemoBadge from '@/components/common/DemoBadge';
import CreateRequestForm from '@/components/requests/CreateRequestForm';
import { ClipboardList, MessageSquareQuote } from 'lucide-react';

export const dynamic = 'force-dynamic';

interface CustomRequestRow {
  id: string;
  title: string;
  description: string;
  max_budget: number | null;
  deadline: string | null;
  status: string;
  created_at: string;
}

export default async function RequestsPage() {
  let requests: CustomRequestRow[] = [];
  let dbError = false;

  if (isSupabaseConfigured()) {
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('custom_requests')
        .select('id, title, description, max_budget, deadline, status, created_at')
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
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-kfc-plum">Custom Requests</h1>
          <p className="text-sm text-kfc-plumsoft mt-1">Post your outfit idea — designers will send you tailored quotations.</p>
        </div>
      </div>

      {/* Create form (real DB insert when signed in) */}
      <CreateRequestForm />

      {/* Real requests */}
      <section>
        <h2 className="font-serif text-xl font-bold text-kfc-plum mb-4">Your & open requests</h2>
        {dbError ? (
          <p className="text-sm text-kfc-plumfaint">Could not load live requests right now — demo examples below still work.</p>
        ) : requests.length === 0 ? (
          <p className="text-sm text-kfc-plumfaint">No requests yet. Create your first one above!</p>
        ) : (
          <div className="space-y-3">
            {requests.map((r) => (
              <div key={r.id} className="rounded-2xl bg-kfc-card/70 border border-kfc-line p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-kfc-plum text-sm">{r.title}</h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 border border-emerald-400/30">{r.status}</span>
                  </div>
                  <p className="text-xs text-kfc-plumsoft line-clamp-2">{r.description}</p>
                </div>
                <div className="text-right shrink-0 text-xs text-kfc-plumsoft">
                  {r.max_budget != null && <p className="font-semibold text-kfc-berry">₹{r.max_budget.toLocaleString('en-IN')}</p>}
                  {r.deadline && <p>by {r.deadline}</p>}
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
              <div key={r.id} className="rounded-2xl bg-kfc-card/50 border border-kfc-line p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${ts.chip}`}>{r.theme}</span>
                  <span className="text-[11px] text-kfc-plumfaint flex items-center gap-1"><MessageSquareQuote className="w-3 h-3" /> {r.quotesCount} quotes</span>
                </div>
                <h3 className="font-semibold text-kfc-plum text-sm mb-1">{r.title}</h3>
                <p className="text-xs text-kfc-plumsoft line-clamp-2 mb-3">{r.description}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-kfc-berry font-semibold">₹{r.budget.toLocaleString('en-IN')} budget</span>
                  <span className="text-kfc-plumfaint">Due {r.deadline}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <p className="text-center text-xs text-kfc-plumfaint flex items-center justify-center gap-1.5">
        <ClipboardList className="w-3.5 h-3.5" /> Real requests are stored securely in Supabase · demo cards are illustrative only
      </p>
    </div>
  );
}
