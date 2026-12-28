import { GifService } from './../../../services/gif.service';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuOption{
  icon:string;
  label:string;
  route:string;
  subLabel:string;
}

@Component({
  imports: [RouterLink,RouterLinkActive],
  selector: 'app-side-menu-options',
  styleUrl: './side-menu-options.css',
  templateUrl: './side-menu-options.html',
})
export class SideMenuOptions {

  gifService=inject(GifService);

  menuOptions:MenuOption[]=[
    {
      icon:'fa-solid fa-chart-line',
      label:'Trending',
      subLabel:'Gifs Populares',
      route:'/dashboard/trending'
    },
    {
      icon:'fa-solid fa-magnifying-glass',
      label:'Buscador',
      subLabel:'Buscar gifs',
      route:'/dashboard/search'
    }
  ];
}
