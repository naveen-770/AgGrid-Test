import { Component, inject } from '@angular/core';
import { MenubarModule } from 'primeng/menubar';
import { SelectModule } from 'primeng/select';
import { RouterModule } from '@angular/router';
import { LocalizationService } from '../../services/localization.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [MenubarModule, RouterModule,SelectModule,FormsModule],
  templateUrl: './navbar.html',
})
export class Navbar {
  private i18n = inject(LocalizationService);

  items = [
    { label: 'Products', routerLink: '/products' },
    { label: 'Users', routerLink: '/users' }
  ];

  languages = [
    { label: 'English', value: 'en' },
    { label: 'Deutsch', value: 'de' },
    { label: 'Français', value: 'fr' }
  ];

  selectedLang: 'en' | 'de' | 'fr' = 'en';

  changeLang(lang: 'en' | 'de' | 'fr') {
    this.i18n.setLanguage(lang);
  }
}
