import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { copy } from '../i18n/copy';

type NavLinkItem = {
  label: string;
  to?: string;
  sectionId?: string;
  externalHref?: string;
};

const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const t = copy.en;

  const navItems: NavLinkItem[] = [
    { label: t.nav.ecosystem, sectionId: 'impact' },
    { label: t.nav.lab, to: '/lab' },
    { label: t.nav.insights, to: '/insights' },
    { label: t.nav.now, to: '/now' },
    { label: t.nav.card, externalHref: '/card.html' },
    { label: t.nav.collaborate, sectionId: 'collaborate' },
  ];

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleSectionNav = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 pointer-events-none">
      <div className="max-w-5xl mx-auto pointer-events-auto">
        <div className="bg-white/85 backdrop-blur-md border border-gray-200/80 shadow-lg shadow-gray-900/5 rounded-2xl px-4 sm:px-6 h-14 flex items-center justify-between gap-2">
          <Link
            to="/"
            onClick={() => {
              setMobileOpen(false);
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex min-w-0 items-center gap-2.5 font-bold text-gray-900 text-sm sm:text-base tracking-tight"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-xs font-extrabold text-white shadow-sm">
              M
            </span>
            <span className="truncate">Moussab</span>
            <span className="hidden truncate text-xs font-mono font-normal text-gray-400 sm:inline">
              | Moussab Fatmi
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-0.5 md:flex"
            aria-label={t.nav.mainNavigation}
          >
            {navItems.map((item) => {
              if (item.sectionId) {
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleSectionNav(item.sectionId!)}
                    className="px-2.5 py-1.5 rounded-lg text-[13px] font-medium text-gray-600 hover:text-indigo-600 hover:bg-indigo-50/70 transition-colors lg:px-3 lg:text-sm"
                  >
                    {item.label}
                  </button>
                );
              }
              if (item.externalHref) {
                return (
                  <a
                    key={item.label}
                    href={item.externalHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1.5 rounded-lg text-[13px] font-medium text-gray-600 hover:text-indigo-600 hover:bg-indigo-50/70 transition-colors lg:px-3 lg:text-sm"
                  >
                    {item.label}
                  </a>
                );
              }
              const isActive =
                location.pathname === item.to ||
                (item.to !== '/' && location.pathname.startsWith(item.to!));
              return (
                <Link
                  key={item.label}
                  to={item.to!}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-2.5 py-1.5 rounded-lg text-[13px] font-medium transition-colors lg:px-3 lg:text-sm ${
                    isActive
                      ? 'text-indigo-600 bg-indigo-50 font-semibold'
                      : 'text-gray-600 hover:text-indigo-600 hover:bg-indigo-50/70'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-1.5 md:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="mt-2 md:hidden bg-white/95 backdrop-blur-md border border-gray-200 rounded-2xl shadow-xl p-3 flex flex-col gap-1">
            {navItems.map((item) => {
              if (item.sectionId) {
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleSectionNav(item.sectionId!)}
                    className="text-start px-3 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                  >
                    {item.label}
                  </button>
                );
              }
              if (item.externalHref) {
                return (
                  <a
                    key={item.label}
                    href={item.externalHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                  >
                    {item.label}
                  </a>
                );
              }
              const isActive =
                location.pathname === item.to ||
                (item.to !== '/' && location.pathname.startsWith(item.to!));
              return (
                <Link
                  key={item.label}
                  to={item.to!}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-indigo-600 bg-indigo-50 font-semibold'
                      : 'text-gray-700 hover:text-indigo-600 hover:bg-indigo-50'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
