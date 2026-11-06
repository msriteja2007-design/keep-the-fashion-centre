'use client';

import { useMemo, useState } from 'react';
import { submitQuotationAction } from '@/app/actions/marketplace';
import { Send, ChevronUp, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function QuoteForm({ requestId, requestTitle }: { requestId: string; requestTitle: string }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [material, setMaterial] = useState('800');
  const [labour, setLabour] = useState('1200');
  const [platform, setPlatform] = useState('150');
  const [delivery, setDelivery] = useState('200');
  const [days, setDays] = useState('7');
  const [notes, setNotes] = useState('');

  const final = useMemo(
    () => (parseFloat(material) || 0) + (parseFloat(labour) || 0) + (parseFloat(platform) || 0) + (parseFloat(delivery) || 0),
    [material, labour, platform, delivery]
  );

  const submit = async () => {
    setSubmitting(true);
    setError(null);
    const fd = new FormData();
    fd.set('requestId', requestId);
    fd.set('material', material);
    fd.set('labour', labour);
    fd.set('platform', platform);
    fd.set('delivery', delivery);
    fd.set('days', days);
    fd.set('notes', notes);
    const res = await submitQuotationAction(fd);
    if (res?.error) {
      setError(res.error);
      setSubmitting(false);
    } else {
      setDone(true);
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 text-sm font-semibold rounded-xl">
        <CheckCircle2 className="w-4 h-4" /> Quotation sent!
      </div>
    );
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 bg-gradient-to-r from-kfc-cherry to-kfc-rose hover:from-kfc-cherry hover:to-kfc-rose text-white text-sm font-semibold rounded-xl transition-all"
      >
        <Send className="w-4 h-4" /> Quote
      </button>
    );
  }

  const NumField = ({ label, value, set }: { label: string; value: string; set: (v: string) => void }) => (
    <div>
      <label className="block text-[10px] font-medium text-kfc-plumsoft mb-1">{label}</label>
      <input type="number" min="0" value={value} onChange={(e) => set(e.target.value)} className="w-full px-3 py-2 bg-kfc-ivory border border-kfc-line rounded-lg text-xs text-kfc-plum focus:outline-none focus:border-kfc-cherry" />
    </div>
  );

  return (
    <div className="w-full lg:w-72 shrink-0 rounded-2xl bg-kfc-ivory/80 border border-kfc-line p-4 space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold text-kfc-plum">Your quotation</p>
        <button onClick={() => setOpen(false)} className="text-kfc-plumfaint hover:text-kfc-plumsoft"><ChevronUp className="w-4 h-4" /></button>
      </div>
      {error && <p className="text-[11px] text-kfc-berry flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {error}</p>}
      <div className="grid grid-cols-2 gap-2">
        <NumField label="Material ₹" value={material} set={setMaterial} />
        <NumField label="Labour ₹" value={labour} set={setLabour} />
        <NumField label="Platform ₹" value={platform} set={setPlatform} />
        <NumField label="Delivery ₹" value={delivery} set={setDelivery} />
      </div>
      <div>
        <label className="block text-[10px] font-medium text-kfc-plumsoft mb-1">Est. days</label>
        <input type="number" min="1" value={days} onChange={(e) => setDays(e.target.value)} className="w-full px-3 py-2 bg-kfc-ivory border border-kfc-line rounded-lg text-xs text-kfc-plum focus:outline-none focus:border-kfc-cherry" />
      </div>
      <input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Note to buyer (optional)" className="w-full px-3 py-2 bg-kfc-ivory border border-kfc-line rounded-lg text-xs text-kfc-plum focus:outline-none focus:border-kfc-cherry" />
      <div className="flex items-center justify-between pt-1 border-t border-kfc-line">
        <span className="text-xs text-kfc-plumsoft">Total</span>
        <span className="text-base font-bold text-kfc-berry">₹{final.toLocaleString('en-IN')}</span>
      </div>
      <button onClick={submit} disabled={submitting || final <= 0} className="w-full py-2.5 bg-gradient-to-r from-kfc-cherry to-kfc-rose text-white text-xs font-bold rounded-xl disabled:opacity-50 flex items-center justify-center gap-1.5">
        <Send className="w-3.5 h-3.5" /> {submitting ? 'Sending…' : 'Send quotation'}
      </button>
      <p className="text-[9px] text-kfc-plumfaint text-center">For: {requestTitle}</p>
    </div>
  );
}
