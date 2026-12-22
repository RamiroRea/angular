import { Component , signal} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-counter',
  styleUrl: './counter.css',
  templateUrl: './counter.html',
})
export class CounterComponent {
  count=signal(0);
  increment(){
    this.count.set(this.count()+1);
  }
}
