import { Component } from '@angular/core';
import { SearchInputComponent } from '../../components/search-input-component/search-input-component';
import { ListComponent } from '../../components/list-component/list-component';
import { InfoTable } from '../../interfaces/info-table';

@Component({
  imports: [SearchInputComponent,ListComponent],
  selector: 'app-by-country-page',
  styleUrl: './by-country-page.css',
  templateUrl: './by-country-page.html',
})
export class ByCountryPageComponent {
  inputSearch={
      type:'text',
      class:'input input-bordered mr-2 w-56',
      placeholder:'Buscar por país'
  }
  
  infoTable:InfoTable={
      id:1,
      icono:'a',
      bandera:'b',
      nombre:'c',
      capital:'d',
      poblacion:'e'
  }

  accionPadre(txtSearch:string){
    console.log('Evento recibido desde el hijo',txtSearch);
  }
}
