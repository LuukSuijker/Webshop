import { Component, inject, input, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { OrderService } from '../../../core/services/order-service';

@Component({
  selector: 'app-payment',
  imports: [CurrencyPipe],
  templateUrl: './payment.html',
  styleUrl: './payment.scss'
})
export class Payment {
  private orderService = inject(OrderService);
  private router = inject(Router);

  id = input.required<string>();
  loading = signal(false);

  order = toSignal(
    toObservable(this.id).pipe(
      switchMap(id => this.orderService.getById(Number(id)))
    )
  );

  pay(success: boolean) {
    this.loading.set(true);
    this.orderService.pay(Number(this.id()), success).subscribe({
      next: () => this.router.navigate(['/checkout/success', this.id()]),
      error: () => this.router.navigate(['/checkout/success', this.id()])
    });
  }
}