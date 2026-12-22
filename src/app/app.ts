import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuComponent } from './components/menu/menu';
import { EventosComponet } from './components/eventos/eventos';
import { NgModelComponent } from './components/ng-model/ng-model';
import { BookSearch } from './components/book-search/book-search';
import { ControlFlujoComponent } from './components/control-flujo/control-flujo';
import { CounterComponent } from './components/counter/counter';
import { Cart } from './components/cart/cart';
import { Logger } from './components/logger/logger';
import { Example } from './components/example/example';
import { ExampleNormal } from './components/example-normal/example-normal';
import { Mixed } from './components/mixed/mixed';

@Component({
  imports: [RouterOutlet, MenuComponent, EventosComponet, NgModelComponent, BookSearch, ControlFlujoComponent, CounterComponent, Cart, Logger, Example, ExampleNormal, Mixed],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Ejercicios de Angular');
}
