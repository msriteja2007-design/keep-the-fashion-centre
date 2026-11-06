'use client';

import { useState } from 'react';
import { createRequestAction } from '@/app/actions/marketplace';
import { Plus, Send, AlertCircle } from 'lucide-react';

export default function CreateRequestForm() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const res = await createRequestAction(new FormData(e.currentTarget));
    if (res?.error) {
      setError(res.error);
      setSubmitting(false);
    }
    // On success the action redirects — page navigates away
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-kfc-cherry to-kfc-rose hover:from-kfc-cherry hover:to-kfc-rose text-white font-semibold text-sm rounded-2xl shadow-lg transition-all"
      >
        <Plus className="w-4 h-4" /> New custom request
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-kfc-card/80 border border-kfc-line p-6 space-y-4">
      <h3 className="font-serif text-lg font-bold text-kfc-plum">Describe your dream garment</h3>

      {error && (
        <div className="p-3 bg-kfc-cherry/10 border border-kfc-cherry/40 rounded-xl text-kfc-berry text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" /> {error}
        </div>
      )}

      <div>
        <label className="block text-xs font-medium text-kfc-plumsoft mb-1">Title</label>
        <input name="title" required placeholder="e.g. Coquette picnic dress" className="w-full px-4 py-2.5 bg-kfc-ivory border border-kfc-line rounded-xl text-sm text-kfc-plum focus:outline-none focus:border-kfc-cherry" />
      </div>
      <div>
        <label className="block text-xs font-medium text-kfc-plumsoft mb-1">Description — style, fabric, fit, occasion</label>
        <textarea name="description" required rows={3} placeholder="e.g. Pink smocked bodice, tulle skirt, fits a garden party…" className="w-full px-4 py-2.5 bg-kfc-ivory border border-kfc-line rounded-xl text-sm text-kfc-plum focus:outline-none focus:border-kfc-cherry resize-none" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-kfc-plumsoft mb-1">Max budget (₹)</label>
          <input name="maxBudget" type="number" min="0" placeholder="e.g. 5000" className="w-full px-4 py-2.5 bg-kfc-ivory border border-kfc-line rounded-xl text-sm text-kfc-plum focus:outline-none focus:border-kfc-cherry" />
        </div>
        <div>
          <label className="block text-xs font-medium text-kfc-plumsoft mb-1">Needed by</label>
          <input name="deadline" type="date" className="w-full px-4 py-2.5 bg-kfc-ivory border border-kfc-line rounded-xl text-sm text-kfc-plum focus:outline-none focus:border-kfc-cherry" />
        </div>
      </div>

      <div className="flex gap-3">
        <button type="submit" disabled={submitting} className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-kfc-cherry to-kfc-rose text-white font-semibold text-sm rounded-xl disabled:opacity-50">
          <Send className="w-4 h-4" /> {submitting ? 'Posting…' : 'Post request'}
        </button>
        <button type="button" onClick={() => setOpen(false)} className="px-5 py-2.5 bg-kfc-blush hover:bg-kfc-blushdeep text-kfc-plumsoft text-sm font-medium rounded-xl">Cancel</button>
      </div>
      <p className="text-[11px] text-kfc-plumfaint">Saved to your Supabase account — designers see OPEN requests instantly.</p>
    </form>
  );
}
