import { Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { 
    path: 'login', 
    loadComponent: () => import('./auth/login/login').then(m => m.Login)
  },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./dashboard-component/dashboard-component').then(m => m.DashboardComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'items',
    loadChildren: () => import('./items/items.routes').then(m => m.ITEMS_ROUTES),
    canActivate: [AuthGuard]
  },
  { path: '**', redirectTo: '/dashboard' }
];