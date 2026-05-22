import { profile } from '@/data/portfolio';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card py-8">
      <div className="site-container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-display text-lg text-foreground">
          {profile.name}
          <span className="text-secondary">.</span>
        </p>
        <p className="text-sm text-muted-foreground">
          © {year} · Designed & built by Manasvi
        </p>
      </div>
    </footer>
  );
};

export default Footer;
