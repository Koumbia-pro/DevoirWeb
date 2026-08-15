export interface ModeleML {
  id?: number;
  nom: string;
  type: string;
  algorithme: string;
  version?: string;
  dateCreation?: string;
  nombreExperimentations?: number;
}

export const TYPES_MODELE = [
  { label: 'Classification', value: 'classification' },
  { label: 'Régression', value: 'regression' },
  { label: 'Clustering', value: 'clustering' },
  { label: 'Autre', value: 'autre' }
];
