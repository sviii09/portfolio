import { Section, SectionHeader } from '@/components/layout/Section';
import { education } from '@/data/portfolio';

const Education = () => {
  return (
    <Section id="education">
      <SectionHeader eyebrow="Education" title="Academic path" />

      <div className="divide-y divide-border rounded-2xl border border-border/70 bg-card shadow-card overflow-hidden">
        {education.map((item) => (
          <div
            key={item.school}
            className="flex flex-col gap-3 p-6 md:flex-row md:items-center md:justify-between md:p-8"
          >
            <div>
              <h3 className="font-display text-xl text-foreground">{item.degree}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {item.school} · {item.period}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/80">{item.note}</p>
            </div>
            {item.highlight && (
              <div className="shrink-0 rounded-xl bg-primary/10 px-5 py-3 text-center md:text-right">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Highlight</p>
                <p className="font-display text-2xl text-primary">{item.highlight}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Education;
