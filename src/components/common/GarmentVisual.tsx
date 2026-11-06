interface GarmentVisualProps {
  gradient: string;
  emoji: string;
  className?: string;
  emojiClassName?: string;
}

// Stylised placeholder "photograph" for demo garments — a soft gradient
// tile with a large thematic emoji, used until real imagery exists.
export default function GarmentVisual({ gradient, emoji, className = '', emojiClassName = 'text-6xl' }: GarmentVisualProps) {
  return (
    <div className={`relative w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_55%)]" />
      <div className="absolute -bottom-6 -right-4 text-kfc-plum/15 text-8xl select-none">{emoji}</div>
      <span className={`relative drop-shadow-lg ${emojiClassName}`}>{emoji}</span>
    </div>
  );
}
