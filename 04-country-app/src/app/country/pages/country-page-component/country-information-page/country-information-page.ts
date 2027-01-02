import { Component, computed, input } from '@angular/core';
import { CountryInterface } from '../../../interfaces/country-interface';
import { DecimalPipe } from '@angular/common';

@Component({
  imports: [DecimalPipe],
  selector: 'app-country-information-page',
  styleUrl: './country-information-page.css',
  templateUrl: './country-information-page.html',
})
export class CountryInformationPage {
  country=input.required<CountryInterface>()

  currentYear=computed(()=>{
    return new Date().getFullYear();
  });
}
