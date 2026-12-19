import { Routes } from '@angular/router';
import { IndicatorsHistorical } from './pages/indicators-historical/indicators-historical';
import { IndicatorsList } from './pages/indicators-list/indicators-list';

export const routes: Routes = [
  {
    path: 'indicator-historical/:key',
    component: IndicatorsHistorical,
  },
  {
    path: '',
    component: IndicatorsList,
  },
  {
    path: '**',
    redirectTo: '/',
  },
];
