import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-details.html',
  styleUrls: ['./product-details.css']
})
export class ProductDetailsComponent implements OnInit {

  product?: Product;

constructor(
  private route: ActivatedRoute,
  private productService: ProductService,
  private router: Router,
  private cartService: CartService
) {}
quantity: number = 1;
increase() {
  this.quantity++;
}

decrease() {
  if (this.quantity > 1) {
    this.quantity--;
  }
}

addToCart() {
  if (!this.product) return;

  this.cartService.addToCart({
    ...this.product,
    quantity: this.quantity
  });

   alert('Added to cart!');
}

goBack() {
  this.router.navigate(['/']);
}
  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    console.log('ID FROM URL:', id);

    this.productService.getProducts().subscribe({

      next: (products) => {

        console.log('ALL PRODUCTS:', products);

        this.product = products.find(
          p => Number(p.id) === id
        );

        console.log('FOUND PRODUCT:', this.product);
      },

      error: (err) => {
        console.log('ERROR:', err);
      }

    });
  }
}