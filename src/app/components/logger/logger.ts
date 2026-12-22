import { Component, effect, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-logger',
  styleUrl: './logger.css',
  templateUrl: './logger.html',
})
export class Logger {
  message=signal('Inicializando...');
  constructor(){
    effect(()=>{
      console.log(`Mensaje cambiado: ${this.message()}`);
    })
  }
}
