import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule
  ],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class CartComponent implements OnInit {

  items: Product[] = [];
  total: number = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.items = this.cartService.getCartItems();
    this.calculateTotal();
  }

  updateQuantity(index: number): void {

    const item = this.items[index];

    if (!item) return;

    // Prevent quantity less than 1
    if ((item.quantity || 1) < 1) {
      item.quantity = 1;
    }

    this.updateCart();
  }

  increaseQty(index: number): void {

    const item = this.items[index];

    if (!item) return;

    item.quantity = (item.quantity || 1) + 1;

    this.updateCart();
  }

  decreaseQty(index: number): void {

    const item = this.items[index];

    if (!item) return;

    if ((item.quantity || 1) > 1) {
      item.quantity = (item.quantity || 1) - 1;

      this.updateCart();
    }
  }

  removeItem(index: number): void {

    this.cartService.removeItem(index);

    this.loadCart();

    alert('Product removed from cart!');
  }

  updateCart(): void {

    this.cartService.setCartItems(this.items);

    this.calculateTotal();
  }

  calculateTotal(): void {

    this.total = this.items.reduce((sum, item) => {

      return sum + (item.price * (item.quantity || 1));

    }, 0);
  }
}