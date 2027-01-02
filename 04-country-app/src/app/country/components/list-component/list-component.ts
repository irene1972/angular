import { Component, input } from '@angular/core';
import { CountryInterface } from '../../interfaces/country-interface';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  imports: [DecimalPipe, RouterLink],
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

  countries=input.required<CountryInterface | undefined>();
  //countries=input.required<any>();

  errorMessage=input<string | null>();
  isLoading=input<boolean>(false);
  isEmpty=input<boolean>(false);
}
