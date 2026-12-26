import { Component, input } from '@angular/core';
import { Personaje } from '../../interfaces/personaje';

@Component({
  imports: [],
  selector: 'app-character-list',
  styleUrl: './character-list.css',
  templateUrl: './character-list.html',
})
export class CharacterList {
personajes=input.required<Personaje[]>();
listado=input.required<string>();
}
