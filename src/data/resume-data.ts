import type { ResumeData } from "@/lib/types";
import avatar from "./avatar.jpg";

export const RESUME_DATA: ResumeData = {
  name: "Rodrigo Félix",
  location: "Fernão Ferro, Portugal, PT",
  locationLink: "https://www.google.com/maps/place/Fernão Ferro, Portugal",
  about:
    "Computer Science and Engineering graduate currently working as a DevOps Engineer and Scrum Master at Critical TechWorks.",
  summary:
    "Computer Science and Engineering graduate with a strong background in cloud computing (mainly AWS), DevOps and infrastructure as code, plus hands-on backend development in Python, Java (Spring) and Quarkus. I like complex problems, I'm a certified Scrum Master (PSM I) and I act as Scrum Master in my team.",
  avatar,
  siteUrl: "https://cv.rcfelix.pt",
  personalWebsiteUrl: "https://rcfelix.pt",
  contact: {
    email: "me@rcfelix.pt",
    tel: "+351919912074",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/rodrigocfelix",
        icon: "github",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/rodrigocfelix/",
        icon: "linkedin",
      },
    ],
  },
  education: [
    {
      school: "NOVA School of Science and Technology",
      degree: "Master's degree, Computer Science and Engineering",
      start: "2021",
      end: "2023",
    },
    {
      school: "NOVA School of Science and Technology",
      degree: "Bachelor's degree, Computer Science and Engineering",
      start: "2018",
      end: "2021",
    },
  ],
  work: [
    {
      company: "Critical TechWorks",
      link: "https://www.criticaltechworks.com/",
      badges: ["Hybrid"],
      title: "DevOps Engineer & Scrum Master",
      start: "2025",
      end: null,
      description:
        "In my current role, I work on a cloud platform that runs large-scale compute workloads on AWS, contributing to BMW Group's 3D environment simulators. On the infrastructure and DevOps side I manage multi-account, multi-environment deployments with Terraform and GitHub Actions, and I took ownership of the batch compute layer (GPU support, shared compute with per-team cost allocation, zero-downtime releases), secure cross-team data access on S3, and security and vulnerability remediation. I also develop serverless backend services in Python (AWS Lambda, API Gateway), handle releases and environment migrations, onboard new teams, and work with the platform's event-driven orchestration (AWS Step Functions), observability (CloudWatch, Athena, Grafana) and release pipeline. Alongside development, I act as the team's Scrum Master, facilitating the Agile ceremonies.",
    },
    {
      company: "Link Consulting",
      link: "https://linkconsulting.com/",
      badges: ["Remote"],
      title: "Software Engineer",
      start: "2024",
      end: "2025",
      description:
        "In this role, I primarily focused on the DevOps aspect of our project, utilizing mostly ArgoCD and GitHub Actions. I also took ownership of building and maintaining a monitoring stack for our Kubernetes clusters using tools such as Promtail, Loki and Grafana. Additionally, I sometimes contributed to backend development using Java with Spring.",
    },
    {
      company: "Link Consulting",
      link: "https://linkconsulting.com/",
      badges: ["Remote", "Part-time"],
      title: "Consultant",
      start: "2021",
      end: "2024",
      description:
        "During my part-time, I supported the development of cloud-based solutions. I automated infrastructure deployments using Terraform and integrated CI/CD pipelines using GitLab CI/CD. When infrastructure updates were not needed, I focused on backend development with Java (Quarkus).",
    },
    {
      company: "Link Consulting",
      link: "https://linkconsulting.com/",
      badges: ["Remote"],
      title: "Intern",
      start: "April 2021",
      end: "August 2021",
      description:
        "As an intern, I focused on Kubernetes deployments, creating deployment files and configuring Helm charts. I gained exposure to technologies like Kong, Istio, Kafka and Solace and worked closely with senior engineers to support cloud-agnostic initiatives.",
    },
  ],
  certifications: [
    {
      title: "Professional Scrum Master I (PSM I)",
      issuer: "Scrum.org",
      date: "June 2026",
      link: "https://scrum.org/certificates/1327413",
    },
    {
      title: "German A1.1",
      issuer: "International House Porto",
      date: "July 2026",
      link: "https://cv.rcfelix.pt/certificates/german-a1-1.pdf",
    },
  ],
  skills: [
    {
      label: "Cloud",
      skills: [
        "AWS",
        "Lambda",
        "API Gateway",
        "AWS Batch",
        "EC2",
        "ECR",
        "S3",
        "IAM",
        "DynamoDB",
        "Step Functions",
        "EventBridge",
        "Athena",
        "Kubernetes",
      ],
    },
    {
      label: "Infrastructure as Code",
      skills: ["Terraform", "AWS CDK", "Ansible", "Helm", "Kustomize"],
    },
    {
      label: "CI/CD & GitOps",
      skills: [
        "GitHub Actions",
        "GitLab CI/CD",
        "ArgoCD",
        "Docker",
        "Renovate",
        "release-please",
      ],
    },
    {
      label: "Observability",
      skills: ["Grafana", "Loki", "Prometheus", "CloudWatch"],
    },
    {
      label: "Security",
      skills: ["IAM", "Keycloak", "OAuth2 / OIDC", "Wiz", "CodeQL"],
    },
    {
      label: "Backend",
      skills: ["Python", "Go", "Java", "Spring", "Quarkus", "OpenAPI"],
    },
    {
      label: "Ways of Working",
      skills: [
        "Scrum (PSM I)",
        "Agile",
        "Docs-as-code (MkDocs, ADRs)",
        "AI-assisted development",
      ],
    },
  ],
  hobbies: [
    "DIY Electronics",
    "Electrical Installations",
    "Home Automation",
    "Tech",
    "Running",
    "Cycling",
    "Swimming",
    "Handball",
    "Gaming",
    "Simracing",
    "Ski",
    "Snowboard",
  ],
  projects: [],
};

export const SECTION_TITLES = {
  summary: "About",
  work: "Work Experience",
  education: "Education",
  certifications: "Certifications",
  skills: "Skills",
  hobbies: "Hobbies & Interests",
  projects: "Side projects",
} satisfies Partial<Record<keyof ResumeData, string>>;
