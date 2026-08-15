import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService, ConfirmationService } from 'primeng/api';
import { Dataset } from '../../models/dataset.model';
import { DatasetService } from '../../services/dataset.service';

@Component({
  selector: 'app-datasets',
  templateUrl: './datasets.component.html',
  styleUrls: ['./datasets.component.scss']
})
export class DatasetsComponent implements OnInit {

  datasets: Dataset[] = [];
  loading = false;

  dialogVisible = false;
  isEditMode = false;
  currentId: number | null = null;

  datasetForm!: FormGroup;

  formatOptions = [
    { label: 'CSV', value: 'CSV' },
    { label: 'JSON', value: 'JSON' },
    { label: 'Images', value: 'images' },
    { label: 'Parquet', value: 'Parquet' },
    { label: 'Excel', value: 'Excel' },
    { label: 'Autre', value: 'Autre' }
  ];

  constructor(
    private datasetService: DatasetService,
    private fb: FormBuilder,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadDatasets();
  }

  initForm(): void {
    this.datasetForm = this.fb.group({
      nom: ['', [Validators.required, Validators.maxLength(150)]],
      description: ['', [Validators.maxLength(1000)]],
      source: ['', [Validators.maxLength(255)]],
      nombreObservations: [null, [Validators.min(0)]],
      format: ['', [Validators.required]]
    });
  }

  loadDatasets(): void {
    this.loading = true;
    this.datasetService.getAll().subscribe({
      next: (data) => {
        this.datasets = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Erreur',
          detail: 'Impossible de charger les datasets'
        });
        console.error(err);
      }
    });
  }

  openNewDialog(): void {
    this.isEditMode = false;
    this.currentId = null;
    this.datasetForm.reset();
    this.dialogVisible = true;
  }

  openEditDialog(dataset: Dataset): void {
    this.isEditMode = true;
    this.currentId = dataset.id!;
    this.datasetForm.patchValue({
      nom: dataset.nom,
      description: dataset.description,
      source: dataset.source,
      nombreObservations: dataset.nombreObservations,
      format: dataset.format
    });
    this.dialogVisible = true;
  }

  hideDialog(): void {
    this.dialogVisible = false;
    this.datasetForm.reset();
  }

  saveDataset(): void {
    if (this.datasetForm.invalid) {
      this.datasetForm.markAllAsTouched();
      this.messageService.add({
        severity: 'warn',
        summary: 'Formulaire invalide',
        detail: 'Veuillez corriger les erreurs'
      });
      return;
    }

    const dataset: Dataset = this.datasetForm.value;

    if (this.isEditMode && this.currentId) {
      this.datasetService.update(this.currentId, dataset).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Succès',
            detail: 'Dataset modifié avec succès'
          });
          this.hideDialog();
          this.loadDatasets();
        },
        error: (err) => this.handleError(err, 'modification')
      });
    } else {
      this.datasetService.create(dataset).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Succès',
            detail: 'Dataset créé avec succès'
          });
          this.hideDialog();
          this.loadDatasets();
        },
        error: (err) => this.handleError(err, 'création')
      });
    }
  }

  confirmDelete(dataset: Dataset): void {
    this.confirmationService.confirm({
      message: `Voulez-vous vraiment supprimer le dataset <b>${dataset.nom}</b> ?`,
      header: 'Confirmation de suppression',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Oui, supprimer',
      rejectLabel: 'Annuler',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.datasetService.delete(dataset.id!).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Supprimé',
              detail: `Le dataset "${dataset.nom}" a été supprimé`
            });
            this.loadDatasets();
          },
          error: (err) => this.handleError(err, 'suppression')
        });
      }
    });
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

  // Helpers pour la validation dans le template
  isFieldInvalid(field: string): boolean {
    const control = this.datasetForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  getFieldError(field: string): string {
    const control = this.datasetForm.get(field);
    if (!control || !control.errors) return '';
    if (control.errors['required']) return 'Ce champ est obligatoire';
    if (control.errors['maxlength']) return `Maximum ${control.errors['maxlength'].requiredLength} caractères`;
    if (control.errors['min']) return `La valeur doit être ≥ ${control.errors['min'].min}`;
    return 'Valeur invalide';
  }
}
