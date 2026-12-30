import { Routes } from '@angular/router';
import { Home } from './components/home/home.js';
import { NotFound } from './components/not-found/not-found.js';

export const routes: Routes = [
    {path:'home' , component:Home},
    {path:'notFound', component:NotFound},
    {path:'', redirectTo:'/home', pathMatch: 'full'},
    {path:'**', redirectTo:'/notFound',pathMatch:'full'}
];
