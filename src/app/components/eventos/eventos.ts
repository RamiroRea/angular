import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-eventos',
  styleUrl: './eventos.css',
  templateUrl: './eventos.html',
})
export class EventosComponet {

  mensaje = signal('');
  updateText(e:Event){
    this.mensaje.set((e.target as HTMLInputElement).value);
  }

  showMessage(){
    alert("Has pulsado el botón");
  }

  sayHello(nombre: string){
    alert(`Hola, ${nombre}`);
  }

}
