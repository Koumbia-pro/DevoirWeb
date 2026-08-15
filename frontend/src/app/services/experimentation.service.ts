import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Experimentation } from '../models/experimentation.model';

@Injectable({ providedIn: 'root' })
export class ExperimentationService {
  private readonly apiUrl = 'http://localhost:8080/api/experimentations';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Experimentation[]> {
    return this.http.get<Experimentation[]>(this.apiUrl);
  }

  getById(id: number): Observable<Experimentation> {
    return this.http.get<Experimentation>(`${this.apiUrl}/${id}`);
  }

  create(exp: Experimentation): Observable<Experimentation> {
    return this.http.post<Experimentation>(this.apiUrl, exp);
  }

  update(id: number, exp: Experimentation): Observable<Experimentation> {
    return this.http.put<Experimentation>(`${this.apiUrl}/${id}`, exp);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
