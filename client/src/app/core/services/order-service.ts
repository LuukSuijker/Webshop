import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Order, PlaceOrderRequest } from '../../models/order';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private http = inject(HttpClient);

  place(request: PlaceOrderRequest) {
    return this.http.post<Order>('/api/orders', request);
  }

  getMine() {
    return this.http.get<Order[]>('/api/orders/mine');
  }

  getById(id: number) {
    return this.http.get<Order>(`/api/orders/${id}`);
  }

  pay(id: number, success: boolean) {
    return this.http.post<Order>(`/api/orders/${id}/pay`, { success });
  }
}