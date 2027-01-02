import { Component, inject, signal } from '@angular/core';
import { SearchInputComponent } from '../../components/search-input-component/search-input-component';
import { ListComponent } from '../../components/list-component/list-component';
import { InfoTable } from '../../interfaces/info-table';
import { CountryService } from '../../services/country-service';
import { CountryInterface } from '../../interfaces/country-interface';

@Component({
  imports: [SearchInputComponent, ListComponent],
  selector: 'app-by-country-page',
  styleUrl: './by-country-page.css',
  templateUrl: './by-country-page.html',
})
export class ByCountryPageComponent {
  inputSearch = {
    type: 'text',
    class: 'input input-bordered mr-2 w-56',
    placeholder: 'Buscar por país'
  }
  /* 
   infoTable:InfoTable={
       id:1,
       icono:'a',
       bandera:'b',
       nombre:'c',
       capital:'d',
       poblacion:'e'
   }
 */

  countryService = inject(CountryService);

  isLoading = signal(false);
  isError = signal<string | null>(null);
  countries = signal<CountryInterface | undefined>(undefined);

  onnSearch(query: string) {
    //console.log('Evento recibido desde el hijo', query);

    if (this.isLoading()) return;

    this.isLoading.set(true);
    this.isError.set(null);

    this.countryService.searchByCountry(query)
      .subscribe(countries => {
        //console.log( countries);
        this.isLoading.set(false);
        this.countries.set(countries);
        //const c=CountryMapper.mapRestCountryToCountry(countries);
        //console.log(this.countries());
      });
  }

  onSearch(query: string) {

    if (this.isLoading()) return;

    this.isLoading.set(true);
    this.isError.set(null);

    this.countryService.searchByCountry(query)
      .subscribe({
        next: countries => {
          this.countries.set(countries);
          this.isLoading.set(false);
        },

        error: error => {
          console.error(error);
          this.isError.set('No se puede encontrar un país con ese código');
          this.isLoading.set(false);
        }
      });
  }
}
