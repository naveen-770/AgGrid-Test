import { Component, inject } from '@angular/core';
import { ColDef, GridApi, GridReadyEvent } from 'ag-grid-community';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SharedGrid } from '../../shared/shared-grid/shared-grid';
import { ActionsCellComponent } from '../cells/actions-cell.component';
import { ProductService } from '../../services/product.service';
import { LocalizationService } from '../../services/localization.service';
import { Product } from '../../models/product.model';
import { StatusCell } from '../status-cell/status-cell';
import { ImageCellComponent } from '../cells/image-cell.component';

@Component({
  selector: 'app-product-grid',
  standalone: true,
  imports: [
    CommonModule,
    SharedGrid,
    DialogModule,
    ButtonModule,
    ReactiveFormsModule
  ],
  templateUrl: './product-grid.html'
})
export class ProductGrid {

  private productService = inject(ProductService);
  private i18n = inject(LocalizationService);
  private fb = inject(FormBuilder);

  originalData: Product[] = [];
  rowData: Product[] = [];
  selectedLang: 'en' | 'de' | 'fr' = 'en';

  editDialogVisible = false;
  deleteDialogVisible = false;
  deleting = false;

  selectedProduct!: Product;
  editForm!: FormGroup;


  defaultColDef: ColDef = { sortable: true, resizable: true };
   gridApi!: GridApi;

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
  }

  colDefs: ColDef<Product>[] = [
    { headerName: 'Category', field: 'categoryName' },

    {
      headerName: 'Image',
      field: 'imageUrl',
      cellRenderer: ImageCellComponent,

    },

    {
      headerName: 'Name',
      field: 'localizedProductName'
    },

    { headerName: 'Formatted Price', 
      field: 'price', 
      valueFormatter: p => `₹${p.value.toFixed(2)} (${p.data?.quantityInStock} pcs)` 
    },

    {
      headerName: 'Status',
      field: 'isActive',
      cellRenderer: StatusCell
    },

    {
      headerName: 'Warehouse',
      valueGetter: p =>
        `${p.data?.warehouseName} - ${p.data?.warehouseAddress}`
    },

    { headerName: 'Lang', field: 'languageCode' },

    {
      headerName: 'Actions',
      cellRenderer: ActionsCellComponent,
     
    }
  ];


  gridContext = {
    editRow: (row: Product) => {
      console.log('this happenedS')
      this.openEditDialog(row)},
    deleteRow: (row: Product) => this.openDeleteDialog(row)
  };


  ngOnInit(): void {
     this.i18n.lang$.subscribe(() => {
      // 🔥 only refresh once per language change
      this.rowData = this.localizeRows(this.originalData);
      this.gridApi?.refreshCells({ force: true });
    });
    this.loadData();

    this.editForm = this.fb.group({
      productName: [''],
      price: [''],
      categoryName: [''],
      languageCode: ['']
    });
  }

  loadData(): void {
    this.productService.getProducts().subscribe((data: Product[]) => {
      this.originalData = data;
      this.rowData = this.localizeRows(data);
    });
  }


 

  localizeRows(rows: Product[]): Product[] {
    return rows.map(row => ({
      ...row,
      localizedProductName: this.getTranslatedProductName(row)
    }));
  }

  getTranslatedProductName(row: Product): string {
    return `${this.i18n.translate('PRODUCT')} ${row.productName}`;
  }

  openEditDialog(row: Product): void {
    this.selectedProduct = row;
    this.editForm.patchValue(row);
    this.editDialogVisible = true;
  }

  saveProduct(): void {
    Object.assign(this.selectedProduct, this.editForm.value);
    this.editDialogVisible = false;

    // re-localize after edit
    this.rowData = this.localizeRows(this.originalData);
  }

  openDeleteDialog(row: Product): void {
    this.selectedProduct = row;
    this.deleteDialogVisible = true;
  }

  confirmDelete(): void {
    this.deleting = true;

    setTimeout(() => {
      this.originalData = this.originalData.filter(p => p !== this.selectedProduct);
      this.rowData = this.localizeRows(this.originalData);
      this.deleting = false;
      this.deleteDialogVisible = false;
    }, 1500);
  }
}
