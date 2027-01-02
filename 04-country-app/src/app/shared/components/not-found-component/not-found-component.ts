import { Location } from '@angular/common';
import { Component, inject, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-not-found-component',
  styleUrl: './not-found-component.css',
  templateUrl: './not-found-component.html',
})
export class NotFoundComponent {
  location=inject(Location);

  mensaje=input<string>('Se ha producido un error');

  goBack(){
    this.location.back();
  }
}
