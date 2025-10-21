import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ContactoService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  enviarMensaje(datos: any) {
    return this.http.post(`${this.apiUrl}/contacto`, datos);
  }
}