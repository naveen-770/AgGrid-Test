import { Injectable } from '@angular/core';

type Lang = 'en' | 'de' | 'fr';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private currentLang: Lang = 'en';

  private translations: Record<Lang, Record<string, string>> = {
    en: {
      PRODUCT: 'Product',
      ACTIVE: 'Active',
      INACTIVE: 'Inactive'
    },
    de: {
      PRODUCT: 'Produkt',
      ACTIVE: 'Aktiv',
      INACTIVE: 'Inaktiv'
    },
    fr: {
      PRODUCT: 'Produit',
      ACTIVE: 'Actif',
      INACTIVE: 'Inactif'
    }
  };

  setLanguage(lang: Lang) {
    this.currentLang = lang;
  }

  translate(key: string): string {
    return this.translations[this.currentLang][key] ?? key;
  }

  getCurrentLang() {
    return this.currentLang;
  }
}
