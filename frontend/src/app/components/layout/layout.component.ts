import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html'
})
export class LayoutComponent implements OnInit {
  items: MenuItem[] = [];

  ngOnInit() {
    this.items = [
      {
        label: 'Dashboard',
        icon: 'pi pi-home',
        routerLink: '/dashboard'
      },
      {
        label: 'Datasets',
        icon: 'pi pi-database',
        routerLink: '/datasets'
      },
      {
        label: 'Modèles ML',
        icon: 'pi pi-cog',
        routerLink: '/modeles'
      },
      {
        label: 'Expérimentations',
        icon: 'pi pi-chart-line',
        routerLink: '/experimentations'
      }
    ];
  }
}
