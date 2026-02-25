import { Routes } from '@angular/router';
import { ProductGrid } from './components/product-grid/product-grid';
import { UserGrid } from './components/user-grid/user-grid';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductGrid },
  { path: 'users', component: UserGrid }
];
