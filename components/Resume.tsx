import { PERSONAL_INFO } from '../constants';

const skills = [
  ['Programming', 'Java, C, C++, JavaScript, HTML, CSS, Python (Basic)'],
  ['Java', 'Core Java, Java 8, Java 17, Java 21, OOP, Collections, Streams, JDBC, Servlets, JSP, MVC'],
  ['Backend & Frameworks', 'Spring Core, Spring Boot, Spring MVC, Spring Cloud Gateway, RESTful APIs, Microservices, Spring Data JPA, JPA, Hibernate, DTOs, Entity Mapping'],
  ['Security & API Development', 'Spring Security, JWT Authentication, Bean Validation, Global Exception Handling, Pagination & Sorting, Swagger/OpenAPI'],
  ['Databases & Messaging', 'MySQL, MongoDB, PostgreSQL, Redis, Kafka'],
  ['Testing & Quality', 'JUnit, Postman, API Testing, Unit Testing'],
  ['DevOps & Infrastructure', 'Linux, Ubuntu, Docker, Docker Compose, Kubernetes, Terraform, Bash scripting, TCP/IP, DNS'],
  ['Monitoring & Platform', 'Grafana, Prometheus, Loki, Tempo, OpenTelemetry, Backstage'],
  ['Version Control & CI/CD', 'Git, GitHub, GitHub Actions, Argo CD, CI/CD'],
  ['Build Tools & Integrations', 'Maven, Razorpay'],
  ['Cloud', 'AWS (EC2, ECR, RDS, EBS, Elastic Beanstalk, CloudFormation, IAM, Lambda, API Gateway, SES, SNS)'],
  ['Frontend', 'React.js, Next.js'],
];

const projects = [
  {
    title: 'Distributed Observability Platform',
    stack: 'Grafana, Prometheus, Loki, Tempo, OpenTelemetry, Docker',
    url: 'https://github.com/Goutam-0810/distributed-observability-platform',
    bullets: [
      'Built centralized monitoring for application metrics, logs, and distributed traces using Prometheus, Loki, Tempo, and OpenTelemetry.',
      'Created Grafana dashboards and alerting views for latency, errors, service availability, and resource utilization.',
    ],
  },
  {
    title: 'PeerLink – Automated Cloud File Sharing Platform',
    stack: 'AWS, Amazon ECR, Docker, GitHub Actions, Java, React, Next.js',
    url: 'https://github.com/Goutam-0810/PeerLink-main',
    bullets: [
      'Developed temporary file sharing through unique invite codes, using Java socket programming on the backend and React/Next.js on the frontend.',
      'Containerized the application, published images to Amazon ECR, and automated build/deployment workflows with GitHub Actions.',
    ],
  },
  {
    title: 'Digital Banking System – Microservices',
    stack: 'Java 17, Spring Boot, Spring Cloud Gateway, Kafka, Redis, MySQL, Docker Compose, Maven, Razorpay',
    url: 'https://github.com/Goutam-0810/Banking-System-Checking',
    bullets: [
      'Developed six Spring Boot services for accounts, transactions, payments, fraud detection, notifications, and API routing.',
      'Implemented account and transfer workflows with OTP verification and compensating refunds; used Kafka for asynchronous events and Redis for rate limiting, fraud signals, and OTP storage.',
      'Stored account, transaction, and payment data in MySQL; orchestrated services with Docker Compose and integrated Razorpay order creation and webhook handling.',
    ],
  },
];

export default function Resume() {
  return (
    <main className="resume">
      <nav className="resume-actions" aria-label="Résumé actions">
        <a href="./">Back to portfolio</a>
        <button type="button" onClick={() => window.print()}>Print / Save as PDF</button>
      </nav>

      <header className="resume-header">
        <h1>{PERSONAL_INFO.name}</h1>
        <p>Aspiring DevOps &amp; Cloud Engineer</p>
        <address>
          <a href={PERSONAL_INFO.phoneHref}>{PERSONAL_INFO.phone}</a>
          <a href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a>
          <span>Fazilka, Punjab, India</span>
          <a href={PERSONAL_INFO.github}>GitHub</a>
        </address>
      </header>

      <section aria-labelledby="resume-summary">
        <h2 id="resume-summary">Summary</h2>
        <p>
          Aspiring DevOps &amp; Cloud Engineer with hands-on experience in AWS, Linux, Docker, CI/CD,
          infrastructure automation, and observability. Skilled in building and deploying
          containerized applications using Terraform, Kubernetes, GitHub Actions, Prometheus, and
          Grafana. Also familiar with Java and Spring Boot, with practical exposure to REST-based
          microservices and backend service integration. Interested in building reliable, scalable,
          and automated cloud-native systems.
        </p>
      </section>

      <section aria-labelledby="resume-experience">
        <h2 id="resume-experience">Experience</h2>
        <div className="resume-row">
          <h3>Pisoft Informatics Ltd.</h3>
          <p>Jan 2026 – Jun 2026</p>
        </div>
        <div className="resume-row">
          <p><em>DevOps Intern</em></p>
          <p>S.A.S. Nagar (Mohali), Punjab</p>
        </div>
        <p><strong>Tools:</strong> Docker, EC2, RDS, EBS, Bash, Linux</p>
        <ul>
          <li>Built Docker containers for applications and deployed and managed them on AWS EC2.</li>
          <li>Set up Amazon RDS databases to serve as application backends.</li>
          <li>Wrote Bash scripts to automate system and deployment tasks.</li>
          <li>Used Git and GitHub for version control and team collaboration.</li>
          <li>Handled Linux system administration tasks and attached and managed EBS volumes for persistent storage on EC2 instances.</li>
          <li>Applied networking concepts including TCP/IP, DNS, ports and subnets.</li>
        </ul>
      </section>

      <section aria-labelledby="resume-projects">
        <h2 id="resume-projects">Projects</h2>
        {projects.map((project) => (
          <article key={project.title}>
            <div className="resume-row">
              <h3>{project.title}</h3>
              <a href={project.url} aria-label={`${project.title} on GitHub`}>GitHub</a>
            </div>
            <p><em>{project.stack}</em></p>
            <ul>{project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
          </article>
        ))}
      </section>

      <section aria-labelledby="resume-skills">
        <h2 id="resume-skills">Technical Skills</h2>
        {skills.map(([category, values]) => (
          <p key={category}><strong>{category}:</strong> {values}</p>
        ))}
      </section>

      <section aria-labelledby="resume-education">
        <h2 id="resume-education">Education</h2>
        <div className="resume-row">
          <h3>I.K. Gujral Punjab Technical University</h3>
          <p>2022 – June 2026</p>
        </div>
        <div className="resume-row">
          <p>Bachelor of Technology, Computer Science and Engineering | CGPA: 7.75</p>
          <p>Kapurthala</p>
        </div>
        <p><strong>Relevant Coursework:</strong> Programming Languages, Database Management Systems, Software Engineering, OOPS, Computer Networks</p>
      </section>

      <section aria-labelledby="resume-languages">
        <h2 id="resume-languages">Languages</h2>
        <p>English, Hindi, Punjabi (all advanced)</p>
      </section>
    </main>
  );
}
