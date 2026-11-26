import { EDUCATION, EXPERIENCE, PERSONAL_INFO, PROJECTS, SKILLS } from '../constants';

export default function Resume() {
  return (
    <main className="resume">
      <nav className="resume-actions" aria-label="Résumé actions">
        <a href="./">Back to portfolio</a>
        <button type="button" onClick={() => window.print()}>Print / Save as PDF</button>
      </nav>

      <header className="resume-header">
        <h1>{PERSONAL_INFO.name}</h1>
        <p>{PERSONAL_INFO.title}</p>
        <address>
          <a href={PERSONAL_INFO.phoneHref}>{PERSONAL_INFO.phone}</a>
          <a href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a>
          <span>{PERSONAL_INFO.location}</span>
          <a href={PERSONAL_INFO.github}>GitHub</a>
          <a href={PERSONAL_INFO.linkedin}>LinkedIn</a>
        </address>
      </header>

      <section aria-labelledby="resume-skills">
        <h2 id="resume-skills">Technical Skills</h2>
        {SKILLS.map((category) => (
          <p key={category.title}><strong>{category.title}:</strong> {category.skills.join(', ')}</p>
        ))}
      </section>

      <section aria-labelledby="resume-experience">
        <h2 id="resume-experience">Experience</h2>
        <div className="resume-row">
          <h3>{EXPERIENCE.company}</h3>
          <p>{EXPERIENCE.dates}</p>
        </div>
        <div className="resume-row">
          <p><em>{EXPERIENCE.role}</em></p>
          <p>{EXPERIENCE.location}</p>
        </div>
        <p><em>{EXPERIENCE.stack.join(', ')}</em></p>
        <ul>{EXPERIENCE.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
      </section>

      <section aria-labelledby="resume-projects">
        <h2 id="resume-projects">Projects</h2>
        {PROJECTS.map((project) => (
          <article key={project.githubUrl}>
            <div className="resume-row">
              <h3>{project.title}{project.subtitle && ` – ${project.subtitle}`}</h3>
              <a href={project.githubUrl} aria-label={`${project.title} on GitHub`}>GitHub</a>
            </div>
            <p><em>{project.stack.join(', ')}</em></p>
            <ul>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
          </article>
        ))}
      </section>

      <section aria-labelledby="resume-education">
        <h2 id="resume-education">Education</h2>
        <div className="resume-row">
          <h3>{EDUCATION.university}</h3>
          <p>{EDUCATION.dates}</p>
        </div>
        <div className="resume-row">
          <p>{EDUCATION.degree}</p>
          <p>{EDUCATION.location}</p>
        </div>
        <p><strong>CGPA:</strong> {EDUCATION.cgpa}</p>
      </section>
    </main>
  );
}
