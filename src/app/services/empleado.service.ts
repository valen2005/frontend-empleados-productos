import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Empleado } from '../models/empleado';

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {

  private api = 'http://localhost:3000/empleados';

  constructor(private http: HttpClient) { }

  getEmpleados(): Observable<any> {
    return this.http.get(this.api);
  }

  crearEmpleado(empleado: Empleado): Observable<any> {
    return this.http.post(this.api, empleado);
  }

  actualizarEmpleado(id: string, empleado: Empleado): Observable<any> {
    return this.http.put(`${this.api}/${id}`, empleado);
  }

  eliminarEmpleado(id: string): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }

}