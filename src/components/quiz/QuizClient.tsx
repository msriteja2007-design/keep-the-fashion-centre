'use client';

import { useState } from 'react';
import { QUIZ_RESULTS, THEMES, type FashionTheme } from '@/data/demo';
import { Sparkles, RotateCcw } from 'lucide-react';

const QUESTIONS: { q: string; options: { label: string; theme: FashionTheme }[] }[] = [
  {
    q: 'Pick a weekend vibe:',
    options: [
      { label: 'Picnic in a sunflower meadow', theme: 'Cottagecore' },
      { label: 'Rooftop party, metallic outfit', theme: 'Y2K' },
      { label: 'Browsing a vintage bookstore', theme: 'Dark Academia' },
      { label: 'Dressing up for a garden tea', theme: 'Coquette' },
    ],
  },
  {
    q: 'Your ideal fabric feels like:',
    options: [
      { label: 'Liquid tulle & organza', theme: 'Fairycore' },
      { label: 'Heavy velvet', theme: 'Gothic Cute' },
      { label: 'Crisp cotton poplin', theme: 'Minimalist' },
      { label: 'Soft handloom linen', theme: 'Cottagecore' },
    ],
  },
  {
    q: 'Choose an accessory:',
    options: [
      { label: 'A giant satin bow', theme: 'Coquette' },
      { label: 'A tiny butterfly clip', theme: 'Y2K' },
      { label: 'A vintage brooch', theme: 'Vintage' },
      { label: 'A delicate hair vine', theme: 'Fairycore' },
    ],
  },
  {
    q: 'Your colour palette is:',
    options: [
      { label: 'Blush pink, cream & cherry red', theme: 'Coquette' },
      { label: 'Charcoal, oxblood & gold', theme: 'Dark Academia' },
      { label: 'Sage, cream & wheat', theme: 'Cottagecore' },
      { label: 'Black lace & deep plum', theme: 'Gothic Cute' },
    ],
  },
  {
    q: 'A piece you\'d wear to a concert:',
    options: [
      { label: 'Mesh top + cargo pants', theme: 'Y2K' },
      { label: 'Corset with a plaid skirt', theme: 'Gothic Cute' },
      { label: 'Flowy floral maxi', theme: 'Vintage' },
      { label: 'Clean white shirt, alone', theme: 'Minimalist' },
    ],
  },
];

export default function QuizClient() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<FashionTheme, number>>({
    Coquette: 0, 'Fairycore': 0, 'Gothic Cute': 0, 'Dark Academia': 0, Y2K: 0, Minimalist: 0, Cottagecore: 0, Vintage: 0,
  });
  const [done, setDone] = useState(false);

  const answer = (theme: FashionTheme) => {
    const next = { ...scores, [theme]: scores[theme] + 1 };
    setScores(next);
    if (step + 1 >= QUESTIONS.length) {
      setDone(true);
    } else {
      setStep(step + 1);
    }
  };

  const reset = () => {
    setScores({ Coquette: 0, 'Fairycore': 0, 'Gothic Cute': 0, 'Dark Academia': 0, Y2K: 0, Minimalist: 0, Cottagecore: 0, Vintage: 0 });
    setStep(0);
    setDone(false);
  };

  const winner = (Object.entries(scores) as [FashionTheme, number][]).sort((a, b) => b[1] - a[1])[0][0];
  const result = QUIZ_RESULTS[winner];
  const runnerUp = THEMES.find((t) => t.label !== winner)?.label;

  return (
    <div className="max-w-2xl mx-auto">
      {!done ? (
        <div className="rounded-3xl bg-kfc-card/80 border border-kfc-line p-8">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-kfc-plumfaint">Question {step + 1} of {QUESTIONS.length}</span>
            <div className="flex gap-1">
              {QUESTIONS.map((_, i) => (
                <span key={i} className={`w-6 h-1.5 rounded-full ${i <= step ? 'bg-gradient-to-r from-kfc-cherry to-kfc-rose' : 'bg-kfc-blush'}`} />
              ))}
            </div>
          </div>
          <h2 className="font-serif text-2xl font-bold text-kfc-plum mb-6">{QUESTIONS[step].q}</h2>
          <div className="grid gap-3">
            {QUESTIONS[step].options.map((opt, i) => (
              <button
                key={i}
                onClick={() => answer(opt.theme)}
                className="text-left px-5 py-4 rounded-2xl bg-kfc-ivory/60 border border-kfc-line hover:border-kfc-cherry/60 hover:bg-kfc-blush/50 text-kfc-plum text-sm font-medium transition-all"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-3xl overflow-hidden bg-kfc-card/80 border border-kfc-line">
          <div className={`h-40 bg-gradient-to-br ${result.gradient} flex items-center justify-center`}>
            <span className="text-7xl drop-shadow-lg">{result.emoji}</span>
          </div>
          <div className="p-8 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-kfc-cherry/10 border border-kfc-cherry/30 text-kfc-berry text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Your aesthetic archetype
            </div>
            <h2 className="font-serif text-3xl font-bold text-kfc-plum mb-2">{result.title}</h2>
            <p className="text-sm text-kfc-plumsoft leading-relaxed max-w-md mx-auto mb-2">{result.description}</p>
            <p className="text-xs text-kfc-plumfaint mb-6">Primary style: <span className="text-kfc-berry font-semibold">{result.theme}</span>{runnerUp ? ` · Runner-up: ${runnerUp}` : ''}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="/discover" className="px-5 py-2.5 bg-gradient-to-r from-kfc-cherry to-kfc-rose text-white text-sm font-semibold rounded-xl">Explore {result.theme} designs</a>
              <button onClick={reset} className="inline-flex items-center gap-2 px-5 py-2.5 bg-kfc-blush hover:bg-kfc-blushdeep text-kfc-plum text-sm font-medium rounded-xl">
                <RotateCcw className="w-4 h-4" /> Retake quiz
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
