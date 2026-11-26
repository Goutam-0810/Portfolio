import { EXPERIENCE } from '../constants';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Experience() {
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();

  return (
    <section id="experience" ref={ref} className="py-20" aria-labelledby="experience-heading">
      <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 id="experience-heading" className="text-4xl md:text-5xl font-bold text-center mb-12 tracking-tight text-text-accent">
          Experience
        </h2>
        <article className="max-w-3xl mx-auto bg-card rounded-lg p-6 sm:p-8 border border-card-border">
          <div className="flex flex-col sm:flex-row sm:justify-between gap-2 mb-5">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-text-primary">{EXPERIENCE.role}</h3>
              <p className="text-lg text-text-secondary">{EXPERIENCE.company}</p>
            </div>
            <div className="text-base text-text-secondary sm:text-right">
              <p>{EXPERIENCE.dates}</p>
              <p>{EXPERIENCE.location}</p>
            </div>
          </div>
          <ul className="list-disc pl-5 space-y-2 mb-6 text-text-secondary">
            {EXPERIENCE.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
          <ul className="flex flex-wrap gap-2" aria-label="Internship technologies">
            {EXPERIENCE.stack.map((tech) => (
              <li key={tech} className="bg-primary/10 text-primary text-sm font-medium px-3 py-1 rounded-full">
                {tech}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
