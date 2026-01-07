import { Routes } from '@angular/router';
import { HealthCheckComponent } from './health-check/health-check';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/health',
    pathMatch: 'full'
  },
  {
    path: 'health',
    component: HealthCheckComponent
  }
];
