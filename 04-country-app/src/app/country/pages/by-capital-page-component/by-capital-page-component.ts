import { Component } from '@angular/core';
import { SearchInputComponent } from '../../components/search-input-component/search-input-component';
import { ListComponent } from '../../components/list-component/list-component';
import { InfoTable } from '../../interfaces/info-table';

@Component({
  imports: [SearchInputComponent,ListComponent],
  selector: 'app-by-capital-page-component',
  styleUrl: './by-capital-page-component.css',
  templateUrl: './by-capital-page-component.html',
})
export class ByCapitalPageComponent {
inputSearch={
    type:'text',
    class:'input input-bordered mr-2 w-56',
    placeholder:'Buscar por capital'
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
