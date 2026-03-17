import { Routes } from '@angular/router';
import { Home } from './screens/home/home';
import { Todos } from './screens/todos/todos';

export const routes: Routes = [
  { path: '', component: Home },
  {
    path: 'counters',
    loadComponent() {
      return import('./screens/counters/counters').then((m) => m.Counters);
    },
  },
  { path: 'todos', loadComponent: () => import('./screens/todos/todos').then((m) => m.Todos) },
];
