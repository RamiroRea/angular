import { Component, signal, computed, effect } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-example',
  styleUrl: './example.css',
  templateUrl: './example.html',
})
export class Example {
  count=signal(0);
  doubleCount=computed(()=>this.count()*2);
  increment(){
    this.count.update(v=>v+1);
  }
  constructor(){
    effect(()=>{
      console.log("Count actualizado: ", this.count());
    })
  }
}
