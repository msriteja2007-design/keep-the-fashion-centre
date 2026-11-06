import { getUserSessionData } from '@/app/actions/auth';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import BuyerDashboard from '@/components/buyer/BuyerDashboard';
import DesignerDashboard from '@/components/designer/DesignerDashboard';
import { redirect } from 'next/navigation';
import { KeyRound, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const configured = isSupabaseConfigured();

  if (!configured) {
    return (
      <div className="max-w-3xl mx-auto my-12 p-8 bg-kfc-card border border-kfc-line rounded-2xl text-kfc-plum shadow-2xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-xl bg-kfc-cherry/10 text-kfc-berry">
            <KeyRound className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-serif">Supabase Connection Required</h2>
            <p className="text-xs text-kfc-plumsoft">Keep the Fashion Centre by YAS</p>
          </div>
        </div>

        <p className="text-sm text-kfc-plumsoft mb-6 leading-relaxed">
          The application is installed and ready! To enable persistent authentication and cloud data storage, please paste your free Supabase API credentials into your <code className="text-kfc-berry bg-kfc-ivory px-2 py-0.5 rounded">.env.local</code> file.
        </p>

        <div className="space-y-4 bg-kfc-ivory p-5 rounded-xl border border-kfc-line/80 text-xs">
          <h4 className="font-semibold text-kfc-plum uppercase tracking-wider">Quick Setup (2 minutes):</h4>
          <ol className="list-decimal list-inside space-y-2 text-kfc-plumsoft">
            <li>Open <a href="https://supabase.com/dashboard" target="_blank" rel="noreferrer" className="text-kfc-berry underline inline-flex items-center gap-1">Supabase Dashboard <ExternalLink className="w-3 h-3" /></a> and open your project.</li>
            <li>Go to <strong>Project Settings</strong> (gear icon) &rarr; <strong>API</strong>.</li>
            <li>Copy the <strong>Project URL</strong> and <strong>anon / public key</strong>.</li>
            <li>Paste them into your local <code className="text-kfc-berry">.env.local</code> file:</li>
          </ol>
          <pre className="p-3 bg-kfc-card rounded-lg text-kfc-berry overflow-x-auto text-[11px] font-mono">
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-actual-anon-key
          </pre>
          <p className="text-kfc-plumsoft">
            Then execute the SQL script in <code className="text-kfc-plum">supabase/schema.sql</code> using the Supabase SQL Editor.
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <Link
            href="/"
            className="px-4 py-2 bg-kfc-blush hover:bg-kfc-blushdeep text-kfc-plum rounded-lg text-xs font-semibold"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const { user, profile, buyerProfile, designerProfile } = await getUserSessionData();

  if (!user) {
    redirect('/login');
  }

  if (!profile) {
    return (
      <div className="max-w-3xl mx-auto my-12 p-8 bg-kfc-card border border-kfc-line rounded-2xl text-kfc-plum shadow-2xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-xl bg-kfc-cherry/10 text-kfc-berry">
            <KeyRound className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-serif">Profile Setup Pending</h2>
            <p className="text-xs text-kfc-plumsoft">Keep the Fashion Centre by YAS</p>
          </div>
        </div>

        <p className="text-sm text-kfc-plumsoft mb-6 leading-relaxed">
          You are signed in, but your profile has not been provisioned yet. This usually means the database schema in <code className="text-kfc-berry bg-kfc-ivory px-2 py-0.5 rounded">supabase/schema.sql</code> has not been executed in your Supabase project yet.
        </p>

        <ol className="list-decimal list-inside space-y-2 text-xs text-kfc-plumsoft mb-6">
          <li>Open your <a href="https://supabase.com/dashboard" target="_blank" rel="noreferrer" className="text-kfc-berry underline inline-flex items-center gap-1">Supabase Dashboard <ExternalLink className="w-3 h-3" /></a>.</li>
          <li>Go to <strong>SQL Editor</strong> and run the contents of <code className="text-kfc-plum">supabase/schema.sql</code>.</li>
          <li>If you registered before running the schema, sign up again or ask the project maintainer to backfill your profile row.</li>
        </ol>

        <div className="flex justify-end">
          <Link
            href="/"
            className="px-4 py-2 bg-kfc-blush hover:bg-kfc-blushdeep text-kfc-plum rounded-lg text-xs font-semibold"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {profile.active_role === 'DESIGNER' ? (
        <DesignerDashboard profile={profile} designerProfile={designerProfile} />
      ) : (
        <BuyerDashboard profile={profile} buyerProfile={buyerProfile} />
      )}
    </div>
  );
}
