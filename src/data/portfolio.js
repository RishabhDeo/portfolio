export const profile = {
  name: "Your Name",
  title: "DevOps & Cloud Engineer",
  tagline: "Automating infrastructure. Shipping reliability.",
  bio: "I design and operate cloud-native infrastructure on Azure — from containerised workloads on Kubernetes to zero-downtime CI/CD pipelines and IaC-driven environments. I care about reproducibility, observability, and keeping toil low.",
  location: "Hyderabad, India",
  email: "you@example.com",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
};

export const skills = [
  {
    category: "Cloud",
    icon: "☁",
    items: ["Azure (AKS, ACI, ACR)", "Azure DevOps", "Azure Monitor", "Azure Key Vault"],
  },
  {
    category: "Containers & Orchestration",
    icon: "⎈",
    items: ["Kubernetes", "Docker", "Helm", "Kustomize"],
  },
  {
    category: "Infrastructure as Code",
    icon: "{}",
    items: ["Terraform", "Bicep", "Ansible", "Azure Blueprints"],
  },
  {
    category: "CI/CD",
    icon: "⚡",
    items: ["GitHub Actions", "Jenkins", "Azure Pipelines", "ArgoCD"],
  },
];

export const projects = [
  {
    id: 1,
    title: "AKS Multi-Tenant Platform",
    description:
      "Designed and deployed a multi-tenant Kubernetes platform on AKS serving 12 product teams. Includes namespace isolation, RBAC, network policies, and centralised logging with Azure Monitor.",
    tags: ["Azure", "Kubernetes", "Terraform", "Helm"],
    highlights: ["99.95% uptime SLA", "12 tenants onboarded", "~40% infra cost reduction"],
    github: "https://github.com/yourusername/aks-platform",
  },
  {
    id: 2,
    title: "GitOps Deployment Pipeline",
    description:
      "Built a fully automated GitOps pipeline using GitHub Actions and ArgoCD. Pull requests trigger build, scan, test, and staged rollout to staging then production — with automatic rollback on failure.",
    tags: ["GitHub Actions", "ArgoCD", "Docker", "Kubernetes"],
    highlights: ["Deployment time: 8min → 90sec", "Zero manual approvals", "Auto-rollback on failure"],
    github: "https://github.com/yourusername/gitops-pipeline",
  },
  {
    id: 3,
    title: "Terraform Azure Landing Zone",
    description:
      "Modular Terraform codebase implementing an Azure Landing Zone with hub-spoke networking, policy-as-code, budgets, and role assignments — fully repeatable across environments.",
    tags: ["Terraform", "Azure", "IaC", "Azure Policy"],
    highlights: ["6 environments provisioned", "Policy drift auto-remediated", "Module-based structure"],
    github: "https://github.com/yourusername/azure-landing-zone",
  },
];

export const experience = [
  {
    role: "Senior DevOps Engineer",
    company: "Your Company",
    period: "2022 – Present",
    bullets: [
      "Lead cloud architecture for Azure-hosted SaaS platform serving 50k+ users",
      "Introduced Terraform modules adopted across 3 teams; reduced provisioning time by 60%",
      "Established incident response runbooks and on-call rotations; MTTR improved by 45%",
    ],
  },
  {
    role: "Cloud Engineer",
    company: "Previous Company",
    period: "2020 – 2022",
    bullets: [
      "Migrated legacy VM workloads to containerised services on AKS",
      "Built Jenkins-based CI/CD pipelines for 8 microservices",
      "Automated cost reporting dashboards with Azure Cost Management APIs",
    ],
  },
];
