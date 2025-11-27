import { Routes } from '@angular/router';
import { FullScreenMapPage } from './pages/full-screen-map-page/full-screen-map-page';
import { MarkersPage } from './pages/markers-page/markers-page';
import { HousesPage } from './pages/houses-page/houses-page';

export const routes: Routes = [
  {
    path: 'fullscreen',
    component: FullScreenMapPage,
    title: 'FullScree Map',
  },
  {
    path: 'markers',
    component: MarkersPage,
    title: 'Markers',
  },
  {
    path: 'houses',
    component: HousesPage,
    title: 'Houses',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
