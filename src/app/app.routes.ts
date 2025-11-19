import { Routes } from '@angular/router';
import { CommunityComponent } from './components/community/community.component';
import { DashboardComponent } from './dashboard/dashboard';
import { TestIntegrationComponent } from './components/test-integration/test-integration.component';
import { LoginComponent } from './components/auth/login.component';
import { RegisterComponent } from './components/auth/register.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegisterComponent },
  { path: 'home', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'comunidade', component: CommunityComponent, canActivate: [authGuard] },
  { path: 'test-integration', component: TestIntegrationComponent }
];
