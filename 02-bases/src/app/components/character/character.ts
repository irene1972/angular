import { Component, output, signal } from '@angular/core';
import { Personaje } from '../../interfaces/personaje';

@Component({
  imports: [],
  selector: 'app-character',
  styleUrl: './character.css',
  templateUrl: './character.html',
})
export class Character {
  nombre=signal('');
  poder=signal(0);

  newCharacter=output<Personaje>();

  replicarNombre(nuevoNombre:string){
    this.nombre.set(nuevoNombre);
  }

  replicarPoder(nuevoPoder:number){
    this.poder.set(nuevoPoder);
  }

  insertarPersonaje(){
    if(!this.nombre() || !this.poder() || this.poder()<0){
      return;
    }

    const nuevoPersonaje:Personaje={
      id:Math.floor(Math.random()*1000),
      nombre:this.nombre(),
      poder:this.poder()
    };
    
    //this.personajes.update((list)=>[...list,nuevoPersonaje]);
    this.newCharacter.emit(nuevoPersonaje);
    this.resetCampos();



  }

  resetCampos(){
    this.nombre.set('');
    this.poder.set(0);
  }
}
