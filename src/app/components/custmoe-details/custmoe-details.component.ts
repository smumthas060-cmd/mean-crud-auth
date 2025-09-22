import { CommonModule } from '@angular/common';
import { Component, Inject, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CustomerService } from '../../services/customer.service';
import { Customer } from '../../models/custmer.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-custmoe-details',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    RouterModule
  ],
  templateUrl: './custmoe-details.component.html',
  styleUrl: './custmoe-details.component.css'
})
export class CustmoeDetailsComponent implements OnInit {


  private activatedRouter = inject(ActivatedRoute);
  private customerService = inject(CustomerService);

  customer!: Customer;
  customerId!: string;
  router = inject(Router)

  ngOnInit(): void {
    this.customerId = this.activatedRouter.snapshot.params['id'];
    if (this.customerId) {
      this.customerService.getById(this.customerId).subscribe(
        data => {
          this.customer = data;
        },
        error => {
          console.error("error:", error);

        }
      )
    }
  }



  ngDeleteClick(custmer: Customer) {
    if (window.confirm("Are you sure want to delete the user " + custmer.name + "?")) {
      this.customerService.delete(custmer._id).subscribe(
        data => {
          console.log(data);
          this.router.navigate(['/customer-list'])

        },
        error => {
          console.error("error : ", error);

        }
      )
    }
  }





}
