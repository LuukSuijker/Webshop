import { Component, inject, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { ProductService } from '../../../core/services/product';
import { CategoryService } from '../../../core/services/category-service';

@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss'
})
export class ProductList {
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);

  category = input<string>();

  categories = toSignal(this.categoryService.getAll(), { initialValue: [] });

  products = toSignal(
    toObservable(this.category).pipe(
      switchMap(c => this.productService.getAll(c ? Number(c) : undefined))
    ),
    { initialValue: [] }
  );
}