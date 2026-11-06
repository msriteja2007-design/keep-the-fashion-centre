'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Profile } from '@/types/database';
import RoleSwitcher from './RoleSwitcher';
import { signOutAction } from '@/app/actions/auth';
import { 
  Sparkles, 
  Menu, 
  X, 
  LogOut, 
  ShoppingBag, 
  Scissors, 
  Compass, 
  Shirt, 
  ClipboardList, 
  Calculator, 
  Layers
} from 'lucide-react';

interface NavbarProps {
  profile: Profile | null;
}

export default function Navbar({ profile }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isDesigner = profile?.active_role === 'DESIGNER';

  const buyerLinks = [
    { href: '/dashboard', label: 'Overview', icon: Compass },
    { href: '/discover', label: 'Discover', icon: ShoppingBag },
    { href: '/wardrobe', label: 'Dream Wardrobe', icon: Shirt },
    { href: '/requests', label: 'Custom Requests', icon: ClipboardList },
  ];

  const designerLinks = [
    { href: '/dashboard', label: 'Studio Overview', icon: Layers },
    { href: '/portfolio', label: 'My Portfolio', icon: Scissors },
    { href: '/calculator', label: 'Pricing Calculator', icon: Calculator },
    { href: '/market-requests', label: 'Client Requests', icon: ClipboardList },
  ];

  const navLinks = isDesigner ? designerLinks : buyerLinks;

  return (
    <header className="sticky top-0 z-50 bg-kfc-ivory/90 backdrop-blur-md border-b border-kfc-line/80 text-kfc-plum">
      <div className="h-[2px] bg-gradient-to-r from-kfc-cherry via-kfc-rose to-kfc-berry opacity-70" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Identity */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-kfc-cherry via-kfc-rose to-kfc-cherry p-[1px] shadow-md group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-kfc-ivory rounded-[11px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-kfc-berry" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-bold tracking-tight text-kfc-plum group-hover:text-kfc-berry transition-colors">
                Keep the Fashion Centre
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-kfc-berry/90 flex items-center gap-1">
                by YAS <span className="text-kfc-plumfaint">•</span> <span className="text-kfc-plumsoft font-normal capitalize">Ecosystem</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          {profile && (
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-kfc-blush text-kfc-berry shadow-inner'
                        : 'text-kfc-plumsoft hover:text-kfc-plum hover:bg-kfc-blush/60'
                    }`}
                  >
                    <Icon className="w-4 h-4 opacity-80" />
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          )}

          {/* Right Action Bar */}
          <div className="hidden md:flex items-center gap-4">
            {profile ? (
              <>
                <RoleSwitcher currentRole={profile.active_role} />

                <div className="h-6 w-[1px] bg-kfc-blush" />

                <div className="flex items-center gap-3">
                  <div className="flex flex-col text-right">
                    <span className="text-xs font-semibold text-kfc-plum">
                      {profile.full_name || profile.email}
                    </span>
                    <span className="text-[10px] text-kfc-plumsoft capitalize">
                      {profile.active_role.toLowerCase()} Account
                    </span>
                  </div>

                  <form action={signOutAction}>
                    <button
                      type="submit"
                      title="Sign Out"
                      className="p-2 text-kfc-plumsoft hover:text-kfc-berry hover:bg-kfc-blush rounded-lg transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-medium text-kfc-plumsoft hover:text-kfc-plum transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="px-5 py-2 text-sm font-semibold bg-gradient-to-r from-kfc-cherry to-kfc-rose hover:from-kfc-cherry hover:to-kfc-rose text-white rounded-full shadow-md shadow-kfc-cherry/30 transition-all"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden gap-2">
            {profile && <RoleSwitcher currentRole={profile.active_role} />}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-kfc-plumsoft hover:text-kfc-plum rounded-lg focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-kfc-line bg-kfc-ivory px-4 pt-3 pb-6 space-y-3">
          {profile ? (
            <>
              <div className="px-3 py-2 bg-kfc-card rounded-lg flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-kfc-plum">{profile.full_name}</p>
                  <p className="text-xs text-kfc-plumsoft">{profile.email}</p>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-kfc-blush text-kfc-berry border border-kfc-line">
                  {profile.active_role}
                </span>
              </div>

              <div className="space-y-1">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${
                        isActive
                          ? 'bg-kfc-blush text-kfc-berry'
                          : 'text-kfc-plumsoft hover:bg-kfc-card'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {link.label}
                    </Link>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-kfc-line">
                <form action={signOutAction}>
                  <button
                    type="submit"
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-kfc-berry hover:bg-kfc-card rounded-lg"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="space-y-2 pt-2">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center w-full py-2.5 text-sm font-medium text-kfc-plumsoft bg-kfc-card rounded-lg"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center w-full py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-kfc-cherry to-kfc-rose rounded-full"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
