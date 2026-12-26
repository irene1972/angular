import { Component, signal } from '@angular/core';

@Component({
  templateUrl: './counter.html',
})
export class Counter {
  counter:number=10;
  counterSignal=signal(10);
  
  constructor(){
    setInterval(()=>{
      //this.counter+=1;
      this.counterSignal.update((current)=>{
        return current+1;
      });
    },2000);
  }

  increaseBy(value:number){
    this.counter+=value;
  }

  resetCounter(){
    this.counter=0;
  }


  increaseBySignal(value:number){
    //this.counterSignal.set(this.counterSignal()+value);
    //this.counterSignal.update((current)=>current+value);
    this.counterSignal.update((current)=>{
      return current+value;
    });
  }

   resetCounterSignal(){
    this.counterSignal.set(0);
  }

}