import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { ProductItemComponent } from '../product-item/product-item';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    ProductItemComponent
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductListComponent implements OnInit {

  products: Product[] = [];

  constructor(private productService: ProductService, private cartService: CartService) {}

  addToCart(product: Product) {

  this.cartService.addToCart(product);

  alert('Added to cart!');
}

  ngOnInit(): void {

    this.productService.getProducts()
      .subscribe(data => {
        this.products = data;
      });
  }
}