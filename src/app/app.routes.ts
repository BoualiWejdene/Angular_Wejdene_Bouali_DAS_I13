import { Routes } from '@angular/router';
import { Home } from './core/home/home';
import { ConferenceList } from './features/conferences/conference-list/conference-list';
import { NotFound } from './core/not-found/not-found';

export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:"full"},
    {path:'home',component:Home},
   // {path:'conferences',loadComponent:()=>import('../app/core/conference-list/conference-list').then((m)=>m.ConferenceList)},
    {path:'conferences',loadChildren:()=>import('../app/features/conferences/conferences.routes').then((m)=>m.routes)},

    {path:'**',component:NotFound},
    
];
