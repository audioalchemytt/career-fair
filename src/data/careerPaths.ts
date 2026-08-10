import { CareerPath } from '../types/game';

export const CAREER_PATHS: Record<string, CareerPath> = {
  'azure-admin': {
    id: 'azure-admin',
    title: 'Azure Cloud Administrator',
    category: 'Cloud',
    gemType: 'ruby',
    gemColor: '#ef4444',
    summary: 'Cloud Administrators manage, monitor, and configure Microsoft Azure virtual networks, storage, compute, and identity resources.',
    salaryRange: '$95,000 - $145,000 / year',
    industryDemand: 'Very High',
    keySkills: ['Azure Portal & CLI', 'Virtual Networks & Subnets', 'Identity & Access (Entra ID)', 'Cost Management', 'Resource Monitoring'],
    msLearnUrl: 'https://learn.microsoft.com/en-us/training/career-paths/azure-administrator',
    educationalPathway: [
      {
        stepNumber: 1,
        title: 'Azure Cloud Fundamentals',
        description: 'Understand cloud concepts, core Azure services, cloud governance, and security fundamentals.',
        duration: '2 - 3 Weeks',
        recommendedModules: ['Azure Fundamentals (AZ-900)', 'Describe Azure Architecture and Services']
      },
      {
        stepNumber: 2,
        title: 'Identity & Resource Governance',
        description: 'Configure Microsoft Entra ID (Azure AD), user roles (RBAC), subscription management, and resource policies.',
        duration: '3 - 4 Weeks',
        recommendedModules: ['Manage Azure Identities and Governance', 'Implement Role-Based Access Control']
      },
      {
        stepNumber: 3,
        title: 'Virtual Networks & Hybrid Infrastructure',
        description: 'Deploy Virtual Machines, configure Virtual Networks, load balancers, VPN gateways, and backup solutions.',
        duration: '4 - 6 Weeks',
        recommendedModules: ['Configure and Manage Virtual Networks', 'Administer Infrastructure in Azure']
      }
    ],
    certifications: [
      {
        code: 'AZ-900',
        name: 'Microsoft Certified: Azure Fundamentals',
        level: 'Fundamentals',
        url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/'
      },
      {
        code: 'AZ-104',
        name: 'Microsoft Certified: Azure Administrator Associate',
        level: 'Associate',
        url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/'
      },
      {
        code: 'N10-008',
        name: 'CompTIA Network+',
        level: 'Fundamentals',
        url: 'https://www.comptia.org/certifications/network'
      },
      {
        code: 'CV0-003',
        name: 'CompTIA Cloud+',
        level: 'Associate',
        url: 'https://www.comptia.org/certifications/cloud'
      }
    ],
    handsOnProjects: [
      'Deploy a secure multi-region Virtual Network with peering and Network Security Groups.',
      'Configure auto-scaling Virtual Machine Scale Sets behind an Azure Load Balancer.'
    ],
    quiz: {
      question: 'Which Azure service provides cloud identity and access management for enterprise users?',
      options: ['Azure Blob Storage', 'Microsoft Entra ID (Azure AD)', 'Azure Functions', 'Azure ExpressRoute'],
      correctIndex: 1,
      explanation: 'Microsoft Entra ID (formerly Azure Active Directory) is Microsoft’s cloud-based identity and access management service.'
    }
  },

  'ai-engineer': {
    id: 'ai-engineer',
    title: 'Azure AI Engineer',
    category: 'AI & Data',
    gemType: 'sapphire',
    gemColor: '#3b82f6',
    summary: 'AI Engineers design, integrate, and deploy AI solutions using Azure OpenAI, Cognitive Services, Machine Learning models, and conversational bots.',
    salaryRange: '$115,000 - $175,000 / year',
    industryDemand: 'Extremely High',
    keySkills: ['Azure OpenAI API', 'Prompt Engineering', 'Computer Vision & Speech', 'Semantic Kernel & RAG', 'Vector Search & AI Search'],
    msLearnUrl: 'https://learn.microsoft.com/en-us/training/career-paths/ai-engineer',
    educationalPathway: [
      {
        stepNumber: 1,
        title: 'AI Concepts & Machine Learning Basics',
        description: 'Learn foundational AI techniques, computer vision, natural language processing, and ethical AI principles.',
        duration: '2 - 3 Weeks',
        recommendedModules: ['Microsoft Azure AI Fundamentals (AI-900)', 'Explore Generative AI']
      },
      {
        stepNumber: 2,
        title: 'Azure AI Services & Generative AI',
        description: 'Implement Azure AI Speech, Vision, Language, and Azure OpenAI Service models into software applications.',
        duration: '4 - 5 Weeks',
        recommendedModules: ['Develop AI Solutions with Azure AI Services', 'Apply Prompt Engineering with Azure OpenAI']
      },
      {
        stepNumber: 3,
        title: 'RAG Architecture & Agentic Workflows',
        description: 'Build Retrieval-Augmented Generation (RAG) apps using Azure AI Search, vector databases, and Semantic Kernel framework.',
        duration: '5 - 6 Weeks',
        recommendedModules: ['Implement Knowledge Mining with Azure AI Search', 'Build Intelligent Agents']
      }
    ],
    certifications: [
      {
        code: 'AI-900',
        name: 'Microsoft Certified: Azure AI Fundamentals',
        level: 'Fundamentals',
        url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-fundamentals/'
      },
      {
        code: 'AI-102',
        name: 'Microsoft Certified: Azure AI Engineer Associate',
        level: 'Associate',
        url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer/'
      }
    ],
    handsOnProjects: [
      'Build a RAG Chatbot using Azure OpenAI, Azure AI Search, and PDF document indexing.',
      'Create an automated visual quality control app using Azure Custom Vision API.'
    ],
    quiz: {
      question: 'What design pattern combines LLMs with external enterprise data retrieval to provide accurate context-aware responses?',
      options: ['MVC Architecture', 'Retrieval-Augmented Generation (RAG)', 'Monolithic Rendering', 'Circuit Breaker Pattern'],
      correctIndex: 1,
      explanation: 'Retrieval-Augmented Generation (RAG) grounds Large Language Models with external documents and vector database search results.'
    }
  },

  'cybersecurity-analyst': {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Operations Analyst',
    category: 'Security',
    gemType: 'emerald',
    gemColor: '#10b981',
    summary: 'Security Analysts investigate, mitigate, and hunt for cyber threats across enterprise networks using Microsoft Sentinel, Defender XDR, and SIEM/SOAR platforms.',
    salaryRange: '$90,000 - $140,000 / year',
    industryDemand: 'Extremely High',
    keySkills: ['Kusto Query Language (KQL)', 'Microsoft Sentinel SIEM', 'Defender for Endpoint', 'Incident Response', 'Threat Hunting'],
    msLearnUrl: 'https://learn.microsoft.com/en-us/training/career-paths/security-analyst',
    educationalPathway: [
      {
        stepNumber: 1,
        title: 'Security, Compliance & Identity Basics',
        description: 'Understand Zero Trust architecture, threat vectors, encryption, and Microsoft security concepts.',
        duration: '2 - 3 Weeks',
        recommendedModules: ['Microsoft Security Fundamentals (SC-900)', 'Zero Trust Principles']
      },
      {
        stepNumber: 2,
        title: 'KQL & Threat Detection with Sentinel',
        description: 'Master Kusto Query Language (KQL) to query logs, write analytics rules, and configure Microsoft Sentinel SIEM.',
        duration: '4 - 5 Weeks',
        recommendedModules: ['Mitigate Threats using Microsoft Sentinel', 'Write KQL Queries for Security']
      },
      {
        stepNumber: 3,
        title: 'Incident Response & Defender XDR',
        description: 'Investigate endpoint attacks, cloud security posture (Defender for Cloud), and execute automated playbook responses.',
        duration: '4 - 6 Weeks',
        recommendedModules: ['Mitigate Threats using Microsoft Defender XDR', 'Incident Response Playbooks']
      }
    ],
    certifications: [
      {
        code: 'SC-900',
        name: 'Microsoft Certified: Security, Compliance, and Identity Fundamentals',
        level: 'Fundamentals',
        url: 'https://learn.microsoft.com/en-us/credentials/certifications/security-compliance-and-identity-fundamentals/'
      },
      {
        code: 'SC-200',
        name: 'Microsoft Certified: Security Operations Analyst Associate',
        level: 'Associate',
        url: 'https://learn.microsoft.com/en-us/credentials/certifications/security-operations-analyst/'
      },
      {
        code: 'SY0-701',
        name: 'CompTIA Security+',
        level: 'Associate',
        url: 'https://www.comptia.org/certifications/security'
      },
      {
        code: 'CS0-003',
        name: 'CompTIA CySA+',
        level: 'Intermediate',
        url: 'https://www.comptia.org/certifications/cybersecurity-analyst'
      },
      {
        code: 'PT0-002',
        name: 'CompTIA PenTest+',
        level: 'Intermediate',
        url: 'https://www.comptia.org/certifications/pentest'
      }
    ],
    handsOnProjects: [
      'Set up a honeypot in Azure and capture live brute-force attack logs in Microsoft Sentinel using KQL queries.',
      'Automate incident remediation playbooks using Logic Apps and Defender XDR.'
    ],
    quiz: {
      question: 'Which query language is used in Microsoft Sentinel and Azure Monitor to search and analyze telemetry data?',
      options: ['SQL', 'Kusto Query Language (KQL)', 'GraphQL', 'Bash Scripting'],
      correctIndex: 1,
      explanation: 'Kusto Query Language (KQL) is a fast, expressive query language designed specifically for big data and log analytics in Azure.'
    }
  },

  'data-engineer': {
    id: 'data-engineer',
    title: 'Azure Data Engineer',
    category: 'AI & Data',
    gemType: 'topaz',
    gemColor: '#f59e0b',
    summary: 'Data Engineers build scalable data pipelines, enterprise data lakes, and real-time streaming analytics using Microsoft Fabric, Azure Databricks, and Synapse.',
    salaryRange: '$105,000 - $160,000 / year',
    industryDemand: 'Very High',
    keySkills: ['Microsoft Fabric & OneLake', 'PySpark & SQL', 'Delta Lake Architecture', 'ETL/ELT Data Pipelines', 'Data Warehousing'],
    msLearnUrl: 'https://learn.microsoft.com/en-us/training/career-paths/data-engineer',
    educationalPathway: [
      {
        stepNumber: 1,
        title: 'Data Fundamentals & Relational Storage',
        description: 'Learn data warehousing, relational/non-relational storage types, SQL, and data architecture.',
        duration: '2 - 3 Weeks',
        recommendedModules: ['Microsoft Azure Data Fundamentals (DP-900)', 'Relational Data Concepts']
      },
      {
        stepNumber: 2,
        title: 'Microsoft Fabric & OneLake',
        description: 'Ingest and transform data with Lakehouses, Dataflows Gen2, and Data Factory in Microsoft Fabric.',
        duration: '4 - 5 Weeks',
        recommendedModules: ['Get Started with Microsoft Fabric', 'Implement Lakehouse Data Lakes']
      },
      {
        stepNumber: 3,
        title: 'PySpark & Delta Lake Transformations',
        description: 'Process batch and streaming datasets using Apache Spark, Delta Lake ACID transactions, and automated pipelines.',
        duration: '5 - 6 Weeks',
        recommendedModules: ['Transform Data with Spark in Microsoft Fabric', 'Optimize Query Performance']
      }
    ],
    certifications: [
      {
        code: 'DP-900',
        name: 'Microsoft Certified: Azure Data Fundamentals',
        level: 'Fundamentals',
        url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-data-fundamentals/'
      },
      {
        code: 'DP-600',
        name: 'Microsoft Certified: Fabric Analytics Engineer Associate',
        level: 'Associate',
        url: 'https://learn.microsoft.com/en-us/credentials/certifications/fabric-analytics-engineer-associate/'
      },
      {
        code: 'DA0-001',
        name: 'CompTIA Data+',
        level: 'Fundamentals',
        url: 'https://www.comptia.org/certifications/data'
      }
    ],
    handsOnProjects: [
      'Build an end-to-end ELT pipeline in Microsoft Fabric from HTTP APIs to a Delta Lake table with DirectLake reporting.',
      'Set up a real-time IoT event stream ingestion pipeline using Azure Event Hubs and Spark Streaming.'
    ],
    quiz: {
      question: 'In Microsoft Fabric, what is the unified SaaS data lake format that stores data once for all engines?',
      options: ['CSV File', 'OneLake (Delta Parquet)', 'Access MDB', 'Raw Text File'],
      correctIndex: 1,
      explanation: 'OneLake acts as the OneDrive for data in Microsoft Fabric, storing datasets in open Delta Parquet format accessible by SQL, Spark, and Power BI.'
    }
  },

  'devops-engineer': {
    id: 'devops-engineer',
    title: 'Azure DevOps Engineer',
    category: 'Infrastructure',
    gemType: 'amethyst',
    gemColor: '#8b5cf6',
    summary: 'DevOps Engineers combine people, process, and technology to continuously deliver value through CI/CD pipelines, Infrastructure as Code, and automated testing.',
    salaryRange: '$110,000 - $165,000 / year',
    industryDemand: 'Very High',
    keySkills: ['GitHub Actions / Azure Pipelines', 'Bicep & Terraform (IaC)', 'Docker & Kubernetes (AKS)', 'Git Version Control', 'Site Reliability Engineering (SRE)'],
    msLearnUrl: 'https://learn.microsoft.com/en-us/training/career-paths/devops-engineer',
    educationalPathway: [
      {
        stepNumber: 1,
        title: 'Git Version Control & Agile Methodologies',
        description: 'Master branching strategies, pull request code reviews, issue tracking, and collaborative workflow management.',
        duration: '2 - 3 Weeks',
        recommendedModules: ['Git for Software Development', 'Agile Planning with GitHub Boards']
      },
      {
        stepNumber: 2,
        title: 'Infrastructure as Code (IaC) with Bicep',
        description: 'Automate cloud infrastructure provisioning using declarative Bicep/Terraform templates and version control.',
        duration: '4 - 5 Weeks',
        recommendedModules: ['Deploy Cloud Resources with Bicep', 'Terraform on Azure']
      },
      {
        stepNumber: 3,
        title: 'CI/CD Pipelines & Container Orchestration',
        description: 'Build automated continuous integration and release pipelines targeting Azure Kubernetes Service (AKS) and Container Apps.',
        duration: '5 - 6 Weeks',
        recommendedModules: ['Build CI/CD with GitHub Actions', 'Deploy Applications to Azure Kubernetes Service']
      }
    ],
    certifications: [
      {
        code: 'AZ-400',
        name: 'Microsoft Certified: DevOps Engineer Expert',
        level: 'Expert',
        url: 'https://learn.microsoft.com/en-us/credentials/certifications/devops-engineer/'
      }
    ],
    handsOnProjects: [
      'Build a automated GitHub Actions workflow that runs unit tests, builds a Docker image, pushes to Azure Container Registry, and deploys to AKS.',
      'Write modular Bicep templates to provision a secure 3-tier cloud web application with automated parameter validation.'
    ],
    quiz: {
      question: 'Which domain-specific language (DSL) is native to Azure for declaring and provisioning cloud resources declaratively?',
      options: ['Bicep', 'Python', 'Java', 'HTML5'],
      correctIndex: 0,
      explanation: 'Bicep is Microsoft’s transparent syntax layer over Azure Resource Manager (ARM) templates, making IaC cleaner and simpler.'
    }
  },

  'solutions-architect': {
    id: 'solutions-architect',
    title: 'Azure Solutions Architect',
    category: 'Architecture',
    gemType: 'diamond',
    gemColor: '#06b6d4',
    summary: 'Solutions Architects design resilient, scalable, enterprise-grade cloud solutions covering compute, network, storage, security, and high availability.',
    salaryRange: '$135,000 - $200,000 / year',
    industryDemand: 'Extremely High',
    keySkills: ['Well-Architected Framework', 'Cloud Security & Identity', 'Disaster Recovery & HA', 'Cost Optimization', 'Microservices Architecture'],
    msLearnUrl: 'https://learn.microsoft.com/en-us/training/career-paths/solutions-architect',
    educationalPathway: [
      {
        stepNumber: 1,
        title: 'Cloud Architecture Patterns',
        description: 'Learn cloud design patterns including CQRS, Event-Driven Architecture, Microservices, and Circuit Breakers.',
        duration: '3 - 4 Weeks',
        recommendedModules: ['Microsoft Azure Well-Architected Framework', 'Architectural Patterns']
      },
      {
        stepNumber: 2,
        title: 'Security, Business Continuity & High Availability',
        description: 'Design multi-region failover, backup, disaster recovery, data encryption, and network perimeter protection.',
        duration: '5 - 6 Weeks',
        recommendedModules: ['Design Infrastructure Solutions', 'Design Business Continuity Strategy']
      },
      {
        stepNumber: 3,
        title: 'Enterprise Migration & Modernization',
        description: 'Architect legacy cloud migrations, hybrid cloud connectivity (Azure Arc), and cost optimization governance.',
        duration: '5 - 6 Weeks',
        recommendedModules: ['Architect Migration to Azure', 'Governance and Compliance at Scale']
      }
    ],
    certifications: [
      {
        code: 'AZ-305',
        name: 'Microsoft Certified: Azure Solutions Architect Expert',
        level: 'Expert',
        url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-solutions-architect/'
      }
    ],
    handsOnProjects: [
      'Design a global multi-region active-passive web application architecture using Azure Front Door, SQL Failover Groups, and Traffic Manager.',
      'Conduct a Well-Architected Assessment for a high-volume e-commerce application.'
    ],
    quiz: {
      question: 'Which pillar of the Microsoft Azure Well-Architected Framework focuses on matching system demand with optimal cloud spend?',
      options: ['Operational Excellence', 'Cost Optimization', 'Reliability', 'Performance Efficiency'],
      correctIndex: 1,
      explanation: 'Cost Optimization focuses on managing costs to maximize the value delivered while avoiding unnecessary cloud expenditures.'
    }
  },

  'software-developer': {
    id: 'software-developer',
    title: 'Cloud Software Developer (.NET / React)',
    category: 'Software Dev',
    gemType: 'ruby',
    gemColor: '#ec4899',
    summary: 'Software Developers write cloud-native applications, web services, RESTful APIs, and frontend interfaces using C#, .NET, TypeScript, and Azure Developer CLI.',
    salaryRange: '$90,000 - $150,000 / year',
    industryDemand: 'Very High',
    keySkills: ['C# / .NET Core', 'TypeScript & React', 'RESTful APIs & gRPC', 'Azure App Service & Functions', 'Database Integration (EF Core / Cosmos DB)'],
    msLearnUrl: 'https://learn.microsoft.com/en-us/training/career-paths/azure-developer',
    educationalPathway: [
      {
        stepNumber: 1,
        title: 'C#, .NET & Web Fundamentals',
        description: 'Master Object-Oriented Programming in C#, ASP.NET Core web APIs, HTML/CSS, and TypeScript essentials.',
        duration: '3 - 4 Weeks',
        recommendedModules: ['Take your first steps with C#', 'Build Web APIs with ASP.NET Core']
      },
      {
        stepNumber: 2,
        title: 'Cloud Integration & Serverless Functions',
        description: 'Build serverless microservices with Azure Functions, Azure Cosmos DB, Event Grid, and Blob Storage.',
        duration: '4 - 5 Weeks',
        recommendedModules: ['Develop Serverless Applications', 'Work with Azure Cosmos DB']
      },
      {
        stepNumber: 3,
        title: 'Authentication & Cloud Security for Developers',
        description: 'Secure apps with Managed Identities, Azure Key Vault, MSAL authentication, and OpenAPI documentation.',
        duration: '4 - 5 Weeks',
        recommendedModules: ['Implement Secure Cloud Solutions', 'Microsoft identity platform for developers']
      }
    ],
    certifications: [
      {
        code: 'AZ-204',
        name: 'Microsoft Certified: Azure Developer Associate',
        level: 'Associate',
        url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-developer/'
      }
    ],
    handsOnProjects: [
      'Build a full-stack React + ASP.NET Core Web API application deployed via Azure Developer CLI (`azd up`).',
      'Create an event-driven serverless image processing app using Azure Event Grid and Azure Blob Storage triggers.'
    ],
    quiz: {
      question: 'Which Azure feature allows cloud compute services to authenticate securely to Key Vault without storing secrets in code?',
      options: ['Hardcoded Connection Strings', 'Managed Identities for Azure Resources', 'Plaintext API Keys', 'Cookies'],
      correctIndex: 1,
      explanation: 'Managed Identities provide an automatically managed identity in Microsoft Entra ID for applications to use when connecting to resources supporting Entra authentication.'
    }
  },

  'power-platform-dev': {
    id: 'power-platform-dev',
    title: 'Power Platform Developer',
    category: 'Software Dev',
    gemType: 'topaz',
    gemColor: '#eab308',
    summary: 'Power Platform Developers create low-code canvas/model-driven apps, complex business automation workflows with Power Automate, and custom PCF components.',
    salaryRange: '$85,000 - $135,000 / year',
    industryDemand: 'High',
    keySkills: ['Power Apps & Dataverse', 'Power Automate Flow', 'Power FX Scripting', 'Power Component Framework (PCF)', 'Custom API Connectors'],
    msLearnUrl: 'https://learn.microsoft.com/en-us/training/career-paths/power-platform-developer',
    educationalPathway: [
      {
        stepNumber: 1,
        title: 'Power Platform & Dataverse Essentials',
        description: 'Learn Dataverse data modeling, security roles, canvas app layout, and Power FX formulas.',
        duration: '2 - 3 Weeks',
        recommendedModules: ['Microsoft Power Platform Fundamentals (PL-900)', 'Work with Dataverse']
      },
      {
        stepNumber: 2,
        title: 'Automation & Business Logic',
        description: 'Construct multi-step automated workflows in Power Automate, business process flows, and custom connectors.',
        duration: '3 - 4 Weeks',
        recommendedModules: ['Build Automated Workflows with Power Automate', 'Create Custom Connectors']
      },
      {
        stepNumber: 3,
        title: 'Pro-Code Extension & PCF Components',
        description: 'Extend Power Apps using TypeScript, React, and Power Apps Component Framework (PCF) custom controls.',
        duration: '4 - 5 Weeks',
        recommendedModules: ['Use PCF to create components', 'Extend Power Platform with Azure']
      }
    ],
    certifications: [
      {
        code: 'PL-900',
        name: 'Microsoft Power Platform Fundamentals',
        level: 'Fundamentals',
        url: 'https://learn.microsoft.com/en-us/credentials/certifications/power-platform-fundamentals/'
      },
      {
        code: 'PL-400',
        name: 'Microsoft Certified: Power Platform Developer Associate',
        level: 'Associate',
        url: 'https://learn.microsoft.com/en-us/credentials/certifications/power-platform-developer-associate/'
      }
    ],
    handsOnProjects: [
      'Design an enterprise Expense Approval App in Power Apps backed by Dataverse and automated approval notifications in Teams.',
      'Build a custom React PCF control for interactive tree view data selection.'
    ],
    quiz: {
      question: 'What low-code formula language is used across Power Apps for defining canvas application logic?',
      options: ['Power Fx', 'JavaScript', 'Python', 'VBScript'],
      correctIndex: 0,
      explanation: 'Power Fx is Microsoft’s low-code programming language based on spreadsheet-like formula syntax.'
    }
  }
};
