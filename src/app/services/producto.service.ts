import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private api = 'http://localhost:3000/productos';

  constructor(private http: HttpClient) {}

  getProductos(): Observable<any> {
    return this.http.get(this.api);
  }

  crearProducto(producto: Producto): Observable<any> {
    return this.http.post(this.api, producto);
  }

  actualizarProducto(id: string, producto: Producto): Observable<any> {
    return this.http.put(`${this.api}/${id}`, producto);
  }

  eliminarProducto(id: string): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }

}