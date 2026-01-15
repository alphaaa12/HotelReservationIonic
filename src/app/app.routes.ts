import { Routes } from '@angular/router';

export const routes: Routes = [
  // start app -> login
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },

  // auth
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register.page').then((m) => m.RegisterPage),
  },

  // other pages
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'reservation',
    loadComponent: () =>
      import('./pages/reservation/reservation.page').then(
        (m) => m.ReservationPage
      ),
  },

  // TABS (lazy loaded)
  {
    path: 'tabs',
    loadChildren: () =>
      import('./tabs/tabs.routes').then((m) => m.routes),
  },

  // fallback
  {
    path: '**',
    redirectTo: 'login',
  },
];
