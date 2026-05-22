/**
 * @summary Route definitions for the observatories bounded context.
 * Configures lazy-loaded navigation routes related to observatory features.
 *
 * @author Kevin Lopez
 */

import { Routes } from '@angular/router';

const newCountryItemView = () => import('./views/new-country-item/new-country-item').then(m => m.NewCountryItem);

export const observatoriesRoutes: Routes = [
  { path: 'geographic/countries/new', loadComponent: newCountryItemView, title: 'New Country Item'}
];
