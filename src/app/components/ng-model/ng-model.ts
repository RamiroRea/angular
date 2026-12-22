import { Component, signal} from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-ng-model',
  styleUrl: './ng-model.css',
  templateUrl: './ng-model.html',
})
export class NgModelComponent {
  userName=signal('');
  saludar(nombre: string) {
    this.userName.set(nombre);
  }
}
