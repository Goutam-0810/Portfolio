import type { EducationInfo, ExperienceInfo, Project, SkillCategory } from "./types";

export const PERSONAL_INFO = {
  name: "Goutam Singh",
  title: "DevOps & Cloud Engineer | Platform Engineering",
  bio: "I focus on building reliable cloud infrastructure, automating delivery pipelines, and operating containerized workloads. My work spans AWS, Kubernetes, Terraform, CI/CD, and observability, with Java backend development as an additional skill.",
  email: "goutamrajput555@gmail.com",
  phone: "+91 8708481317",
  phoneHref: "tel:+918708481317",
  location: "Fazilka, Punjab, India",
  github: "https://github.com/Goutam-0810",
  linkedin: "https://www.linkedin.com/in/singh-goutam/",
};

export const SKILLS: SkillCategory[] = [
  {
    title: "Cloud Computing",
    skills: [
      "AWS", "EC2", "ECR", "RDS", "EBS", "IAM", "Lambda", "API Gateway",
      "SES", "SNS", "Elastic Beanstalk",
    ],
  },
  { title: "Containerization & Orchestration", skills: ["Docker", "Kubernetes", "Helm"] },
  { title: "Infrastructure as Code (IaC)", skills: ["Terraform", "AWS CloudFormation"] },
  { title: "CI/CD & GitOps", skills: ["GitHub Actions", "Argo CD", "Git", "GitHub"] },
  {
    title: "Monitoring & Observability",
    skills: ["Grafana", "Prometheus", "Loki", "Tempo", "OpenTelemetry", "Alertmanager"],
  },
  { title: "Platform Engineering", skills: ["Backstage", "Internal Developer Platforms"] },
  { title: "Operating Systems & Scripting", skills: ["Linux", "Ubuntu", "Bash"] },
  { title: "Networking", skills: ["TCP/IP", "DNS", "Ports", "Subnets"] },
  { title: "Programming & Languages", skills: ["Python", "Java", "JavaScript", "C", "C++"] },
  { title: "Databases", skills: ["MySQL", "PostgreSQL", "MongoDB"] },
];

export const EXPERIENCE: ExperienceInfo = {
  company: "Pisoft Informatics Ltd.",
  role: "DevOps Intern",
  dates: "Jan 2026 – Jun 2026",
  location: "Mohali, Punjab, India",
  stack: ["AWS", "Docker", "Linux", "Bash", "Git"],
  highlights: [
    "Containerized applications with Docker and deployed them on AWS EC2 instances.",
    "Configured Amazon RDS databases and managed EBS volumes for persistent application storage.",
    "Automated system administration and deployment workflows with Bash scripts.",
    "Administered Linux systems and configured and maintained applications.",
    "Applied networking concepts including TCP/IP, DNS, ports, and subnets.",
    "Managed source code and collaborated with teammates using Git and GitHub.",
  ],
};

export const PROJECTS: Project[] = [
  {
    title: "Internal Developer Platform (IDP)",
    subtitle: "Self-service infrastructure and Kubernetes platform",
    githubUrl: "https://github.com/Goutam-0810/internal-developer-platform",
    stack: ["AWS", "Kubernetes", "Terraform", "Docker", "GitHub Actions", "Argo CD", "Helm", "Backstage"],
    highlights: [
      "Building a self-service developer platform to standardize infrastructure provisioning and application delivery.",
      "Using reusable Terraform modules to provision consistent AWS infrastructure.",
      "Automating CI/CD with GitHub Actions and GitOps-based deployments with Argo CD.",
      "Managing Kubernetes workloads with Helm and using Backstage as the developer portal and service catalog.",
    ],
  },
  {
    title: "Distributed Observability Platform",
    subtitle: "Metrics, logs, traces, and alerting in one stack",
    githubUrl: "https://github.com/Goutam-0810/distributed-observability-platform",
    stack: ["Prometheus", "Grafana", "Loki", "Tempo", "OpenTelemetry", "Docker", "Alertmanager"],
    highlights: [
      "Building a centralized observability stack for application metrics, logs, and distributed traces.",
      "Collecting metrics with Prometheus, aggregating logs with Loki, and tracing requests with Tempo.",
      "Instrumenting services with OpenTelemetry to improve end-to-end visibility.",
      "Creating Grafana dashboards and alerting around latency, errors, availability, and resource usage.",
    ],
  },
  {
    title: "PeerLink",
    subtitle: "Containerized cloud file-sharing application",
    githubUrl: "https://github.com/Goutam-0810/PeerLink-main",
    stack: ["AWS", "Amazon ECR", "Docker", "GitHub Actions", "Linux", "Java", "Next.js"],
    highlights: [
      "Developed a temporary peer-to-peer file-sharing application using unique invite codes.",
      "Containerized the application with Docker and published images to Amazon ECR.",
      "Automated build and deployment workflows using GitHub Actions, with Java backend development supporting the application.",
    ],
  },
  {
    title: "Digital Banking System – Microservices",
    subtitle: "Event-driven banking backend with account, transaction, payment, and fraud workflows",
    githubUrl: "https://github.com/Goutam-0810/Banking-System-Checking",
    stack: ["Java 17", "Spring Boot", "Spring Cloud Gateway", "Apache Kafka", "Redis", "MySQL", "Docker", "Docker Compose", "Maven", "Razorpay"],
    highlights: [
      "Designed a backend-only banking system as six independent Spring Boot services, separating account, transaction, payment, fraud detection, notification, and API gateway responsibilities.",
      "Implemented account creation and balance operations, money-transfer workflows, OTP verification, and compensating refunds.",
      "Used Kafka events to coordinate asynchronous transaction, fraud-check, and notification workflows, with Redis supporting rate limiting, fraud signals, and short-lived OTP storage.",
      "Persisted account, transaction, and payment data in MySQL and containerized the services and supporting infrastructure with Docker Compose.",
      "Integrated Razorpay order creation and webhook handling; valid test credentials are required for payment operations.",
      "Built as a local learning/demo project: notifications are written to application logs, and additional security and production-readiness work is still required.",
    ],
  },
];

export const EDUCATION: EducationInfo = {
  university: "I.K. Gujral Punjab Technical University",
  location: "Kapurthala, Punjab",
  degree: "B.Tech in Computer Science and Engineering",
  dates: "2022 – Jun 2026",
  cgpa: "7.75/10",
};
