import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactoService } from '../contacto.service';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div>
      <h2>📧 Contacto</h2>
      <form (ngSubmit)="enviar()">
        <div>
          <label>Nombre:</label>
          <input type="text" [(ngModel)]="nombre" name="nombre" required />
        </div>
        <div>
          <label>Email:</label>
          <input type="email" [(ngModel)]="email" name="email" required />
        </div>
        <div>
          <label>Mensaje:</label>
          <textarea [(ngModel)]="mensaje" name="mensaje" required></textarea>
        </div>
        <button type="submit">Enviar</button>
      </form>
      <p *ngIf="exito()">✅ {{ exito() }}</p>
      <p *ngIf="error()">❌ Error: {{ error() }}</p>
    </div>
  `,
  styles: [`
    div { padding: 20px; }
    input, textarea { width: 100%; padding: 10px; margin: 10px 0; }
    button { padding: 10px 20px; background: blue; color: white; cursor: pointer; }
  `]
})
export class ContactoComponent {
  nombre = '';
  email = '';
  mensaje = '';
  exito = signal('');
  error = signal('');

  constructor(private contactoService: ContactoService) {}

  enviar() {
    this.contactoService.enviarMensaje({
      nombre: this.nombre,
      email: this.email,
      mensaje: this.mensaje
    }).subscribe({
      next: (res: any) => {
        this.exito.set('Mensaje enviado correctamente');
        this.nombre = '';
        this.email = '';
        this.mensaje = '';
      },
      error: (err) => this.error.set('Error al enviar mensaje')
    });
  }
}