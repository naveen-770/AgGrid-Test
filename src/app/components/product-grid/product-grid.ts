import { Component } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { ActionsCellComponent } from '../cells/actions-cell.component';
import { ImageCellComponent } from '../cells/image-cell.component';
import { StatusCell } from '../status-cell/status-cell';
import { I18nService } from '../../services/localization.service';

@Component({
  selector: 'app-product-grid',
  imports: [AgGridAngular, StatusCell],
  templateUrl: './product-grid.html',
  styleUrl: './product-grid.scss',
})
export class ProductGrid {
  originalData: Product[] = [];
rowData: Product[] = [];
  selectedLang = 'en';

  colDefs: ColDef<Product>[] = [
  {
    headerName: 'Category',
    field: 'categoryName',
    
  },
  {
    headerName: 'Image',
    field: 'imageUrl',
    cellRenderer: ImageCellComponent,
   
  },
  {
    headerName: 'Name (Translated)',
    field: 'localizedProductName',
  
  },
  {
    headerName: 'Formatted Price',
    field: 'price',
    valueFormatter: p =>
      `₹ ${p.value.toFixed(2)} (${p.data?.quantityInStock} pcs)`
  },
  {
    headerName: 'Status',
    field: 'isActive',
    cellRenderer: StatusCell
  },
  {
    headerName: 'Warehouse',
    valueGetter: p =>
      `${p.data?.warehouseName}\n${p.data?.warehouseAddress}`
  },
  {
    headerName: 'Language',
    field: 'languageCode'
  },
  {
    headerName: 'Actions',
    cellRenderer: ActionsCellComponent,
    
  }
];


  defaultColDef: ColDef = {
    sortable: true,
    resizable: true
  };

  constructor(private productService: ProductService, private i18n: I18nService) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.productService.getProducts().subscribe(data => {
      this.originalData = data;                // keep raw
      this.rowData = this.localizeRows(data); // localize for grid
    });
  }

  changeLang(lang: 'en' | 'de' | 'fr') {
    this.selectedLang = lang;
    this.i18n.setLanguage(lang);
    this.rowData = this.localizeRows(this.originalData);
  }

  localizeRows(rows: Product[]) {
    return rows.map(row => ({
      ...row,
      localizedProductName: this.getTranslatedProductName(row)
    }));
  }

   getTranslatedProductName(row: Product) {
    return `${this.i18n.translate('PRODUCT')} ${row.productName}`;
  }

  
}