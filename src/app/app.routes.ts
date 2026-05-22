/**
 * @summary Main application route configuration.
 * Configures root navigation, redirects, bounded context routes,
 * and fallback navigation views.
 *
 * @author Kevin Lopez
 */

import { Routes } from '@angular/router';
import { observatoriesRoutes } from './observatories/presentation/geographic-observatories-routes';

const homeView = () => import('./shared/presentation/views/home/home').then(m => m.Home);
const pageNotFoundView = () => import('./shared/presentation/views/page-not-found/page-not-found').then(m => m.PageNotFound);

export const routes: Routes = [
  { path: 'home', loadComponent: homeView, title: 'Home'},
  ...observatoriesRoutes,
  { path: '', redirectTo: '/home', pathMatch: 'full'},
  { path: '**', loadComponent: pageNotFoundView, title: 'Page Not Found'}
];
