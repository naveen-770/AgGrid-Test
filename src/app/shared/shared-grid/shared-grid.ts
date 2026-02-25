import { Component, Input } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';

@Component({
  selector: 'app-shared-grid',
  imports: [AgGridAngular],
  templateUrl: './shared-grid.html',
  styleUrl: './shared-grid.scss',
})
export class SharedGrid {
 @Input() columnDefs: ColDef[] = [];

  /** Row data for the grid */
  @Input() rowData: any[] = [];
  @Input() context: any;


  /** Default column settings */
  @Input() defaultColDef: ColDef = {
    sortable: true,
    resizable: true,
    filter: false,
  };
}
