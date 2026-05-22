import { Section, SectionHeader } from '@/components/layout/Section';
import { certifications } from '@/data/portfolio';

const Certifications = () => {
  return (
    <Section id="certifications">
      <SectionHeader
        eyebrow="Credentials"
        title="Certifications"
        align="center"
      />

      <ul className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">
        {certifications.map((name) => (
          <li
            key={name}
            className="rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground/90 shadow-card transition hover:border-primary/30 hover:text-primary"
          >
            {name}
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Certifications;
