import { Routes } from '@angular/router';

export const routes: Routes = [

  { path: 'invite', loadComponent: () => import('./ricette/ricette.page').then(m => m.RicettePage) },
  { path: 'profile', loadComponent: () => import('./host/host').then(m => m.HostATablePage) },
  { path: 'create', loadComponent: () => import('./host/host').then(m => m.HostATablePage) },
  
  {
    path: 'arpa',
    loadComponent: () => import('./host/host').then(m => m.HostATablePage)
  },
  {
    path: 'ricette',
    loadComponent: () => import('./ricette/ricette.page').then(m => m.RicettePage)
  },
  {
    path: 'semi',
    loadComponent: () => import('./semi/semi.page').then(m => m.SemiPage)
  },
  {
    path: 'discover',
    loadComponent: () =>import('./discover/discover').then(m => m.MappaPage)
  },
    {
    path: 'chat',
    loadComponent: () => import('./chat/chat.page').then(m => m.ChatPage)
  },
];
