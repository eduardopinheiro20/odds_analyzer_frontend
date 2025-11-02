import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AnalysisComponent } from './components/analysis/analysis.component';
import { AdminComponent } from './components/admin/admin.component';
import { LoginComponent } from './components/login/login.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'analysis', component: AnalysisComponent },
  { path: 'admin', component: AdminComponent },
  { path: '**', redirectTo: '' }
];
