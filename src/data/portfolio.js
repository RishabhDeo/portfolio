export const profile = {
  name: "Rishabh Deo",
  title: "Cloud & Platform Engineer",
  tagline: "Automating infrastructure. Shipping reliability.",
  bio: "I build and modernize cloud platforms through automation, Infrastructure as Code, and reliable deployment practices. My work includes large-scale migration initiatives, application deployment, cloud security, and platform engineering across both application and data workloads.",
  location: "Hyderabad, India",
  email: "rishabhdeo7@gmail.com",
  github: "https://github.com/RishabhDeo",
  linkedin: "https://www.linkedin.com/in/rishabhdeo/",
};

export const skills = [
  {
    category: "Cloud",
    icon: "☁",
    items: [
      "Microsoft Azure",
      "Azure DevOps",
      "Azure Monitor",
      "Azure Key Vault",
      "Azure App Services",
      "Azure Function Apps",
      "App Configuration",
      "Managed Identity",
      "Logic Apps",
      "Virtual Machines"
    ],
  },
  {
    category: "Containers & Orchestration",
    icon: "⎈",
    items: [
      "Docker",
      "Docker Compose",
      "Kubernetes (Basic)",
      "AKS (Basic)"
    ],
  },
  {
    category: "Infrastructure as Code",
    icon: "{}",
    items: [
      "Bicep",
      "ARM Templates",
      "Terraform (Basic)",
      "Resource Provisioning",
      "Environment Replication"
    ],
  },
  {
    category: "Security & Networking",
    icon: "🔒",
    items: ["Azure Key Vault", "RBAC", "Private Endpoints", "VNet Integration", "Firewalls", "IP Restrictions", "Secure Configuration Management", "Private Endpoints", "VNet Integration", "Firewalls", "IP Restrictions", "DNS Zones"],
  },
  {
    category: "Data Platforms",
    icon: "🗄",
    items: [
      "Azure Databricks",
      "Unity Catalog",
      "Databricks Asset Bundles",
      "Azure Data Factory",
      "Integration Runtimes",
      "Delta Lake",
      "Azure SQL Database",
      "Cosmos DB"
    ],
  },
  {
    category: "CI/CD & Version Control",
    icon: "⚡",
    items: ["GitHub Actions", "Azure Pipelines", "Git", "Azure Repos", "Branching Strategies", "Pull Requests", "Code Reviews"],
  },
  {
    category: "Monitoring & Observability",
    icon: "📊",
    items: ["Azure Monitor", "Log Analytics", "KQL",  "Grafana", "Prometheus", "Alerts", "Dashboards", "Application Insights"],
  },
];

export const projects = [
  {
    id: 1,
    title: "Azure Tenant Migration & Platform Consolidation",
    description:
      "Contributed to a large-scale migration initiative involving 150+ applications as part of an enterprise tenant split. Worked on infrastructure deployment, validation, template remediation, and application stabilization while minimizing downtime during cutover activities.",
    tags: [
      "Azure",
      "Bicep",
      "ARM Templates",
      "Azure DevOps",
      "Infrastructure Migration"
    ],
    highlights: [
      "150+ applications migrated",
      "Infrastructure recreation & validation",
      "Legacy template remediation"
    ],
  },

  {
    id: 2,
    title: "Databricks Unity Catalog Modernization",
    description:
      "Worked on modernizing legacy data platforms by migrating workloads to Unity Catalog–based architectures. Contributed to repository standardization, deployment patterns using Databricks Asset Bundles, governance enablement, and migration of application-centric environments to a centralized platform model.",
    tags: [
      "Azure Databricks",
      "Unity Catalog",
      "Databricks Asset Bundles",
      "Azure Data Factory"
    ],
    highlights: [
      "Unity Catalog migration",
      "Asset Bundle deployments",
      "Repository standardization"
    ],
  },

  {
    id: 3,
    title: "Cloud Platform Standardization & Infrastructure Automation",
    description:
      "Worked on standardizing cloud infrastructure and deployment patterns across application and data platforms by implementing Infrastructure as Code, environment replication, secure networking configurations, and reusable deployment templates.",
    tags: [
      "Bicep",
      "ARM Templates",
      "Azure",
      "Infrastructure as Code",
      "Automation"
    ],
    highlights: [
      "Reusable infrastructure templates",
      "Environment standardization",
      "Secure networking patterns"
    ],
  },
];

export const experience = [
  {
    role: "Cloud Infrastructure Engineer II",
    company: "Deloitte Consulting",
    period: "2023 – Present",
    bullets: [
      "Contributed to large-scale platform modernization initiatives, including migration of 150+ applications across Azure tenants and transition of legacy data platforms to Unity Catalog–based architectures.",
      
      "Designed and maintained CI/CD pipelines for application and data workloads, supporting controlled releases across Development, UAT, and Production environments while improving deployment consistency and reliability.",

      "Worked on deployment workflows for Azure Web Apps, Function Apps, and Logic Apps, handling packaging, configuration management, versioning issues, and post-deployment validation.",

      "Implemented Infrastructure as Code using Bicep and ARM templates while enforcing secure cloud configurations through private endpoints, DNS integration, firewall rules, IP restrictions, and public network access controls.",

      "Worked on Databricks modernization efforts, including repository restructuring, deployment standardization using Databricks Asset Bundles, Unity Catalog governance adoption, and migration to centralized platform architectures.",

      "Built deployment validation mechanisms using Docker-based database verification and SonarQube quality gates to improve release quality and reduce deployment issues.",

      "Developed automation solutions using Azure Function Apps and Integration Runtimes for API-driven workflows, secure connectivity, hybrid data movement, and operational automation."
    ],
  },
];
