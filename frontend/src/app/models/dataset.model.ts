export interface Dataset {
  id?: number;
  nom: string;
  description?: string;
  source?: string;
  nombreObservations?: number;
  format: string;
  dateAjout?: string;
  nombreExperimentations?: number;
}
