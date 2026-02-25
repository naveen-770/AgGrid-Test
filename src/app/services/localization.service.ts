import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LocalizationService {
  private currentLang = 'en';

  private langSubject = new BehaviorSubject<string>('en');
  lang$ = this.langSubject.asObservable();

  private translations: any = {
    en: { PRODUCT: 'Product', ACTIVE: 'Active', INACTIVE: 'Inactive' },
    de: { PRODUCT: 'Produkt', ACTIVE: 'Aktiv', INACTIVE: 'Inaktiv' },
    fr: { PRODUCT: 'Produit', ACTIVE: 'Actif', INACTIVE: 'Inactif' }
  };

  setLanguage(lang: string): void {
    this.currentLang = lang;
    this.langSubject.next(lang);
  }

  translate(key: string): string {
    return this.translations[this.currentLang][key] || key;
  }

  getCurrentLanguage(): string {
    return this.currentLang;
  }
}