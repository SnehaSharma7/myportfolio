import { AnimatedSection } from "@/components/portfolio/animated-section";
import { ProjectCard } from "@/components/portfolio/project-card";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { projects } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <AnimatedSection id="projects" className="px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Case Studies"
          title="Selected Work with Product-Level Impact"
          description="Complex business workflows transformed into smooth, scalable, and conversion-focused frontend experiences."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
