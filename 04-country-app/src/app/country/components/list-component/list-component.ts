import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'country-list-component',
  styleUrl: './list-component.css',
  templateUrl: './list-component.html',
})
export class ListComponent {

  infoTable = input<{
    id: number;
    icono?: string;
    bandera?: string;
    nombre:string;
    capital:string;
    poblacion?:string;
  }>();

}
