import { EDUCATION } from '../constants';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Education() {
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();

  return (
    <section id="education" ref={ref} className="py-20" aria-labelledby="education-heading">
      <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 id="education-heading" className="text-4xl md:text-5xl font-bold text-center mb-12 tracking-tight text-text-accent">
          Education
        </h2>
        <article className="max-w-3xl mx-auto bg-card rounded-lg p-6 sm:p-8 border border-card-border">
          <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-text-primary">{EDUCATION.university}</h3>
              <p className="text-lg text-text-secondary mt-1">{EDUCATION.degree}</p>
            </div>
            <div className="shrink-0 text-base text-text-secondary sm:text-right">
              <p>{EDUCATION.dates}</p>
              <p>{EDUCATION.location}</p>
            </div>
          </div>
          <p className="mt-4 text-text-secondary"><strong className="text-text-primary">CGPA</strong> {EDUCATION.cgpa}</p>
        </article>
      </div>
    </section>
  );
}
