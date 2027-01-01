import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart-service';
import { OrderService } from '../../../core/services/order-service';

@Component({
  selector: 'app-checkout-page',
  imports: [ReactiveFormsModule, CurrencyPipe, RouterLink],
  templateUrl: './checkout-page.html',
  styleUrl: './checkout-page.scss'
})
export class CheckoutPage {
  cart = inject(CartService);
  private orderService = inject(OrderService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  error = signal<string | null>(null);
  loading = signal(false);

  form = this.fb.nonNullable.group({
    fullName:    ['', Validators.required],
    street:      ['', Validators.required],
    houseNumber: ['', Validators.required],
    postalCode:  ['', [Validators.required, Validators.pattern(/^[1-9][0-9]{3}\s?[A-Za-z]{2}$/)]],
    city:        ['', Validators.required]
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    this.error.set(null);

    const request = {
      items: this.cart.cartItems().map(i => ({ productId: i.product.id, quantity: i.quantity })),
      shippingAddress: this.form.getRawValue()
    };

    this.orderService.place(request).subscribe({
      next: order => {
        this.cart.clear();
        this.router.navigate(['/checkout/success', order.id]);
      },
      error: err => {
        this.error.set(err.error?.message ?? 'Bestellen is mislukt. Probeer het opnieuw.');
        this.loading.set(false);
      }
    });
  }
}