import { Component } from '@angular/core';
import { ICellRenderer } from 'ag-grid-community';
import { ButtonModule } from 'primeng/button';

@Component({
  standalone: true,
  imports: [ ButtonModule,],
  template: `
  <button
  pButton
  type="button"
  icon="pi pi-pencil"
  class="p-button-rounded p-button-text p-button-sm"
  (click)="edit()">
</button>

<button
  pButton
  type="button"
  icon="pi pi-trash"
  class="p-button-rounded p-button-text p-button-sm p-button-danger"
  (click)="del()">
</button>
  `
})
export class ActionsCellComponent implements ICellRenderer {
    params: any;

  agInit(params: any): void {
    this.params = params;
  }

  refresh(): boolean {
    return false;
  }

  edit() {
    console.log(this.params)
    this.params.context.editRow(this.params.data);
  }

  del() {
    this.params.context.deleteRow(this.params.data);
  }
}
