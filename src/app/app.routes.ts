import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Legal } from './legal/legal';
import { Privacy } from './privacy/privacy';

export const routes: Routes = [
  { path: '', component: Home, title: 'title.home' },
  { path: 'legal-notice', component: Legal, title: 'title.legal' },
  { path: 'privacy-policy', component: Privacy, title: 'title.privacy' },
  { path: '**', redirectTo: '' },
];
