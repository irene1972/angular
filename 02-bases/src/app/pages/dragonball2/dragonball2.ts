import { Component, inject } from '@angular/core';
import { CharacterList } from '../../components/character-list/character-list';
import { Character } from '../../components/character/character';
import { Dragonball } from '../../services/dragonball';

@Component({
  imports: [CharacterList,Character],
  selector: 'app-dragonball2',
  styleUrl: './dragonball2.css',
  templateUrl: './dragonball2.html',
})
export class Dragonball2 {

  //constructor(public dragonballService:Dragonball){}
  public dragonballService=inject(Dragonball);
}
