import { Section, SectionHeader } from '@/components/layout/Section';
import { leadership } from '@/data/portfolio';

const Leadership = () => {
  return (
    <Section id="leadership" variant="muted">
      <SectionHeader
        eyebrow="Leadership"
        title="Community & volunteering"
        description="IEEE branch leadership, literature club, and peer tutoring."
      />

      <div className="grid gap-px overflow-hidden rounded-2xl border border-border/70 bg-border sm:grid-cols-2">
        {leadership.map((role) => (
          <div key={role.title} className="bg-card p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-secondary">{role.period}</p>
            <h3 className="mt-2 font-display text-lg text-foreground">{role.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{role.org}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Leadership;
