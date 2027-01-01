import { Routes } from '@angular/router';
import { ProductList } from './features/catalog/product-list/product-list';
import { HomePage} from './features/home/home-page/home-page';
import { ProductDetail } from './features/catalog/product-detail/product-detail';
import { CartPage } from './features/cart/cart-page/cart-page';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { CheckoutPage } from './features/checkout/checkout-page/checkout-page';
import { authGuard } from './core/guards/auth-guard';
import { OrderSuccess } from './features/checkout/order-success/order-success';
import { Payment } from './features/checkout/payment/payment';
import { OrderList } from './features/account/order-list/order-list';

export const routes: Routes = [
  { path: 'account/orders', component: OrderList, canActivate: [authGuard] },
  { path: 'checkout/pay/:id', component: Payment, canActivate: [authGuard] },
  { path: 'checkout', component: CheckoutPage, canActivate: [authGuard] },
  { path: 'checkout/success/:id', component: OrderSuccess, canActivate: [authGuard] },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: '', component: HomePage },
  { path: 'products', component: ProductList },
  { path: 'products/:id', component: ProductDetail },
  { path: 'cart', component: CartPage },
];