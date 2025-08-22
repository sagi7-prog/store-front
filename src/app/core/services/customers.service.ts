import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Customer } from '../models/customer.model';

@Injectable({
  providedIn: 'root'
})
export class CustomersService {

  private base = `${environment.apiBaseUrl}/customers`;

  constructor(private http: HttpClient) { }

  getAll(): Observable<Customer[]> {
    return this.http.get<Customer[]>(this.base);
  }

  get(id: number): Observable<Customer> {
    return this.http.get<Customer>(`${this.base}/${id}`);
  }

  create(model: Partial<Customer>) {
    return this.http.post(this.base, model);
  }

  update(model: Customer) {
    return this.http.put(this.base, model);
  }

  delete(id: number) {
    return this.http.delete(`${this.base}/${id}`);
  }
}
