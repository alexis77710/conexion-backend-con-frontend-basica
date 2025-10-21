import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsuariosService } from '../usuarios.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <h2>🏠 Home - Lista de Usuarios</h2>
      <ul>
        <li *ngFor="let usuario of usuarios()">
          {{ usuario.id }} - {{ usuario.nombre }}
        </li>
      </ul>
      <p *ngIf="error()">Error: {{ error() }}</p>
    </div>
  `
})
export class HomeComponent implements OnInit {
  usuarios = signal<any[]>([]);
  error = signal('');

  constructor(private usuariosService: UsuariosService) {}

  ngOnInit() {
    this.usuariosService.obtenerUsuarios().subscribe({
      next: (data: any) => this.usuarios.set(data),
      error: (err) => this.error.set('Error al cargar usuarios')
    });
  }
}