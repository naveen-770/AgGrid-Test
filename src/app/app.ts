import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';
import { ProductGrid } from './components/product-grid/product-grid';
interface RowData {
  id: number;
  name: string;
  role: string;
}
@Component({
  selector: 'app-root',
  imports: [ ProductGrid],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  
}
