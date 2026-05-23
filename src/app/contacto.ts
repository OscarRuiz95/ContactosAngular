import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ContactoService {

  private api = 'http://localhost:5272/api/contactos';

  private headers = new HttpHeaders({
    'X-API-KEY': '123456'
  });

  constructor(private http: HttpClient) {}

  getContactos() {
    return this.http.get(this.api, {
      headers: this.headers
    });
  }

  agregar(contacto:any) {
    return this.http.post(this.api, contacto, {
      headers: this.headers
    });
  }
}