import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Entrada } from '../models/entrada';

@Injectable({
  providedIn: 'root'
})
export class DiarioService {

  private API_URL = 'http://localhost:3000/diario';

  constructor(private http: HttpClient) { }

  obtenerEntradas(): Observable<Entrada[]> {
    return this.http.get<Entrada[]>(this.API_URL);
  }

  crearEntrada(nuevaNota: Entrada): Observable<Entrada> {
    return this.http.post<Entrada>(this.API_URL, nuevaNota);
  }
}
