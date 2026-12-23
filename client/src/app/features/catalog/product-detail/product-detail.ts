import { Component, computed, inject, input, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { ProductService } from '../../../core/services/product';
import { CartService } from '../../../core/services/cart-service';
import { Product } from '../../../models/product';

@Component({
  selector: 'app-product-detail',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss'
})
export class ProductDetail {
  private productService = inject(ProductService);

  id = input.required<string>();

  private cart = inject(CartService);
  added = signal(false);

  addToCart(product: Product) {
    this.cart.add(product, this.quantity());
    this.added.set(true);
    setTimeout(() => this.added.set(false), 2000);
  }

  product = toSignal(
    toObservable(this.id).pipe(
      switchMap(id => this.productService.getById(Number(id)))
    )
  );

  quantity = signal(1);

  stockStatus = computed(() => {
    const stock = this.product()?.stock ?? 0;
    if (stock === 0) return { label: 'Uitverkocht', level: 'out' };
    if (stock <= 5)  return { label: `Nog maar ${stock} op voorraad`, level: 'low' };
    return { label: 'Op voorraad', level: 'in' };
  });

  increase() {
    const max = this.product()?.stock ?? 1;
    this.quantity.update(q => Math.min(q + 1, max));
  }

  decrease() {
    this.quantity.update(q => Math.max(q - 1, 1));
  }
}