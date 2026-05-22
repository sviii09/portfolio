import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile, stats } from '@/data/portfolio';
import { Button } from '@/components/primitives';

const scrollTo = (href: string) => {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
};

const Hero = () => {
  return (
    <section className="relative min-h-[100svh] flex items-center mesh-hero overflow-hidden">
      <div className="absolute inset-0 grid-dots opacity-60" aria-hidden />
      <div className="site-container relative z-10 w-full pt-28 pb-20 md:pt-32 md:pb-28">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <div className="max-w-2xl">
            <p className="animate-fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/90">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
              Available for internships & collaborations
            </p>

            <h1 className="animate-fade-up-delay-1 font-display text-[2.75rem] leading-[1.05] text-white sm:text-6xl md:text-7xl">
              {profile.name}
            </h1>

            <p className="animate-fade-up-delay-1 mt-4 text-xl font-medium text-teal-100/95 sm:text-2xl">
              {profile.title}
            </p>
            <p className="animate-fade-up-delay-2 mt-2 text-base text-white/65 sm:text-lg">{profile.subtitle}</p>

            <p className="animate-fade-up-delay-2 mt-8 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              {profile.summary}
            </p>

            <div className="animate-fade-up-delay-2 mt-6 flex flex-wrap items-center gap-4 text-sm text-white/60">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-teal-200" />
                {profile.location}
              </span>
            </div>

            <div className="animate-fade-up-delay-2 mt-10 flex flex-wrap gap-3">
              <Button size="lg" variant="secondary" onClick={() => scrollTo('#projects')}>
                View work
                <ArrowRight className="h-4 w-4" />
              </Button>
              <a href={profile.resumeUrl} download="Manasvi_Vongur_Resume.pdf">
                <Button size="lg" variant="outline-light">
                  <Download className="h-4 w-4" />
                  Resume
                </Button>
              </a>
            </div>

            <div className="animate-fade-up-delay-2 mt-10 flex gap-4">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 p-2.5 text-white/80 transition hover:border-white/40 hover:bg-white/10 hover:text-white"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 p-2.5 text-white/80 transition hover:border-white/40 hover:bg-white/10 hover:text-white"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="rounded-full border border-white/20 p-2.5 text-white/80 transition hover:border-white/40 hover:bg-white/10 hover:text-white"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:max-w-md lg:ml-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-cell text-center">
                <p className="font-display text-2xl text-white sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-white/55 sm:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
