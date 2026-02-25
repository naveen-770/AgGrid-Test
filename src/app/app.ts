import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { MenuItem } from 'primeng/api';
import { Navbar } from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [ Navbar,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
   items: MenuItem[] = [
    { label: 'Products', routerLink: '/products' },
    { label: 'Users', routerLink: '/users' },
  ];
}
