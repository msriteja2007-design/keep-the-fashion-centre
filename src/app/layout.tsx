import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Navbar from '@/components/common/Navbar';
import { getUserSessionData } from '@/app/actions/auth';
import { isSupabaseConfigured } from '@/lib/supabase/client';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});
const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
});

export const metadata: Metadata = {
  title: 'Keep the Fashion Centre by YAS',
  description: 'A personalised fashion ecosystem connecting customers with independent designers, fashion students, tailors and skilled clothing workers.',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let profile = null;

  if (isSupabaseConfigured()) {
    try {
      const sessionData = await getUserSessionData();
      profile = sessionData.profile;
    } catch {
      // Gracefully fall back if network or auth error occurs
      profile = null;
    }
  }

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-kfc-ivory text-kfc-plum min-h-screen flex flex-col`}
      >
        <Navbar profile={profile} />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-kfc-line/80 bg-kfc-ivory py-6 text-center text-xs text-kfc-plumsoft">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p>
              Keep the Fashion Centre <span className="text-kfc-berry font-semibold">by YAS</span> &bull; Empowering independent fashion artisans
            </p>
            <p className="text-kfc-plumsoft">
              One Account &bull; Dual-Role Ecosystem
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
