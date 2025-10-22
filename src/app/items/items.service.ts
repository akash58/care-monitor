import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Item } from '../core/models/item.model';

@Injectable({
  providedIn: 'root'
})
export class ItemsService {
  private http = inject(HttpClient);

  getItems(): Observable<Item[]> {
    // Using a mock API endpoint
    return this.http.get<Item[]>('https://api.escuelajs.co/api/v1/products');
  }
}