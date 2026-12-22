import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-menu',
  styleUrl: './menu.css',
  templateUrl: './menu.html',
})
export class MenuComponent {
  title=signal("Menu principal");
  options=signal(['Inicio', 'Acerca de', 'Contacto']);
  title2=signal("Una image de Rudolf porque es navidad")
  img=signal('rudolf.jpeg');
}
