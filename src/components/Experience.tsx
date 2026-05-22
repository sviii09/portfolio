import { Section, SectionHeader } from '@/components/layout/Section';
import { Tag } from '@/components/primitives';
import { experiences } from '@/data/portfolio';

const Experience = () => {
  return (
    <Section id="experience">
      <SectionHeader
        eyebrow="Experience"
        title="Where I've built & learned"
        description="Internships and programs across research labs, product teams, and community leadership."
      />

      <div className="relative max-w-3xl">
        <div className="timeline-line" aria-hidden />
        <ul className="space-y-10">
          {experiences.map((exp) => (
            <li key={`${exp.role}-${exp.org}`} className="relative pl-10">
              <div className="timeline-dot" aria-hidden />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{exp.role}</h3>
                  <p className="text-sm text-muted-foreground">
                    {exp.org} · {exp.location}
                  </p>
                </div>
                <time className="shrink-0 text-xs font-semibold uppercase tracking-wider text-secondary">
                  {exp.period}
                </time>
              </div>
              <p className="mt-2 text-sm font-medium text-primary">{exp.focus}</p>
              <ul className="mt-4 space-y-2">
                {exp.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm leading-relaxed text-foreground/85">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-secondary" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <Tag key={tag} className="border-primary/15 bg-primary/5 text-primary">
                    {tag}
                  </Tag>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default Experience;
