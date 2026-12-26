import { effect, Service, signal } from '@angular/core';
import { Personaje } from '../interfaces/personaje';

const loadFromLocalStorage=():Personaje[]=>{
    const personajes=localStorage.getItem('characters');
    return personajes ? JSON.parse(personajes) : [];
}

@Service()
export class Dragonball {
    personajes=signal<Personaje[]>(loadFromLocalStorage());

    saveToLocalStorage=effect(()=>{
        localStorage.setItem('characters',JSON.stringify(this.personajes()));
    });

  /*
  ,
    {id:3,nombre:'Piccolo',poder:3000},
    {id:4,nombre:'Yamcha',poder:500}
  */

   addCharacter(personaje:Personaje){
    this.personajes.update(list=>[...list,personaje]);
   } 
}
