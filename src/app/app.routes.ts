import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.compoennt'; // Adjust path as needed
import { DashboardComponent } from './features/dashboard/dashboard.component';

export const routes: Routes = [
  // 1. Route for the Login component
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent },

  // 3. Default path (empty path '') redirects to '/login'
  { path: '', redirectTo: '/login', pathMatch: 'full' }, 

  // 4. Wildcard path (any other path) redirects to '/login' or a 404 page
  { path: '**', redirectTo: '/login' } 
];