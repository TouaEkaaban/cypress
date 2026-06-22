import {Component, inject, OnInit} from '@angular/core';
import {ServiceCustomers, Customers} from '../service-customers';
import {HttpClient} from '@angular/common/http';

@Component({
  selector: 'app-customers-component',
  imports: [],
  templateUrl: './customers-component.html',
  styleUrl: './customers-component.scss',
})
export class CustomersComponent implements OnInit {
  // private http = inject(HttpClient);
  customers: Customers[] = [];
  private customerService = inject(ServiceCustomers)
  private newCustomer: any;

  ngOnInit() {
    this.customerService.createCustomer(1).subscribe(() => {
      console.log('Client créer');
    });

    this.customerService.getCustomers().subscribe({
      next: (data) => this.customers = data,
      error: (err) => console.error('Erreur de recuperation', err)
    });

    this.customerService.getCustomerById(1).subscribe(customer => {
      console.log('Client récupéré :', customer);
      // this.selectedCustomer = customer;
    });

    this.customerService.updateCustomer(2, {
      ...(this.newCustomer),
    }).subscribe(res => {
      console.log('Client mis à jour :', res);
    });

     this.customerService.deleteCustomer(1).subscribe(() => {
       console.log('Client supprimé');
    });
  }
}


















