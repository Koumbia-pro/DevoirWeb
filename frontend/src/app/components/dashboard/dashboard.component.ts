import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { DatasetService } from '../../services/dataset.service';
import { ModeleMLService } from '../../services/modele-ml.service';
import { ExperimentationService } from '../../services/experimentation.service';
import { Dataset } from '../../models/dataset.model';
import { ModeleML } from '../../models/modele-ml.model';
import { Experimentation } from '../../models/experimentation.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  loading = true;

  nbDatasets = 0;
  nbModeles = 0;
  nbExperimentations = 0;

  totalObservations = 0;
  meilleureAccuracy = 0;
  meilleureExperimentation: Experimentation | null = null;

  recentExperimentations: Experimentation[] = [];
  typesModeles: { type: string; count: number }[] = [];

  constructor(
    private datasetService: DatasetService,
    private modeleService: ModeleMLService,
    private expService: ExperimentationService
  ) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.loading = true;
    forkJoin({
      datasets: this.datasetService.getAll(),
      modeles: this.modeleService.getAll(),
      experimentations: this.expService.getAll()
    }).subscribe({
      next: (data) => {
        this.nbDatasets = data.datasets.length;
        this.nbModeles = data.modeles.length;
        this.nbExperimentations = data.experimentations.length;

        this.totalObservations = data.datasets.reduce(
          (sum, ds) => sum + (ds.nombreObservations || 0), 0
        );

        if (data.experimentations.length > 0) {
          this.meilleureExperimentation = data.experimentations.reduce(
            (best, current) => current.accuracy > best.accuracy ? current : best
          );
          this.meilleureAccuracy = this.meilleureExperimentation.accuracy;
        }

        this.recentExperimentations = [...data.experimentations]
          .sort((a, b) => new Date(b.dateExecution!).getTime() - new Date(a.dateExecution!).getTime())
          .slice(0, 5);

        const typesMap = new Map<string, number>();
        data.modeles.forEach(m => {
          typesMap.set(m.type, (typesMap.get(m.type) || 0) + 1);
        });
        this.typesModeles = Array.from(typesMap.entries()).map(([type, count]) => ({ type, count }));

        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        console.error(err);
      }
    });
  }

  getTypeSeverity(type: string): 'success' | 'info' | 'warning' | 'secondary' {
    switch (type) {
      case 'classification': return 'success';
      case 'regression': return 'info';
      case 'clustering': return 'warning';
      default: return 'secondary';
    }
  }

  getTypeLabel(type: string): string {
    const labels: { [key: string]: string } = {
      'classification': 'Classification',
      'regression': 'Régression',
      'clustering': 'Clustering',
      'autre': 'Autre'
    };
    return labels[type] || type;
  }

  getMetricSeverity(value: number): 'success' | 'info' | 'warning' | 'danger' {
    if (value >= 0.9) return 'success';
    if (value >= 0.75) return 'info';
    if (value >= 0.5) return 'warning';
    return 'danger';
  }
}
