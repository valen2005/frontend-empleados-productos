import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { Empleados } from './components/empleados/empleados';
import { Productos } from './components/productos/productos';
import { Contacto } from './components/contacto/contacto';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'empleados', component: Empleados },
  { path: 'productos', component: Productos },
  { path: 'contacto', component: Contacto },
];