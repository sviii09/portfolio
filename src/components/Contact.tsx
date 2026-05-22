import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { Section, SectionHeader } from '@/components/layout/Section';
import { Button } from '@/components/primitives';
import { profile } from '@/data/portfolio';

const Contact = () => {
  return (
    <Section id="contact" variant="dark">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
        <SectionHeader
          eyebrow="Contact"
          title="Let's build something meaningful"
          description="Open to research collaborations, internships, and AI product work."
          light
        />

        <div className="space-y-4">
          <a
            href={`mailto:${profile.email}`}
            className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-6 py-5 transition hover:border-white/25 hover:bg-white/10"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary/20 text-secondary">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-widest text-white/50">Email</p>
                <p className="font-medium text-white">{profile.email}</p>
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 text-white/40 transition group-hover:text-white" />
          </a>

          <a
            href={`tel:${profile.phone.replace(/\s/g, '')}`}
            className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-6 py-5 transition hover:border-white/25 hover:bg-white/10"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/25 text-teal-200">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-widest text-white/50">Phone</p>
                <p className="font-medium text-white">{profile.phone}</p>
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 text-white/40 transition group-hover:text-white" />
          </a>

          <div className="flex flex-wrap gap-3 pt-2">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <Button variant="outline-light" size="md">
                GitHub
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="md">
                LinkedIn
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
