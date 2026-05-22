import { Section, SectionHeader } from '@/components/layout/Section';
import { Card } from '@/components/primitives';
import { currentWork } from '@/data/portfolio';

const CurrentWork = () => {
  return (
    <Section id="current-work" variant="muted">
      <SectionHeader
        eyebrow="Now"
        title="What I'm focused on"
        description="Research, products, and community — the threads I'm pulling on right now."
        align="center"
      />

      <div className="grid gap-5 md:grid-cols-3">
        {currentWork.map((item, i) => (
          <Card key={item.title} className="flex flex-col">
            <span className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="font-display text-xl text-foreground">{item.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
};

export default CurrentWork;
