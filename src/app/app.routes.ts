import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Legal } from './legal/legal';
import { Privacy } from './privacy/privacy';

export const routes: Routes = [
  { path: '', component: Home, title: 'Sahin Varol | .NET Fullstack Developer' },
  { path: 'legal-notice', component: Legal, title: 'Impressum | Sahin Varol' },
  { path: 'privacy-policy', component: Privacy, title: 'Datenschutz | Sahin Varol' },
  { path: '**', redirectTo: '' },
];
