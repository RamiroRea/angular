import { Component, signal, computed } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-cart',
  styleUrl: './cart.css',
  templateUrl: './cart.html',
})
export class Cart {
  price=signal(100);
  quantity=signal(2);
  total=computed(()=>this.price()*this.quantity());
}
