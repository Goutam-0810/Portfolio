import { PROJECTS } from '../constants';
import ProjectCard from './ProjectCard';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Projects() {
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();

  return (
    <section id="projects" ref={ref} className="py-20" aria-labelledby="projects-heading">
      <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 id="projects-heading" className="text-4xl md:text-5xl font-bold text-center mb-12 tracking-tight text-text-primary">
          Featured <span className="text-text-accent">Projects</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => <ProjectCard key={project.githubUrl} project={project} />)}
        </div>
      </div>
    </section>
  );
}
