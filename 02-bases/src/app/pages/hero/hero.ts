import { UpperCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  templateUrl: './hero.html',
  imports:[UpperCasePipe]
})
export class Hero {

    name=signal('Irene');
    age=signal(54);


    heroDescription=computed(()=>{
        const description=`${this.name()} - ${this.age()}`;
        return description;
    });

    capitalizedName=computed(()=>{
        return this.name().toUpperCase();
    });
    /*
    getHeroDescription(){
        return `${ this.name() } - ${ this.age() }`;
    }
*/

    changeHero(){
        this.name.set('Spiderman');
        this.age.set(22);
    }

    changeAge(){
        this.age.set(60);
    }

    resetForm(){
        this.name.set('Irene');
        this.age.set(54);
    }


}