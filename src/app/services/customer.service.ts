import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Customer } from '../models/custmer.model';
import { identity, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private api = "http://localhost:3001/api/customers"

  constructor(
    private http: HttpClient
  ) { }

  get(): Observable<Customer[]> {
    return this.http.get<Customer[]>(this.api)
  }
  getById(id: string): Observable<Customer> {
    return this.http.get<Customer>(this.api + "/" + id)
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
  login(email: string, password: string): Observable<{ token: string,customer: Customer}> {
    const loginData = { email, password };
    console.log("from the service", loginData);
    return this.http.post<{ token: string, customer: Customer }>(this.api + "/login", loginData)
  }
  signin(customer: { name: string; email: string; password: string }): Observable<{ message: string }> {
    console.log("from the service (signup)", customer);
    return this.http.post<{ message: string }>(this.api + "/signin", customer);
  }
}
