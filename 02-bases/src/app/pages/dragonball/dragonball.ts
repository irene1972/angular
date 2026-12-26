import { Component, computed, signal } from '@angular/core';

interface Character{
  id:number;
  name:string;
  power:number;
}

@Component({
  imports: [],
  selector: 'app-dragonball',
  styleUrl: './dragonball.css',
  templateUrl: './dragonball.html',
})
export class Dragonball {

  name=signal('Gohan');
  power=signal(100);

  characters=signal<Character[]>([
    {id:1, name:'', power:0}
  ]);

  /*
  ,
    {id:2, name:'Vegeta', power:8000},
    {id:3, name:'Piccolo', power:3000},
    {id:4, name:'Yamcha', power:500}
  */

  powerClasses=computed(()=>{
    return {};
  });

  addCharacter(){
    if(!this.name() || !this.power() || this.power()<=0){
      return;
    }

    const newCharacter:Character={
      id:this.characters().length+1,
      name:this.name(),
      power:this.power()
    }

    //this.characters().push(newCharacter);
    this.characters.update((list)=>[...list,newCharacter]);

    this.resetFields();
  }

  resetFields(){
    this.name.set('');
    this.power.set(0);
  }
}
