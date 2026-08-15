import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { DatasetsComponent } from './components/datasets/datasets.component';
import { ModelesComponent } from './components/modeles/modeles.component';
import { ExperimentationsComponent } from './components/experimentations/experimentations.component';

const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'datasets', component: DatasetsComponent },
  { path: 'modeles', component: ModelesComponent },
  { path: 'experimentations', component: ExperimentationsComponent },
  { path: '**', redirectTo: '/dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
