/**
 * Données statiques des 5 domaines d'expertise d'EL IMMEKA
 */
export const SERVICES = [
  {
    id: 'ai-ml',
    title: 'Intelligence Artificielle & Machine Learning',
    description:
      'Conception de pipelines ML, MLOps, modèles sur-mesure pour détection, prédiction et optimisation.',
    icon: 'AiOutlineRobot',
    subServices: [
      {
        id: 'ml-modeling',
        title: 'Modélisation & MLOps',
        description: 'Développement, entraînement et déploiement de modèles ML en production',
        technologies: ['Python', 'PyTorch', 'TensorFlow', 'MLflow', 'Kubernetes'],
      },
      {
        id: 'nlp',
        title: 'NLP & Vision',
        description: 'Solutions de traitement du langage naturel et vision par ordinateur',
        technologies: ['Transformers', 'OpenCV', 'spaCy'],
      },
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud Computing & DevOps',
    description: 'Architecture cloud résiliente, CI/CD, Infrastructure as Code.',
    icon: 'CloudOutline',
    subServices: [
      {
        id: 'iac',
        title: 'Infrastructure as Code',
        description: 'Terraform, Pulumi pour provisionnement reproductible',
        technologies: ['Terraform', 'Pulumi', 'AWS', 'Azure', 'GCP'],
      },
      {
        id: 'ci-cd',
        title: 'CI/CD & Observabilité',
        description: 'Pipelines sécurisés et monitoring avancé',
        technologies: ['GitHub Actions', 'Prometheus', 'Grafana'],
      },
    ],
  },
  {
    id: 'security',
    title: 'Cybersécurité & Conformité',
    description: 'Sécurité applicative, audits, conformité ISO27001 et RGPD.',
    icon: 'ShieldCheck',
    subServices: [
      {
        id: 'audit',
        title: 'Audit & Pentest',
        description: 'Tests d\'intrusion et audit de sécurité',
        technologies: ['OWASP', 'Burp Suite'],
      },
      {
        id: 'compliance',
        title: 'Conformité',
        description: 'Accompagnement ISO27001 / RGPD',
        technologies: ['Process', 'Governance'],
      },
    ],
  },
  {
    id: 'app-dev',
    title: "Développement d'applications critiques",
    description: 'Applications métiers performantes et maintenables.',
    icon: 'Code',
    subServices: [
      {
        id: 'backend',
        title: 'Backend & APIs',
        description: 'Architecture API REST/GraphQL sécurisée et scalable',
        technologies: ['Node.js', 'TypeScript', 'NestJS', 'Postgres'],
      },
      {
        id: 'frontend',
        title: 'Frontend moderne',
        description: 'Interfaces accessibles, performantes et maintenables',
        technologies: ['React', 'TypeScript', 'Vite', 'Tailwind'],
      },
    ],
  },
  {
    id: 'network-telecom',
    title: 'Infrastructure réseau & Télécommunications',
    description: 'Design et exploitation d\'infrastructures réseau critiques.',
    icon: 'Server',
    subServices: [
      {
        id: 'network-design',
        title: 'Conception réseau',
        description: 'Topologies résilientes et sécurisées',
        technologies: ['Cisco', 'Juniper', 'BGP', 'MPLS'],
      },
      {
        id: 'telecom',
        title: 'Télécommunications',
        description: 'Solutions VoIP, QoS et interconnexion',
        technologies: ['SIP', 'Asterisk'],
      },
    ],
  },
] as const
