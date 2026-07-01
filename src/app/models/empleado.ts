export interface Empleado {
  _id?: string;
  nombre: string;
  apellido: string;
  cedula: string;
  cargo: string;
  salario: number;
  correo: string;
  activo: boolean;
}