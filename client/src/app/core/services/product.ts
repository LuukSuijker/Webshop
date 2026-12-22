import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../../models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);

  getAll() {
    return this.http.get<Product[]>('/api/products');
  }

  getById(id: number) {
    return this.http.get<Product>(`/api/products/${id}`);
  }
}