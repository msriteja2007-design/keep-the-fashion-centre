'use client';

import { useState } from 'react';
import { DEMO_WARDROBE, type DemoWardrobeItem } from '@/data/demo';
import GarmentVisual from '@/components/common/GarmentVisual';
import DemoBadge from '@/components/common/DemoBadge';
import { Heart, Plus } from 'lucide-react';

export default function WardrobeClient() {
  const [tab, setTab] = useState<'Owned' | 'Wishlist'>('Owned');
  const [items, setItems] = useState<DemoWardrobeItem[]>(DEMO_WARDROBE);
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState('');

  const visible = items.filter((i) => i.category === tab);

  const addItem = () => {
    if (!newName.trim()) return;
    setItems((prev) => [
      { id: `w-${Date.now()}`, name: newName.trim(), category: 'Wishlist', theme: 'Minimalist', note: 'Added by you', gradient: 'from-stone-400 to-zinc-500', emoji: '✨' },
      ...prev,
    ]);
    setNewName('');
    setAdding(false);
  };

  const moveToOwned = (id: string) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, category: 'Owned' as const } : i)));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex gap-2">
          {(['Owned', 'Wishlist'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all ${
                tab === t
                  ? 'bg-gradient-to-r from-kfc-rose to-kfc-cherry text-white border-transparent shadow-lg'
                  : 'bg-kfc-card/60 text-kfc-plumsoft border-kfc-line hover:border-kfc-rose'
              }`}
            >
              {t} · {items.filter((i) => i.category === t).length}
            </button>
          ))}
        </div>
        <DemoBadge />
      </div>

      {tab === 'Wishlist' && (
        <div className="mb-6">
          {adding ? (
            <div className="flex gap-2 max-w-md">
              <input
                autoFocus
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addItem()}
                placeholder="e.g. Fairycore tulle skirt"
                className="flex-1 px-4 py-2.5 bg-kfc-card border border-kfc-line rounded-xl text-sm text-kfc-plum focus:outline-none focus:border-kfc-cherry"
              />
              <button onClick={addItem} className="px-4 py-2.5 bg-gradient-to-r from-kfc-cherry to-kfc-rose text-white text-sm font-semibold rounded-xl">Add</button>
            </div>
          ) : (
            <button onClick={() => setAdding(true)} className="inline-flex items-center gap-2 px-4 py-2 bg-kfc-blush hover:bg-kfc-blushdeep text-kfc-plum text-sm font-medium rounded-xl border border-kfc-line transition-colors">
              <Plus className="w-4 h-4" /> Add wishlist piece
            </button>
          )}
        </div>
      )}

      {visible.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-kfc-line p-12 text-center text-kfc-plumfaint">
          <p className="text-sm">Nothing here yet — save designs from <a href="/discover" className="text-kfc-berry underline">Discover</a> or add wishlist pieces above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {visible.map((item) => (
            <div key={item.id} className="group rounded-3xl overflow-hidden bg-kfc-card/70 border border-kfc-line hover:border-kfc-line transition-all hover:-translate-y-1">
              <div className="relative aspect-square">
                <GarmentVisual gradient={item.gradient} emoji={item.emoji} emojiClassName="text-5xl" />
                {item.category === 'Wishlist' && (
                  <button
                    onClick={() => moveToOwned(item.id)}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-kfc-ivory/70 border border-kfc-line text-kfc-plumsoft hover:text-emerald-700 hover:border-emerald-400 transition-colors"
                    title="Move to owned"
                  >
                    <Heart className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold text-kfc-plum line-clamp-1">{item.name}</p>
                <p className="text-[11px] text-kfc-plumfaint mt-0.5">{item.note}</p>
                <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-wider text-violet-700 bg-violet-500/10 border border-violet-400/20 px-2 py-0.5 rounded-full">{item.theme}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
