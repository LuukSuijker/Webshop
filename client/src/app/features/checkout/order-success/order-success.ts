import { Component, inject, input } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { OrderService } from '../../../core/services/order-service';

@Component({
  selector: 'app-order-success',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './order-success.html'
})
export class OrderSuccess {
  private orderService = inject(OrderService);

  id = input.required<string>();

  order = toSignal(
    toObservable(this.id).pipe(
      switchMap(id => this.orderService.getById(Number(id)))
    )
  );
}