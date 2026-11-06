'use client';

import { useMemo, useState } from 'react';
import { Calculator, Info } from 'lucide-react';

export default function PricingCalculator() {
  const [material, setMaterial] = useState('800');
  const [labour, setLabour] = useState('1200');
  const [platform, setPlatform] = useState('150');
  const [delivery, setDelivery] = useState('200');

  const { final, margin } = useMemo(() => {
    const m = parseFloat(material) || 0;
    const l = parseFloat(labour) || 0;
    const p = parseFloat(platform) || 0;
    const d = parseFloat(delivery) || 0;
    const f = m + l + p + d;
    return { final: f, margin: f > 0 ? ((l + p) / f) * 100 : 0 };
  }, [material, labour, platform, delivery]);

  const Field = ({ label, value, set, hint }: { label: string; value: string; set: (v: string) => void; hint?: string }) => (
    <div>
      <label className="block text-xs font-medium text-kfc-plumsoft mb-1.5">{label}</label>
      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-kfc-plumfaint text-sm">₹</span>
        <input
          type="number" min="0" value={value} onChange={(e) => set(e.target.value)}
          className="w-full pl-8 pr-4 py-3 bg-kfc-ivory border border-kfc-line rounded-xl text-kfc-plum text-sm focus:outline-none focus:border-kfc-cherry focus:ring-1 focus:ring-kfc-cherry"
        />
      </div>
      {hint && <p className="text-[10px] text-kfc-plumfaint mt-1">{hint}</p>}
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
      <div className="lg:col-span-3 rounded-3xl bg-kfc-card/80 border border-kfc-line p-6 sm:p-8 space-y-5">
        <h2 className="font-serif text-xl font-bold text-kfc-plum flex items-center gap-2">
          <Calculator className="w-5 h-5 text-cyan-700" /> Pricing breakdown
        </h2>
        <Field label="Material cost" value={material} set={setMaterial} hint="Fabric, trims, notions, packaging" />
        <Field label="Labour cost" value={labour} set={setLabour} hint="Your time × hourly rate" />
        <Field label="Platform fee" value={platform} set={setPlatform} hint="KFC marketplace commission" />
        <Field label="Delivery" value={delivery} set={setDelivery} hint="Shipping to the client" />
      </div>

      <div className="lg:col-span-2">
        <div className="rounded-3xl bg-gradient-to-br from-kfc-blush to-kfc-ivory border border-kfc-cherry/30 p-6 sm:p-8 sticky top-24">
          <p className="text-xs font-bold uppercase tracking-widest text-kfc-plumfaint mb-2">Final quotation</p>
          <p className="font-serif text-5xl font-bold text-kfc-plum mb-1">₹{final.toLocaleString('en-IN')}</p>
          <p className="text-xs text-kfc-plumsoft mb-6">≈ {margin.toFixed(0)}% labour+fee share of total</p>

          <div className="space-y-2 text-sm border-t border-kfc-line pt-5">
            {[
              ['Material', material], ['Labour', labour], ['Platform fee', platform], ['Delivery', delivery],
            ].map(([label, v]) => (
              <div key={label as string} className="flex justify-between text-kfc-plumsoft">
                <span>{label}</span>
                <span className="text-kfc-plum">₹{(parseFloat(v as string) || 0).toLocaleString('en-IN')}</span>
              </div>
            ))}
            <div className="flex justify-between font-bold text-kfc-plum pt-2 border-t border-kfc-line">
              <span>Total</span>
              <span className="text-kfc-berry">₹{final.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-2 text-[11px] text-kfc-plumfaint bg-kfc-ivory/60 rounded-xl p-3 border border-kfc-line">
            <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-cyan-700" />
            <p>This matches the platform formula enforced by the database: <code className="text-kfc-plumsoft">final = material + labour + platform + delivery</code>. Quotes that don&apos;t balance are rejected.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
