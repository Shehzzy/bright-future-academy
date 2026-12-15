import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import { navLinks, contact } from '../../data/site';
import { useScrolled } from '../../hooks/useScrolled';
import { useLockBody } from '../../hooks/useLockBody';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(20);
  const { pathname } = useLocation();
  useLockBody(open);

  // Close the menu whenever the route changes
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const mq = window.matchMedia('(min-width: 1280px)');
    const onChange = (e) => e.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onChange);
    return () => {
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onChange);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#main"
        className="sr-only rounded-lg bg-sun px-4 py-2 font-bold text-navy focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50"
      >
        Skip to content
      </a>

      {/* Top info bar (hidden once scrolled) */}
      <div
        className={`hidden overflow-hidden bg-navy text-xs text-white/80 transition-all duration-300 md:block ${
          scrolled ? 'max-h-0' : 'max-h-10'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2.5 sm:px-8">
          <p className="font-semibold text-sun">Admissions open for 2027–28 · Campus tours every Saturday</p>
          <div className="flex gap-6">
            <a href={contact.phoneHref} className="inline-flex items-center gap-1.5 hover:text-sun">
              <Phone className="size-3.5" aria-hidden="true" />
              {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-1.5 hover:text-sun">
              <Mail className="size-3.5" aria-hidden="true" />
              {contact.email}
            </a>
          </div>
        </div>
      </div>

      <div
        className={`border-b bg-white/95 backdrop-blur-xl transition-all duration-300 ${
          scrolled ? 'border-slate-200 py-2.5 shadow-[0_10px_30px_-18px_rgba(11,27,63,0.35)]' : 'border-transparent py-4'
        }`}
      >
        <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Logo />

          <ul className="hidden items-center gap-0.5 xl:flex">
            {navLinks.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `relative rounded-full px-3.5 py-2 text-[14px] font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-sun ${
                      isActive ? 'bg-sky text-royal' : 'text-ink/75 hover:bg-slate-50 hover:text-royal'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <Button to="/admissions#apply" size="sm" variant="sun" className="hidden sm:inline-flex">
              Apply for Admission
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-11 place-items-center rounded-xl bg-sky text-royal transition hover:bg-royal hover:text-white focus-visible:outline-3 focus-visible:outline-sun xl:hidden"
            >
              {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <div id="mobile-menu" hidden={!open} className="absolute inset-x-0 top-full h-[100svh] overflow-y-auto border-t border-slate-100 bg-white px-5 pt-4 pb-40 sm:px-8 xl:hidden">
        <ul className="space-y-1">
          {navLinks.map((l, i) => (
            <li key={l.to} className="animate-rise" style={{ animationDelay: `${i * 40}ms` }}>
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-2xl px-5 py-4 font-display text-2xl font-bold transition-colors ${
                    isActive ? 'bg-sky text-royal' : 'text-navy hover:bg-slate-50'
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Button to="/admissions#apply" variant="sun" size="lg" className="mt-6 w-full">
          Apply for Admission
        </Button>
        <div className="mt-8 space-y-2 rounded-2xl bg-sky p-5 text-sm text-ink">
          <a href={contact.phoneHref} className="flex items-center gap-2 font-semibold">
            <Phone className="size-4 text-royal" aria-hidden="true" />
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className="flex items-center gap-2 font-semibold break-all">
            <Mail className="size-4 text-royal" aria-hidden="true" />
            {contact.email}
          </a>
        </div>
      </div>
    </header>
  );
}
