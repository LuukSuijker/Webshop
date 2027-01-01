import { Component, inject } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { OrderService } from '../../../core/services/order-service';

@Component({
  selector: 'app-order-list',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './order-list.html',
  styleUrl: './order-list.scss'
})
export class OrderList {
  private orderService = inject(OrderService);

  orders = toSignal(this.orderService.getMine());

  statusLabels: Record<string, string> = {
    Pending: 'Wacht op betaling',
    Paid: 'Betaald',
    Shipped: 'Verzonden',
    Cancelled: 'Geannuleerd'
  };
}