import { SKILLS } from '../constants';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Skills() {
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();

  return (
    <section id="skills" ref={ref} className="py-20" aria-labelledby="skills-heading">
      <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 id="skills-heading" className="text-4xl md:text-5xl font-bold text-center mb-12 tracking-tight text-text-primary">
          Technical <span className="text-text-accent">Skills</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {SKILLS.map((category) => (
            <article key={category.title} className="bg-card p-6 rounded-lg border border-card-border">
              <h3 className="text-xl font-semibold text-text-primary mb-4">{category.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li key={skill} className="bg-background/60 border border-card-border text-text-secondary px-3 py-1 rounded-full">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
