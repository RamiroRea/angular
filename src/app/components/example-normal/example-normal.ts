import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-example-normal',
  styleUrl: './example-normal.css',
  templateUrl: './example-normal.html',
})
export class ExampleNormal {
  readonly appName="Mi aplicación de prueba";
  readonly currentYear= new Date().getFullYear();
}
