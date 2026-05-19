import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { Product } from '../../models/product';

@Component({
  selector: 'app-product-item',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './product-item.html',
  styleUrl: './product-item.css'
})
export class ProductItemComponent {

  @Input() product!: Product;

  @Output() addProduct = new EventEmitter<Product>();

  quantity = 1;

  increase() {
    if (this.quantity < 5) {
      this.quantity++;
    }
  }

  decrease() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(): void {

    const productWithQuantity = {
      ...this.product,
      quantity: this.quantity
    };

    this.addProduct.emit(productWithQuantity);
  }
}