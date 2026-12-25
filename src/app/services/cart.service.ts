import { Injectable } from '@angular/core';
import { Product } from './products.service';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: CartItem[] = [];

  constructor() {}

  addToCart(product: Product): void {
    const existingItem = this.cartItems.find(item => item.product.name === product.name);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.cartItems.push({ product, quantity: 1 });
    }
    console.log('Cart items:', this.cartItems); 
  }

  getCartItems(): CartItem[] {
    return this.cartItems;
  }

  updateQuantity(productName: string, quantity: number): void {
    const item = this.cartItems.find(item => item.product.name === productName);
    if (item) {
      item.quantity = quantity > 0 ? quantity : 1;
    }
  }

  removeFromCart(productName: string): void {
    this.cartItems = this.cartItems.filter(item => item.product.name !== productName);
  }
  
  clearCart(): void {
    this.cartItems = [];
  }

  getTotalPrice(): number {
    return this.cartItems.reduce((total, item) => {
      const price = parseFloat(item.product.price.replace('$', ''));
      return total + price * item.quantity;
    }, 0);
  }
}