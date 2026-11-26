import type { Project } from '../types';
import { GithubIcon } from './icons';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col gap-5 bg-card p-6 rounded-lg border border-card-border hover:border-primary/50 transition-colors">
      <div>
        <h3 className="text-2xl font-bold text-text-primary">{project.title}</h3>
        {project.subtitle && <p className="text-text-secondary mt-1">{project.subtitle}</p>}
      </div>
      <ul className="list-disc pl-5 space-y-2 text-text-secondary">
        {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
      </ul>
      <ul className="flex flex-wrap gap-2" aria-label="Project technologies">
        {project.stack.map((tech) => (
          <li key={tech} className="bg-primary/10 text-primary text-sm font-medium px-3 py-1 rounded-full">
            {tech}
          </li>
        ))}
      </ul>
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${project.title} on GitHub`}
        className="mt-auto w-fit inline-flex items-center gap-2 font-semibold text-primary hover:underline"
      >
        <GithubIcon className="w-5 h-5" />
        View on GitHub
      </a>
    </article>
  );
}
