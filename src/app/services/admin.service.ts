import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Customer } from '../models/custmer.model'

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private api = 'http://localhost:3001/api/admin';

  constructor(private http: HttpClient) { }

  login(email: string, password: string): Observable<{ message: string, token: string }> {
    console.log('service');
    const loginData = { email, password };
    return this.http.post<{ message: string, token: string }>(this.api + '/adminLogin', loginData)
  }
  get(): Observable<Customer[]> {
    const token = localStorage.getItem('adminToken');
    console.log("get dashboard");
    const headers = new HttpHeaders().set("authorization", `Bearer ${token}`);
    return this.http.get<Customer[]>(this.api + '/dashboard', { headers });
  }

  getById(id: string): Observable<Customer> {
    return this.http.get<Customer>(this.api + "/edit/" + id)
  }

  post(custmer: Customer): Observable<Customer> {
    return this.http.post<Customer>(this.api, custmer)
  }

  put(id: string, customer: Customer): Observable<Customer> {
    return this.http.put<Customer>(this.api + "/" + id, customer)
  }

  delete(id: string): Observable<Customer[]> {
    return this.http.delete<Customer[]>(this.api + "/" + id)
  }

}
