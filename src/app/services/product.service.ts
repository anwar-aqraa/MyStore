import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product';
import { of, tap } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) {}

 private products: Product[] = [];

getProducts(): Observable<Product[]> {
  if (this.products.length > 0) {
    return of(this.products);
  }

  return this.http.get<Product[]>('assets/data.json').pipe(
    tap(data => this.products = data)
  );
}
}