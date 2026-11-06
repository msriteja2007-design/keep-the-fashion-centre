'use client';

import { useState, useTransition } from 'react';
import { switchRoleAction } from '@/app/actions/auth';
import { UserRole } from '@/types/database';
import { Scissors, ShoppingBag, Loader2, ArrowLeftRight } from 'lucide-react';

interface RoleSwitcherProps {
  currentRole: UserRole;
}

export default function RoleSwitcher({ currentRole }: RoleSwitcherProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const switchTo = (role: UserRole) => {
    if (role === currentRole || isPending) return;
    setError(null);
    startTransition(async () => {
      try {
        const res = await switchRoleAction(role);
        if (res?.error) setError(res.error);
      } catch {
        // redirect() throws NEXT_REDIRECT — navigation handles itself
      }
    });
  };

  const btn = (role: UserRole, label: string, Icon: typeof ShoppingBag, activeCls: string, idleCls: string) => (
    <button
      onClick={() => switchTo(role)}
      disabled={isPending}
      aria-pressed={currentRole === role}
      title={currentRole === role ? `Currently in ${label} mode` : `Switch to ${label} mode`}
      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold tracking-wide transition-all duration-200 border disabled:opacity-60 ${
        currentRole === role ? activeCls : idleCls
      }`}
    >
      {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Icon className="w-4 h-4" />}
      {label}
    </button>
  );

  return (
    <div className="flex flex-col items-center gap-1" title="Switch between Buyer and Designer modes — one account, both roles">
      <div className="flex items-center gap-1 p-1 rounded-full bg-kfc-ivory/90 border border-kfc-line/80 shadow-lg shadow-kfc-berry/20">
        {btn(
          'BUYER',
          'Buyer',
          ShoppingBag,
          'bg-gradient-to-r from-kfc-rose to-kfc-cherry text-white border-transparent shadow-md shadow-kfc-cherry/30',
          'text-kfc-plumsoft border-transparent hover:text-kfc-berry hover:bg-kfc-blush/60'
        )}
        <span className="px-0.5 text-kfc-plumfaint" aria-hidden>
          <ArrowLeftRight className="w-3.5 h-3.5" />
        </span>
        {btn(
          'DESIGNER',
          'Designer',
          Scissors,
          'bg-gradient-to-r from-kfc-plum to-kfc-berry text-white border-transparent shadow-md shadow-kfc-berry/30',
          'text-kfc-plumsoft border-transparent hover:text-kfc-berry hover:bg-kfc-blush/60'
        )}
      </div>
      {error && (
        <span className="text-[10px] font-medium text-kfc-berry bg-kfc-card border border-kfc-cherry/40 px-2 py-0.5 rounded-full">
          Switch failed — try again
        </span>
      )}
    </div>
  );
}
