import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ModeleML, TYPES_MODELE } from '../../models/modele-ml.model';
import { ModeleMLService } from '../../services/modele-ml.service';

@Component({
  selector: 'app-modeles',
  templateUrl: './modeles.component.html',
  styleUrls: ['./modeles.component.scss']
})
export class ModelesComponent implements OnInit {

  modeles: ModeleML[] = [];
  loading = false;

  dialogVisible = false;
  isEditMode = false;
  currentId: number | null = null;

  modeleForm!: FormGroup;

  typeOptions = TYPES_MODELE;

  constructor(
    private modeleService: ModeleMLService,
    private fb: FormBuilder,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadModeles();
  }

  initForm(): void {
    this.modeleForm = this.fb.group({
      nom: ['', [Validators.required, Validators.maxLength(150)]],
      type: ['', [Validators.required]],
      algorithme: ['', [Validators.required, Validators.maxLength(100)]],
      version: ['', [Validators.maxLength(50)]]
    });
  }

  loadModeles(): void {
    this.loading = true;
    this.modeleService.getAll().subscribe({
      next: (data) => {
        this.modeles = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Erreur',
          detail: 'Impossible de charger les modèles'
        });
        console.error(err);
      }
    });
  }

  openNewDialog(): void {
    this.isEditMode = false;
    this.currentId = null;
    this.modeleForm.reset();
    this.dialogVisible = true;
  }

  openEditDialog(modele: ModeleML): void {
    this.isEditMode = true;
    this.currentId = modele.id!;
    this.modeleForm.patchValue({
      nom: modele.nom,
      type: modele.type,
      algorithme: modele.algorithme,
      version: modele.version
    });
    this.dialogVisible = true;
  }

  hideDialog(): void {
    this.dialogVisible = false;
    this.modeleForm.reset();
  }

  saveModele(): void {
    if (this.modeleForm.invalid) {
      this.modeleForm.markAllAsTouched();
      this.messageService.add({
        severity: 'warn',
        summary: 'Formulaire invalide',
        detail: 'Veuillez corriger les erreurs'
      });
      return;
    }

    const modele: ModeleML = this.modeleForm.value;

    if (this.isEditMode && this.currentId) {
      this.modeleService.update(this.currentId, modele).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Succès',
            detail: 'Modèle modifié avec succès'
          });
          this.hideDialog();
          this.loadModeles();
        },
        error: (err) => this.handleError(err, 'modification')
      });
    } else {
      this.modeleService.create(modele).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Succès',
            detail: 'Modèle créé avec succès'
          });
          this.hideDialog();
          this.loadModeles();
        },
        error: (err) => this.handleError(err, 'création')
      });
    }
  }

  confirmDelete(modele: ModeleML): void {
    this.confirmationService.confirm({
      message: `Voulez-vous vraiment supprimer le modèle <b>${modele.nom}</b> ?`,
      header: 'Confirmation de suppression',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Oui, supprimer',
      rejectLabel: 'Annuler',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.modeleService.delete(modele.id!).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Supprimé',
              detail: `Le modèle "${modele.nom}" a été supprimé`
            });
            this.loadModeles();
          },
          error: (err) => this.handleError(err, 'suppression')
        });
      }
    });
  }

  getTypeSeverity(type: string): 'success' | 'info' | 'warning' | 'danger' | 'secondary' {
    switch (type) {
      case 'classification': return 'success';
      case 'regression': return 'info';
      case 'clustering': return 'warning';
      default: return 'secondary';
    }
  }

  getTypeLabel(type: string): string {
    const found = this.typeOptions.find(t => t.value === type);
    return found ? found.label : type;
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
    const control = this.modeleForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  getFieldError(field: string): string {
    const control = this.modeleForm.get(field);
    if (!control || !control.errors) return '';
    if (control.errors['required']) return 'Ce champ est obligatoire';
    if (control.errors['maxlength']) return `Maximum ${control.errors['maxlength'].requiredLength} caractères`;
    return 'Valeur invalide';
  }
}
