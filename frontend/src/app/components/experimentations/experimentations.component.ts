import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService, ConfirmationService } from 'primeng/api';
import { forkJoin } from 'rxjs';
import { Experimentation } from '../../models/experimentation.model';
import { Dataset } from '../../models/dataset.model';
import { ModeleML } from '../../models/modele-ml.model';
import { ExperimentationService } from '../../services/experimentation.service';
import { DatasetService } from '../../services/dataset.service';
import { ModeleMLService } from '../../services/modele-ml.service';

@Component({
  selector: 'app-experimentations',
  templateUrl: './experimentations.component.html',
  styleUrls: ['./experimentations.component.scss']
})
export class ExperimentationsComponent implements OnInit {

  experimentations: Experimentation[] = [];
  datasets: Dataset[] = [];
  modeles: ModeleML[] = [];
  loading = false;

  dialogVisible = false;
  isEditMode = false;
  currentId: number | null = null;

  expForm!: FormGroup;

  constructor(
    private expService: ExperimentationService,
    private datasetService: DatasetService,
    private modeleService: ModeleMLService,
    private fb: FormBuilder,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadAll();
  }

  initForm(): void {
    this.expForm = this.fb.group({
      datasetId: [null, [Validators.required]],
      modeleId: [null, [Validators.required]],
      accuracy: [null, [Validators.required, Validators.min(0), Validators.max(1)]],
      f1Score: [null, [Validators.required, Validators.min(0), Validators.max(1)]],
      dureeEntrainement: [null, [Validators.min(0)]]
    });
  }

  loadAll(): void {
    this.loading = true;
    forkJoin({
      experimentations: this.expService.getAll(),
      datasets: this.datasetService.getAll(),
      modeles: this.modeleService.getAll()
    }).subscribe({
      next: (data) => {
        this.experimentations = data.experimentations;
        this.datasets = data.datasets;
        this.modeles = data.modeles;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Erreur',
          detail: 'Impossible de charger les données'
        });
        console.error(err);
      }
    });
  }

  loadExperimentations(): void {
    this.loading = true;
    this.expService.getAll().subscribe({
      next: (data) => {
        this.experimentations = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        console.error(err);
      }
    });
  }

  openNewDialog(): void {
    if (this.datasets.length === 0 || this.modeles.length === 0) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Prérequis manquants',
        detail: 'Vous devez d\'abord créer au moins un Dataset et un Modèle ML'
      });
      return;
    }
    this.isEditMode = false;
    this.currentId = null;
    this.expForm.reset();
    this.dialogVisible = true;
  }

  openEditDialog(exp: Experimentation): void {
    this.isEditMode = true;
    this.currentId = exp.id!;
    this.expForm.patchValue({
      datasetId: exp.datasetId,
      modeleId: exp.modeleId,
      accuracy: exp.accuracy,
      f1Score: exp.f1Score,
      dureeEntrainement: exp.dureeEntrainement
    });
    this.dialogVisible = true;
  }

  hideDialog(): void {
    this.dialogVisible = false;
    this.expForm.reset();
  }

  saveExperimentation(): void {
    if (this.expForm.invalid) {
      this.expForm.markAllAsTouched();
      this.messageService.add({
        severity: 'warn',
        summary: 'Formulaire invalide',
        detail: 'Veuillez corriger les erreurs'
      });
      return;
    }

    const exp: Experimentation = this.expForm.value;

    if (this.isEditMode && this.currentId) {
      this.expService.update(this.currentId, exp).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Succès',
            detail: 'Expérimentation modifiée avec succès'
          });
          this.hideDialog();
          this.loadExperimentations();
        },
        error: (err) => this.handleError(err, 'modification')
      });
    } else {
      this.expService.create(exp).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Succès',
            detail: 'Expérimentation créée avec succès'
          });
          this.hideDialog();
          this.loadExperimentations();
        },
        error: (err) => this.handleError(err, 'création')
      });
    }
  }

  confirmDelete(exp: Experimentation): void {
    this.confirmationService.confirm({
      message: `Voulez-vous vraiment supprimer l'expérimentation <b>#${exp.id}</b> (${exp.datasetNom} + ${exp.modeleNom}) ?`,
      header: 'Confirmation de suppression',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Oui, supprimer',
      rejectLabel: 'Annuler',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.expService.delete(exp.id!).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Supprimé',
              detail: `L'expérimentation #${exp.id} a été supprimée`
            });
            this.loadExperimentations();
          },
          error: (err) => this.handleError(err, 'suppression')
        });
      }
    });
  }

  getMetricSeverity(value: number): 'success' | 'info' | 'warning' | 'danger' {
    if (value >= 0.9) return 'success';
    if (value >= 0.75) return 'info';
    if (value >= 0.5) return 'warning';
    return 'danger';
  }

  getMetricColor(value: number): string {
    if (value >= 0.9) return '#22c55e';
    if (value >= 0.75) return '#3b82f6';
    if (value >= 0.5) return '#f59e0b';
    return '#ef4444';
  }

  formatDuree(seconds: number | null | undefined): string {
    if (seconds === null || seconds === undefined) return '—';
    if (seconds < 60) return `${seconds}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}min ${seconds % 60}s`;
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return `${h}h ${m}min`;
  }

  private handleError(err: any, action: string): void {
    const detail = err?.error?.message || `Erreur lors de la ${action}`;
    this.messageService.add({
      severity: 'error',
      summary: 'Erreur',
      detail: detail
    });
    console.error(err);
  }

  isFieldInvalid(field: string): boolean {
    const control = this.expForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  getFieldError(field: string): string {
    const control = this.expForm.get(field);
    if (!control || !control.errors) return '';
    if (control.errors['required']) return 'Ce champ est obligatoire';
    if (control.errors['min']) return `La valeur doit être ≥ ${control.errors['min'].min}`;
    if (control.errors['max']) return `La valeur doit être ≤ ${control.errors['max'].max}`;
    return 'Valeur invalide';
  }
}
