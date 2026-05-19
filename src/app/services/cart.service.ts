import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItems: Product[] = [];

  getCartItems(): Product[] {
    return this.cartItems;
  }

  setCartItems(items: Product[]): void {
    this.cartItems = items;
  }

  addToCart(product: Product): void {

    const existing = this.cartItems.find(p => p.id === product.id);

    if (existing) {
      existing.quantity = (existing.quantity || 1) + (product.quantity || 1);
    } else {
      this.cartItems.push(product);
    }
  }

  removeItem(index: number): void {
    this.cartItems.splice(index, 1);
  }

  getTotal(): number {
    return this.cartItems.reduce((sum, item) => {
      return sum + item.price * (item.quantity || 1);
    }, 0);
  }
}