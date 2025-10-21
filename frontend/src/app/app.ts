import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <div>
      <nav>
        <a routerLink="/home">Home</a>
        <a routerLink="/productos">Productos</a>
        <a routerLink="/contacto">Contacto</a>
      </nav>
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    nav {
      background: #333;
      padding: 10px;
      margin-bottom: 20px;
    }
    a {
      color: white;
      margin-right: 20px;
      cursor: pointer;
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
  `]
})
export class App {}