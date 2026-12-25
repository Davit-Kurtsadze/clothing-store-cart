import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
  image: string;
  name: string;
  price: string;
  original_price?: string;
  is_new: boolean;
  is_discounted: boolean;
  discount_percentage?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private dataUrl = '/data.json';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<any> {
    return this.http.get<any>(this.dataUrl);
  }
}