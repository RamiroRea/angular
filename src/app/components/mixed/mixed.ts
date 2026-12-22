import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-mixed',
  styleUrl: './mixed.css',
  templateUrl: './mixed.html',
})
export class Mixed {
  userName= signal('');
  readonly appName="Otra aplicación de prueba";
}
