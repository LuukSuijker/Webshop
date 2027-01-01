import { Routes } from '@angular/router';
import { ProductList } from './features/catalog/product-list/product-list';
import { HomePage} from './features/home/home-page/home-page';
import { ProductDetail } from './features/catalog/product-detail/product-detail';
import { CartPage } from './features/cart/cart-page/cart-page';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: '', component: HomePage },
  { path: 'products', component: ProductList },
  { path: 'products/:id', component: ProductDetail },
  { path: 'cart', component: CartPage },
];