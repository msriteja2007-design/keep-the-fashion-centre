export default function DemoBadge({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-kfc-cherry/15 text-kfc-berry border border-kfc-cherry/30 ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-kfc-cherry animate-pulse" />
      Demo
    </span>
  );
}
