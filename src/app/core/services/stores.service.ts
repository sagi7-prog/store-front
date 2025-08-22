import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Store } from '../models/store.model';

@Injectable({
  providedIn: 'root'
})
export class StoresService {

  private base = `${environment.apiBaseUrl}/stores`;

  constructor(private http: HttpClient) { }

  getAll(): Observable<Store[]> {
    return this.http.get<Store[]>(this.base);
  }

  get(id: number): Observable<Store> {
    return this.http.get<Store>(`${this.base}/${id}`);
  }

  create(model: Partial<Store>) {
    return this.http.post(this.base, model);
  }

  update(model: Store) {
    return this.http.put(this.base, model);
  }

  delete(id: number) {
    return this.http.delete(`${this.base}/${id}`);
  }
}
