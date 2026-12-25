import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService, CartItem } from '../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  constructor(public cartService: CartService) {}

  updateQuantity(item: CartItem, quantity: number): void {
    if (quantity < 1) return;
    this.cartService.updateQuantity(item.product.name, quantity);
  }

  removeItem(productName: string): void {
    this.cartService.removeFromCart(productName);
  }

  getTotal(): number {
    return this.cartService.getTotalPrice();
  }

  getSubtotal(): number {
    return this.cartService.getTotalPrice();
  }

  getDeliveryFee(): number {
    return 15;
  }

  getDiscount(): number {
    const subtotal = this.getSubtotal();
    return subtotal * 0.2; // 20% discount
  }

  getFinalTotal(): number {
    return this.getSubtotal() - this.getDiscount() + this.getDeliveryFee();
  }
}