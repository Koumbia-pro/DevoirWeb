import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ModeleML } from '../models/modele-ml.model';

@Injectable({ providedIn: 'root' })
export class ModeleMLService {
  private readonly apiUrl = 'http://localhost:8080/api/modeles';

  constructor(private http: HttpClient) {}

  getAll(): Observable<ModeleML[]> {
    return this.http.get<ModeleML[]>(this.apiUrl);
  }

  getById(id: number): Observable<ModeleML> {
    return this.http.get<ModeleML>(`${this.apiUrl}/${id}`);
  }

  create(modele: ModeleML): Observable<ModeleML> {
    return this.http.post<ModeleML>(this.apiUrl, modele);
  }

  update(id: number, modele: ModeleML): Observable<ModeleML> {
    return this.http.put<ModeleML>(`${this.apiUrl}/${id}`, modele);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
