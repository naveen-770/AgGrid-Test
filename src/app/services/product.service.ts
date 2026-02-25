import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductService {
    private http = inject(HttpClient);


    getProducts(): Observable<Product[]> {
        return this.http.get<Product[]>(
            'https://cdn.jsdelivr.net/gh/naveen-770/fake-products-api@main/db.json'
        );
    }
}
