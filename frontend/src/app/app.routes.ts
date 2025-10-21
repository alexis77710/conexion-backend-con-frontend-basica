import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { ProductosComponent } from './pages/productos.component';
import { ContactoComponent } from './pages/contacto.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'productos', component: ProductosComponent },
  { path: 'contacto', component: ContactoComponent },
  { path: '**', redirectTo: 'home' } // Ruta por defecto
];