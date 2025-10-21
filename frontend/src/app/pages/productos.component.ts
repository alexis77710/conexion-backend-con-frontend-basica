import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductosService } from '../productos.service';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <h2>🛍️ Productos</h2>
      <table border="1" cellpadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Precio</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let producto of productos()">
            <td>{{ producto.id }}</td>
            <td>{{ producto.nombre }}</td>
            <td>\${{ producto.precio }}</td>
          </tr>
        </tbody>
      </table>
      <p *ngIf="error()">Error: {{ error() }}</p>
    </div>
  `
})
export class ProductosComponent implements OnInit {
  productos = signal<any[]>([]);
  error = signal('');

  constructor(private productosService: ProductosService) {}

  ngOnInit() {
    this.productosService.obtenerProductos().subscribe({
      next: (data: any) => this.productos.set(data),
      error: (err) => this.error.set('Error al cargar productos')
    });
  }
}