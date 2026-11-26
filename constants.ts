import type { EducationInfo, ExperienceInfo, Project, SkillCategory } from "./types";

export const PERSONAL_INFO = {
  name: "Goutam Singh",
  title: "DevOps & Cloud Engineering",
  bio: "I build and deploy cloud applications with AWS, Docker, and Kubernetes. My projects focus on self-service infrastructure, automated deployments, and observability.",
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
    skills: ["Grafana", "Prometheus", "Loki", "Tempo", "OpenTelemetry"],
  },
  { title: "Platform Engineering", skills: ["Backstage", "Internal Developer Platforms"] },
  { title: "Operating Systems & Scripting", skills: ["Linux", "Ubuntu", "Bash"] },
  { title: "Networking", skills: ["TCP/IP", "DNS", "Ports", "Subnets"] },
  { title: "Programming", skills: ["Java", "JavaScript", "C", "C++"] },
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
    githubUrl: "https://github.com/Goutam-0810/internal-developer-platform",
    stack: ["AWS", "Kubernetes", "Terraform", "Docker", "GitHub Actions", "Argo CD", "Helm", "Backstage"],
    highlights: [
      "Built a self-service developer platform that automates infrastructure provisioning and application deployment.",
      "Developed reusable Terraform modules for standardized and reproducible AWS infrastructure.",
      "Automated CI/CD pipelines with GitHub Actions and implemented GitOps deployments with Argo CD.",
      "Configured Kubernetes workloads with Helm and integrated Backstage for the service catalog and self-service workflows.",
    ],
  },
  {
    title: "Distributed Observability Platform",
    githubUrl: "https://github.com/Goutam-0810/distributed-observability-platform",
    stack: ["Grafana", "Prometheus", "Loki", "Tempo", "OpenTelemetry", "Docker"],
    highlights: [
      "Built a centralized observability platform for application logs, metrics, and distributed traces.",
      "Integrated Prometheus for metrics, Loki for log aggregation, and Tempo for distributed tracing.",
      "Instrumented distributed applications with OpenTelemetry for end-to-end visibility.",
      "Configured Grafana dashboards and automated alerts for API latency, error rates, service availability, and resource utilization.",
    ],
  },
  {
    title: "PeerLink",
    subtitle: "Automated Cloud File Sharing Platform",
    githubUrl: "https://github.com/Goutam-0810/PeerLink-main",
    stack: ["AWS", "Amazon ECR", "Docker", "GitHub Actions", "Java", "React", "Next.js"],
    highlights: [
      "Built a secure, temporary file-sharing application with unique invite codes and no permanent cloud storage.",
      "Developed the backend with Java sockets and the frontend with React and Next.js.",
      "Containerized the application with Docker, published images to Amazon ECR, and automated AWS deployments with GitHub Actions.",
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
