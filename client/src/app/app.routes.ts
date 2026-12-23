import { Routes } from '@angular/router';
import { ProductList } from './features/catalog/product-list/product-list';
import { HomePage} from './features/home/home-page/home-page';
import { ProductDetail } from './features/catalog/product-detail/product-detail';
import { CartPage } from './features/cart/cart-page/cart-page';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'products', component: ProductList },
  { path: 'products/:id', component: ProductDetail },
  { path: 'cart', component: CartPage },
];