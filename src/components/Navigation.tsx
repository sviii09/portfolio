import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, profile } from '@/data/portfolio';
import { Button } from '@/components/primitives';
import { cn } from '@/lib/utils';

const scrollTo = (href: string) => {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
};

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        className={cn(
          'site-container flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6',
          scrolled ? 'nav-glass max-w-6xl' : 'max-w-6xl bg-transparent',
        )}
      >
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={cn(
            'font-display text-lg tracking-tight transition-colors',
            scrolled ? 'text-primary' : 'text-white',
          )}
        >
          {profile.name.split(' ')[0]}
          <span className="text-secondary">.</span>
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => scrollTo(link.href)}
              className={cn(
                'rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                scrolled
                  ? 'text-foreground/80 hover:bg-muted hover:text-foreground'
                  : 'text-white/85 hover:bg-white/10 hover:text-white',
              )}
            >
              {link.name}
            </button>
          ))}
          <Button
            size="sm"
            variant={scrolled ? 'secondary' : 'outline-light'}
            className="ml-2"
            onClick={() => scrollTo('#contact')}
          >
            Contact
          </Button>
        </div>

        <button
          type="button"
          className={cn('lg:hidden p-2', scrolled ? 'text-foreground' : 'text-white')}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)}>
          <div
            className="absolute right-4 left-4 top-[5.5rem] rounded-2xl border border-border bg-card p-5 shadow-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  className="rounded-xl px-4 py-3 text-left text-sm font-medium text-foreground hover:bg-muted"
                  onClick={() => {
                    scrollTo(link.href);
                    setOpen(false);
                  }}
                >
                  {link.name}
                </button>
              ))}
              <Button className="mt-3 w-full" onClick={() => { scrollTo('#contact'); setOpen(false); }}>
                Contact
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navigation;
