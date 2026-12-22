import { Component, signal } from '@angular/core';

interface Libro{
  id:string;
  titulo:string;
  autor:string;
}

@Component({
  imports: [],
  selector: 'app-control-flujo',
  styleUrl: './control-flujo.css',
  templateUrl: './control-flujo.html',
})

export class ControlFlujoComponent {
  items=signal(['Angular', 'React', 'Vue']);
  //items:string[]=['Angular', 'React', 'Vue'];

  libros= signal<Libro[]>([
    {id:'1', titulo:"El ruido y la furia", autor:"William Faulkner"},
    {id:'2', titulo:"Esperando a los bárbaros", autor:"JM Coetzee"},
    {id:'3', titulo:"Rayuela", autor:"Julio Cortázar"},
  ]);

}
