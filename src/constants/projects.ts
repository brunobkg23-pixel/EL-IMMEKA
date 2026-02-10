/**
 * Exemples de projets pour le portfolio
 */
export const PROJECTS = [
  {
    id: 'proj-ai-1',
    title: 'Plateforme de scoring ML pour la finance',
    summary: 'Pipeline ML complet + MLOps pour scoring temps réel.',
    tags: ['ML', 'MLOps', 'Kubernetes'],
    image: '/assets/projects/ai-1.png',
    caseStudy: '/projects/proj-ai-1',
  },
  {
    id: 'proj-cloud-1',
    title: 'Migration cloud hybride pour un groupe industriel',
    summary: 'Planification et exécution de migration multi-cloud.',
    tags: ['Cloud', 'AWS', 'Terraform'],
    image: '/assets/projects/cloud-1.png',
    caseStudy: '/projects/proj-cloud-1',
  },
  {
    id: 'proj-sec-1',
    title: 'Audit de sécurité & remediation',
    summary: 'Audit complet et feuille de route de hardening.',
    tags: ['Sécurité', 'Audit', 'Pentest'],
    image: '/assets/projects/sec-1.png',
    caseStudy: '/projects/proj-sec-1',
  },
] as const
