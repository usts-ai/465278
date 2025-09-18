export interface SecurityAlert {
  id: string;
  level: 'critical' | 'high' | 'medium' | 'low';
  type: string;
  description: string;
  timestamp: string;
  status: 'new' | 'investigating' | 'resolved' | 'dismissed';
  user?: string;
  department?: string;
  source?: string;
}

export interface SecurityStat {
  name: string;
  value: number;
  change: number;
  icon: string;
}

export interface TimeSeriesData {
  name: string;
  data: { time: string; value: number }[];
}

export const securityAlerts: SecurityAlert[] = [
  {
    id: 'alert-001',
    level: 'critical',
    type: 'Fuite de données',
    description: 'Transfert inhabituel de fichiers confidentiels vers un service externe non approuvé.',
    timestamp: '2025-09-18T08:23:15',
    status: 'new',
    user: 'jean.dupont@entreprise.fr',
    department: 'Finance',
    source: 'Endpoint DLP'
  },
  {
    id: 'alert-002',
    level: 'high',
    type: 'Comportement suspect',
    description: 'Accès à plusieurs dossiers sensibles en dehors des heures de travail habituelles.',
    timestamp: '2025-09-18T02:15:45',
    status: 'investigating',
    user: 'sophie.martin@entreprise.fr',
    department: 'RH',
    source: 'UEBA'
  },
  {
    id: 'alert-003',
    level: 'medium',
    type: 'Classification incorrecte',
    description: 'Documents contenant des informations sensibles non classifiés correctement.',
    timestamp: '2025-09-17T14:45:22',
    status: 'new',
    user: 'thomas.dubois@entreprise.fr',
    department: 'R&D',
    source: 'Classification Engine'
  },
  {
    id: 'alert-004',
    level: 'high',
    type: 'Violation de politique',
    description: 'Partage de données confidentielles via messagerie personnelle.',
    timestamp: '2025-09-17T11:32:18',
    status: 'resolved',
    user: 'claire.lefebvre@entreprise.fr',
    department: 'Marketing',
    source: 'Email DLP'
  },
  {
    id: 'alert-005',
    level: 'low',
    type: 'Tentative d\'authentification',
    description: 'Plusieurs tentatives de connexion échouées depuis un emplacement inhabituel.',
    timestamp: '2025-09-16T19:05:33',
    status: 'dismissed',
    user: 'marc.petit@entreprise.fr',
    department: 'IT',
    source: 'IAM'
  }
];

export const securityStats: SecurityStat[] = [
  {
    name: 'Alertes critiques',
    value: 12,
    change: 2,
    icon: 'shield'
  },
  {
    name: 'Documents protégés',
    value: 8547,
    change: 345,
    icon: 'document'
  },
  {
    name: 'Incidents traités',
    value: 24,
    change: -5,
    icon: 'check'
  },
  {
    name: 'Score de sécurité',
    value: 87,
    change: 4,
    icon: 'chart'
  }
];

export const dataExfiltrationsOverTime: TimeSeriesData = {
  name: "Tentatives d'exfiltration",
  data: [
    { time: '2025-08-18', value: 12 },
    { time: '2025-08-25', value: 19 },
    { time: '2025-09-01', value: 15 },
    { time: '2025-09-08', value: 25 },
    { time: '2025-09-15', value: 23 },
    { time: '2025-09-18', value: 18 }
  ]
};

export const dataProtectionStats: TimeSeriesData[] = [
  {
    name: "Documents classifiés",
    data: [
      { time: 'Janvier', value: 4500 },
      { time: 'Février', value: 5200 },
      { time: 'Mars', value: 6800 },
      { time: 'Avril', value: 7400 },
      { time: 'Mai', value: 8200 },
      { time: 'Juin', value: 9100 },
      { time: 'Juillet', value: 9800 },
      { time: 'Août', value: 10500 },
      { time: 'Septembre', value: 11300 }
    ]
  },
  {
    name: "Politiques appliquées",
    data: [
      { time: 'Janvier', value: 210 },
      { time: 'Février', value: 320 },
      { time: 'Mars', value: 450 },
      { time: 'Avril', value: 510 },
      { time: 'Mai', value: 650 },
      { time: 'Juin', value: 720 },
      { time: 'Juillet', value: 830 },
      { time: 'Août', value: 940 },
      { time: 'Septembre', value: 1050 }
    ]
  }
];

export const userRiskDistribution = [
  { name: 'Risque élevé', value: 15 },
  { name: 'Risque moyen', value: 37 },
  { name: 'Risque faible', value: 148 }
];

export const incidentsByDepartment = [
  { name: 'IT', value: 28 },
  { name: 'Finance', value: 22 },
  { name: 'Marketing', value: 15 },
  { name: 'RH', value: 12 },
  { name: 'R&D', value: 18 },
  { name: 'Ventes', value: 9 },
  { name: 'Direction', value: 5 }
];

export const securityCompliance = [
  { name: 'RGPD', score: 92 },
  { name: 'ISO 27001', score: 87 },
  { name: 'PCI-DSS', score: 94 },
  { name: 'HIPAA', score: 89 },
  { name: 'SOX', score: 91 }
];
