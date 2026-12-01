import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './auth/auth.guard';
export const routes: Routes = [
  { path: '', redirectTo: 'crm', pathMatch: 'full' },
  { path: 'login', canActivate: [guestGuard], loadComponent: () => import('./auth/login').then(m => m.Login) },
  { path: 'crm', canActivate: [authGuard], loadComponent: () => import('./crm/crm').then(m => m.Crm) },
  { path: '**', redirectTo: 'crm' }
];
