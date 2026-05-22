import { Section, SectionHeader } from '@/components/layout/Section';
import { Card, Tag } from '@/components/primitives';
import { projects } from '@/data/portfolio';
import { cn } from '@/lib/utils';

const Projects = () => {
  const featured = projects.filter((p) => p.featured);
  const other = projects.filter((p) => !p.featured);

  return (
    <Section id="projects" variant="muted">
      <SectionHeader
        eyebrow="Projects"
        title="Selected work"
        description="From Telugu NLP products to medical imaging and full-stack tools."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {featured.map((project) => (
          <ProjectCard key={project.title} project={project} large />
        ))}
      </div>

      {other.length > 0 && (
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {other.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      )}
    </Section>
  );
};

type Project = (typeof projects)[number];

function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <Card className={cn('group flex flex-col', large && 'md:min-h-[240px]')}>
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-secondary">{project.period}</p>
          <h3 className={cn('mt-1 font-display text-foreground', large ? 'text-2xl md:text-3xl' : 'text-xl')}>
            {project.title}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-primary">{project.subtitle}</p>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/15 to-secondary/15 text-lg font-display text-primary transition group-hover:scale-105">
          ↗
        </span>
      </div>
      <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
    </Card>
  );
}

export default Projects;
