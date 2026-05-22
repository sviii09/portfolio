import { Section, SectionHeader } from '@/components/layout/Section';
import { Tag } from '@/components/primitives';
import { skills } from '@/data/portfolio';

const About = () => {
  return (
    <Section id="about">
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <SectionHeader
          eyebrow="About"
          title="Building AI that people actually use"
          description="Research depth meets product thinking — Legrand Empowering Women Scholarship awardee who built bilingual LLM tools and computer vision systems during research at IIIT-H."
        />

        <div className="space-y-10">
          <SkillGroup title="Languages" items={skills.languages} />
          <SkillGroup title="Technical" items={skills.technical} />
          <SkillGroup title="Soft skills" items={skills.soft} />
        </div>
      </div>
    </Section>
  );
};

function SkillGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-secondary">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <Tag key={item}>{item}</Tag>
        ))}
      </div>
    </div>
  );
}

export default About;
