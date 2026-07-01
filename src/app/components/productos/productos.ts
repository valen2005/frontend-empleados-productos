import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos implements OnInit {

  productos: Producto[] = [];

  producto: Producto = {
    nombre: '',
    descripcion: '',
    categoria: '',
    precio: 0,
    stock: 0
  };

  editando = false;

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.obtenerProductos();
  }

  obtenerProductos(): void {
    this.productoService.getProductos().subscribe({
      next: (resp: any) => {
        this.productos = resp.productos;
      },
      error: (err: any) => {
        console.error(err);
      }
    });
  }

  guardar(): void {

    if (this.editando && this.producto._id) {

      this.productoService.actualizarProducto(this.producto._id, this.producto)
        .subscribe({
          next: () => {
            this.obtenerProductos();
            this.limpiar();
          },
          error: (err: any) => console.error(err)
        });

    } else {

      this.productoService.crearProducto(this.producto)
        .subscribe({
          next: () => {
            this.obtenerProductos();
            this.limpiar();
          },
          error: (err: any) => console.error(err)
        });

    }

  }

  editar(prod: Producto): void {
    this.editando = true;
    this.producto = { ...prod };
  }

  eliminar(id: string): void {
    this.productoService.eliminarProducto(id)
      .subscribe({
        next: () => {
          this.obtenerProductos();
        },
        error: (err: any) => console.error(err)
      });
  }

  limpiar(): void {

    this.editando = false;

    this.producto = {
      nombre: '',
      descripcion: '',
      categoria: '',
      precio: 0,
      stock: 0
    };

  }

}