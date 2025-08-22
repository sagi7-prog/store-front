import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { CartAddRequest, ClienteArticuloDto } from '../models/cart.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private base = `${environment.apiBaseUrl}/cart`;

  constructor(private http: HttpClient) { }

  add(dto: CartAddRequest): Observable<ClienteArticuloDto[]> {
    return this.http.post<ClienteArticuloDto[]>(`${this.base}/add`, dto);
  }


  getCompras(clienteId: number): Observable<ClienteArticuloDto[]> {
    return this.http.get<ClienteArticuloDto[]>(`${this.base}/shopping/${clienteId}`);
  }
}
