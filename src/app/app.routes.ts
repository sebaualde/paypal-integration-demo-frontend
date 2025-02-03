import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./Pages/home/home.component'),
  },
  {
    path: 'success',
    loadComponent: () => import('./Pages/success/success.component'),
  },
  {
    path: 'failure',
    loadComponent: () => import('./Pages/failure/failure.component'),
  },
  {
    path: 'pending',
    loadComponent: () => import('./Pages/pending/pending.component'),
  },
  {
    path: '**',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
