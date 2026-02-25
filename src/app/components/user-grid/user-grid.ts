import { Component } from '@angular/core';
import { ColDef } from 'ag-grid-community';
import { SharedGrid } from '../../shared/shared-grid/shared-grid';

@Component({
  selector: 'app-user-grid',
  imports: [SharedGrid],
  templateUrl: './user-grid.html',
  styleUrl: './user-grid.scss',
})
export class UserGrid {
columnDefs: ColDef[] = [
    { headerName: 'ID', field: 'id' },
    { headerName: 'Name', field: 'name' },
    { headerName: 'Email', field: 'email' },
    { headerName: 'Role', field: 'role' }
  ];

  rowData = [
    { id: 1, name: 'Rahul', email: 'rahul@test.com', role: 'Admin' },
    { id: 2, name: 'Sneha', email: 'sneha@test.com', role: 'User' },
    { id: 3, name: 'Amit', email: 'amit@test.com', role: 'Manager' },
    { id: 4, name: 'Neha', email: 'neha@test.com', role: 'User' },
    { id: 5, name: 'Karan', email: 'karan@test.com', role: 'Support' }
  ];
}
