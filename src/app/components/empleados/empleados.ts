import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmpleadoService } from '../../services/empleado.service';
import { Empleado } from '../../models/empleado';

@Component({
  selector: 'app-empleados',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './empleados.html',
  styleUrl: './empleados.css'
})
export class Empleados implements OnInit {

  empleados: Empleado[] = [];

  empleado: Empleado = {
    nombre: '',
    apellido: '',
    cedula: '',
    cargo: '',
    salario: 0,
    correo: '',
    activo: true
  };

  editando = false;

  constructor(private empleadoService: EmpleadoService) {}

  ngOnInit(): void {
    this.obtenerEmpleados();
  }

  obtenerEmpleados(): void {

    this.empleadoService.getEmpleados().subscribe({

      next: (resp: any) => {

        console.log('Respuesta API:', resp);

        if (resp.empleados) {
          this.empleados = resp.empleados;
        } else if (Array.isArray(resp)) {
          this.empleados = resp;
        } else {
          this.empleados = [];
        }

        console.log('Empleados:', this.empleados);

      },

      error: (error) => {
        console.error('Error al obtener empleados', error);
      }

    });

  }

  guardar(): void {

    if (this.editando && this.empleado._id) {

      this.empleadoService.actualizarEmpleado(this.empleado._id, this.empleado)
        .subscribe({
          next: () => {
            this.obtenerEmpleados();
            this.limpiar();
          },
          error: err => console.error(err)
        });

    } else {

      this.empleadoService.crearEmpleado(this.empleado)
        .subscribe({
          next: () => {
            this.obtenerEmpleados();
            this.limpiar();
          },
          error: err => console.error(err)
        });

    }

  }

  editar(emp: Empleado): void {
    this.editando = true;
    this.empleado = { ...emp };
  }

  eliminar(id: string): void {

    this.empleadoService.eliminarEmpleado(id)
      .subscribe({
        next: () => {
          this.obtenerEmpleados();
        },
        error: err => console.error(err)
      });

  }

  limpiar(): void {

    this.editando = false;

    this.empleado = {
      nombre: '',
      apellido: '',
      cedula: '',
      cargo: '',
      salario: 0,
      correo: '',
      activo: true
    };

  }

}