import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Article } from '../models/article.model';

@Injectable({
  providedIn: 'root'
})
export class ArticlesService {

  private base = `${environment.apiBaseUrl}/articles`;

  constructor(private http: HttpClient) { }

  getAll(): Observable<Article[]> {
    return this.http.get<Article[]>(this.base);
  }

  get(id: number): Observable<Article> {
    return this.http.get<Article>(`${this.base}/${id}`);
  }

  create(model: Partial<Article>) {
    return this.http.post(this.base, model);
  }

  update(model: Article) {
    return this.http.put(this.base, model);
  }

  delete(id: number) {
    return this.http.delete(`${this.base}/${id}`);
  }
}
