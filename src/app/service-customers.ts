import {Injectable, inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';


export interface Customers {
id: number;
  SalesRepEmployeeNum: number;
  Name: string;
  lastName: string;
  FirstName: string;
  Phone: string;
  Address1: string;
  Address2: string;
  City: string;
  State: string;
  PostalCode: number;
  Country: string;
  CreditLimit: number;
}

@Injectable({
  providedIn: 'root',
})
export class ServiceCustomers {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3001/customers';


  // create un customers
  createCustomer(customer: number) {
    return this.http.post<Customers>(this.apiUrl, customer)
  }

  getCustomers(): Observable<Customers[]> {
    return this.http.get<Customers[]>(this.apiUrl);
  }

  // READ : récupérer un client par ID
  getCustomerById(id: number): Observable<Customers> {
    return this.http.get<Customers>(`${this.apiUrl}/${id}`);
  }

  // UPDATE modifier un customers
  updateCustomer(id: number, customer: Customers): Observable<Customers> {
    return this.http.put<Customers>(`${this.apiUrl}/${id}`, customer);
  }

  // DELETE : supprimer un client
  deleteCustomer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

}






