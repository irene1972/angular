import { Routes } from '@angular/router';
import { Counter } from './pages/counter/counter';
import { Hero } from './pages/hero/hero';
import { Dragonball } from './pages/dragonball/dragonball';
import { Dragonball2 } from './pages/dragonball2/dragonball2';
//import { Hero } from './pages/hero/hero';

export const routes: Routes = [{
    path: '',
    component: Counter
},{
    path:'hero',
    component:Hero
},{
    path:'dragonball',
    component:Dragonball
},{
    path:'dragonball2',
    component:Dragonball2
},{
    path:'**',
    redirectTo:''
}];
