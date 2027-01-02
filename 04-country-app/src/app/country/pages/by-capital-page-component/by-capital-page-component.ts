import { RESTCountry, Object } from '../../interfaces/rest-countries-interface';
import { CountryService } from '../../services/country-service';
import { Component, inject, signal } from '@angular/core';
import { SearchInputComponent } from '../../components/search-input-component/search-input-component';
import { ListComponent } from '../../components/list-component/list-component';
import { CountryInterface } from '../../interfaces/country-interface';

@Component({
  imports: [SearchInputComponent, ListComponent],
  selector: 'app-by-capital-page-component',
  styleUrl: './by-capital-page-component.css',
  templateUrl: './by-capital-page-component.html',
})
export class ByCapitalPageComponent {
  inputSearch = {
    type: 'text',
    class: 'input input-bordered mr-2 w-56',
    placeholder: 'Buscar por capital'
  }
/*
  infoTable: InfoTable = {
    id: 1,
    icono: 'a',
    bandera: 'b',
    nombre: 'c',
    capital: 'd',
    poblacion: 'e'
  }
*/
  countryService=inject(CountryService);

  isLoading=signal(false);
  isError=signal<string|null>(null);
  countries=signal<CountryInterface | undefined>(undefined);

  onnSearch(query: string) {
    //console.log('Evento recibido desde el hijo', query);

    if(this.isLoading()) return;

    this.isLoading.set(true);
    this.isError.set(null);

    this.countryService.searchByCapital(query)
    .subscribe(countries=>{
      //console.log(resp);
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

    this.countryService.searchByCapital(query)
      .subscribe({
        next: countries => {
          this.countries.set(countries);
          this.isLoading.set(false);
        },

        error: error => {
          console.error(error);
          this.isError.set('No se puede encontrar un país con esa capital');
          this.isLoading.set(false);
        }
      });
  }

}
