import { Routes } from '@angular/router';
import { ProductList } from './features/catalog/product-list/product-list';
import { HomePage} from './features/home/home-page/home-page';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'products', component: ProductList }
];