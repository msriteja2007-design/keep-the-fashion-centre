import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { DEMO_ORDERS, STAGE_LABELS } from '@/data/demo';
import DemoBadge from '@/components/common/DemoBadge';
import { CheckCircle2, Circle } from 'lucide-react';

export const metadata: Metadata = { title: 'Order Tracking — KFC by YAS' };
export const dynamic = 'force-dynamic';

interface OrderRow {
  id: string;
  stage: string;
  total_amount: number;
  created_at: string;
  designer_id: string;
}

const STAGE_ORDER = ['FABRIC_SOURCING', 'CUTTING', 'STITCHING', 'TRIAL_FITTING', 'DISPATCHED', 'DELIVERED'];

export default async function OrdersPage() {
  let realOrders: OrderRow[] = [];

  if (isSupabaseConfigured()) {
    try {
      const supabase = createClient();
      const { data } = await supabase
        .from('orders')
        .select('id, stage, total_amount, created_at, designer_id')
        .order('created_at', { ascending: false })
        .limit(10);
      realOrders = data ?? [];
    } catch {
      realOrders = [];
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-kfc-plum">Order Tracking</h1>
        <p className="text-sm text-kfc-plumsoft mt-1">Follow every garment from fabric sourcing to doorstep delivery.</p>
      </div>

      {/* Real orders */}
      {realOrders.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-serif text-xl font-bold text-kfc-plum">Your live orders</h2>
          {realOrders.map((o) => {
            const idx = STAGE_ORDER.indexOf(o.stage);
            return (
              <div key={o.id} className="rounded-3xl bg-kfc-card/70 border border-kfc-line p-6">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-kfc-plumfaint">Order #{o.id.slice(0, 8)}</p>
                    <p className="font-semibold text-kfc-plum">₹{o.total_amount.toLocaleString('en-IN')}</p>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-500/10 border border-emerald-400/30 px-3 py-1 rounded-full">{o.stage.replace(/_/g, ' ')}</span>
                </div>
                <div className="flex items-center">
                  {STAGE_LABELS.map((label, i) => (
                    <div key={label} className="flex items-center flex-1 last:flex-none">
                      <div className="flex flex-col items-center gap-1.5">
                        {i <= idx ? <CheckCircle2 className="w-5 h-5 text-emerald-700" /> : <Circle className="w-5 h-5 text-kfc-plumfaint" />}
                        <span className={`text-[9px] font-medium ${i <= idx ? 'text-emerald-700' : 'text-kfc-plumfaint'}`}>{label}</span>
                      </div>
                      {i < STAGE_LABELS.length - 1 && <div className={`flex-1 h-0.5 mx-1 mb-4 ${i < idx ? 'bg-emerald-500' : 'bg-kfc-blush'}`} />}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* Demo orders */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <h2 className="font-serif text-xl font-bold text-kfc-plum">Example timelines</h2>
          <DemoBadge />
        </div>
        <div className="space-y-4">
          {DEMO_ORDERS.map((o) => (
            <div key={o.id} className="rounded-3xl bg-kfc-card/50 border border-kfc-line p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-kfc-plumfaint">{o.id} · by {o.designerName}</p>
                  <p className="font-semibold text-kfc-plum">{o.title} · ₹{o.total.toLocaleString('en-IN')}</p>
                </div>
                <span className="text-xs font-bold text-kfc-berry bg-kfc-cherry/10 border border-kfc-cherry/30 px-3 py-1 rounded-full">{o.stage.replace(/_/g, ' ')}</span>
              </div>
              <div className="flex items-center">
                {STAGE_LABELS.map((label, i) => (
                  <div key={label} className="flex items-center flex-1 last:flex-none">
                    <div className="flex flex-col items-center gap-1.5">
                      {i <= o.stageIndex ? <CheckCircle2 className="w-5 h-5 text-kfc-berry" /> : <Circle className="w-5 h-5 text-kfc-plumfaint" />}
                      <span className={`text-[9px] font-medium ${i <= o.stageIndex ? 'text-kfc-berry' : 'text-kfc-plumfaint'}`}>{label}</span>
                    </div>
                    {i < STAGE_LABELS.length - 1 && <div className={`flex-1 h-0.5 mx-1 mb-4 ${i < o.stageIndex ? 'bg-kfc-cherry' : 'bg-kfc-blush'}`} />}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
