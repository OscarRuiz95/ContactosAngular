import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ContactoService } from './contacto';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html'
})
export class App implements OnInit {

  contactos:any[] = [];
  nombre = '';
  numeroTelefono = '';

  constructor(private servicio: ContactoService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar() {
    this.servicio.getContactos()
      .subscribe((data:any) => {
        this.contactos = data;
      });
  }

  guardar() {
    const contacto = {
      nombre: this.nombre,
      numeroTelefono: this.numeroTelefono
    };

    this.servicio.agregar(contacto)
      .subscribe(() => {
        this.cargar();
        this.nombre = '';
        this.numeroTelefono = '';
      });
  }
}