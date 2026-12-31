import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'country-search-input-component',
  styleUrl: './search-input-component.css',
  templateUrl: './search-input-component.html',
})
export class SearchInputComponent {
/*
  type = input<string>('invitado');
  class = input<string>('invitado');
  placeholder = input<string>('invitado');
  */
  eventoBoton = output<string>();
  
  inputSearch = input.required<{
    type: string;
    class?: string;
    placeholder?: string;
  }>();

  onSearch(value: string) {
    console.log(value);
    this.eventoBoton.emit(value);
  }
}
