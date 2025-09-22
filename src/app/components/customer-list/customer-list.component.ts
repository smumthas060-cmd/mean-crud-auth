import { Component, inject } from '@angular/core';
import { MatButtonModule, MatIconButton } from '@angular/material/button'
import { Router, RouterModule } from '@angular/router';
import { CustomerService } from '../../services/customer.service';
import { Customer } from '../../models/custmer.model';
import { CommonModule, NgFor } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-customer-list',
  imports: [
    MatButtonModule,
    RouterModule,
    NgFor,
    CommonModule,
    MatIconModule
  ],
  templateUrl: './customer-list.component.html',
  styleUrl: './customer-list.component.css'
})
export class CustomerListComponent {

  private customerService = inject(CustomerService);

  customers: Customer[] = [];
  router = inject(Router);

  ngOnInit(): void {
    this.initData();

  }

  initData(): void {
    try {
      this.customerService.get().subscribe({
        next: (data) => {
          console.log(data);
          this.customers = data;
        },
        error: (err) => {
          console.log(err);
          if (err.error.message == "user no authorized") {
            this.router.navigate(['/login'])
          }
        }
      });
    } catch (error) {
      console.error(error);

    }
  }

  ngDeleteClick(custmer: Customer) {
    if (window.confirm("Are you sure want to delete the user " + custmer.name + "?")) {
      this.customerService.delete(custmer._id).subscribe(
        data => {
          this.initData();
        },
        error => {
          console.error("error : ", error);
        }
      )
    }
  }

  logout() {
    if (window.confirm("Are you sure to logout")) {
      localStorage.clear();
      this.router.navigate(['/login']);

    }
  }

}
