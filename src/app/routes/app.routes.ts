import { Routes } from '@angular/router';
import { AuthLayoutComponent } from '../templates/auth-layout/auth-layout.component';
import { MainLayoutComponent } from '../templates/main-layout/main-layout.component';
import { LoginPageComponent } from '../pages/login-page/login-page.component';
import { FeedPageComponent } from '../pages/feed-page/feed-page.component';
import { authGuard } from '../core/guards/auth.guard';
import path from 'path';

export const routes: Routes = [
  { path: '', redirectTo: 'feed', pathMatch: 'full' },
  {
    path: '',
    component: AuthLayoutComponent,
    children: [{ path: 'login', component: LoginPageComponent }],
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [{ path: 'feed', component: FeedPageComponent }],
  },
  { path: '**', redirectTo: 'login' },
];
