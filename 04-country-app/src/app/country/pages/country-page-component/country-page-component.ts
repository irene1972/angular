import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CountryService } from '../../services/country-service';
import { CountryInterface } from '../../interfaces/country-interface';
import { NotFoundComponent } from '../../../shared/components/not-found-component/not-found-component';
import { CountryInformationPage } from './country-information-page/country-information-page';

@Component({
  imports: [NotFoundComponent,CountryInformationPage],
  selector: 'app-country-page-component',
  styleUrl: './country-page-component.css',
  templateUrl: './country-page-component.html',
})
export class CountryPageComponent {
  countryCode=inject(ActivatedRoute).snapshot.params['code'];

  countryService=inject(CountryService);

  isLoading=signal(false);
  isError=signal<string|null>(null);
  countries=signal<CountryInterface | undefined>(undefined);

  ngOnInit(){
    if (this.isLoading()) return;

    this.isLoading.set(true);
    this.isError.set(null);

    this.countryService.searchCountryByAlpha_2(this.countryCode)
      .subscribe({
        next: countries => {
          //console.log(countries);
          this.countries.set(countries);
          this.isLoading.set(false);
          
        },

        error: error => {
          console.error(error);
          this.isError.set('No se puede encontrar un país con este código');
          this.isLoading.set(false);
        }
      });
  }
}
