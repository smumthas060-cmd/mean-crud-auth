import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CustomerService } from '../../services/customer.service';
import { Customer } from '../../models/custmer.model';
import { MatButtonModule } from '@angular/material/button';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../services/admin.service';

@Component({
  selector: 'app-customer-edit',
  imports: [
    MatButtonModule,
    RouterModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatIconModule,
    CommonModule
  ],
  templateUrl: './customer-edit.component.html',
  styleUrl: './customer-edit.component.css'
})
export class CustomerEditComponent implements OnInit {

  private activatedRouter = inject(ActivatedRoute);
  private customerService = inject(CustomerService);
  private adminService = inject(AdminService)
  router = inject(Router)

  customer!: Customer;
  customerId: string = '';
  form!: FormGroup;
  isAdmin: boolean = false;


  ngOnInit(): void {

    const adminToken = localStorage.getItem('adminToken');
    const userId = localStorage.getItem('customerId');

    this.isAdmin = !!adminToken;

    this.customerId = this.isAdmin ? this.activatedRouter.snapshot.params['id'] : localStorage.getItem('customerId')!;
    console.log('adminToken',adminToken);
    console.log('userId',userId);
    
    this.form = new FormGroup({
      name: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      phone: new FormControl('', Validators.required)
    });

    // if (this.customerId) {
    //   this.customerService.getById(this.customerId).subscribe(
    //     (data: Customer) => {
    //       this.customer = data;
    //       this.form.patchValue(data);
    //     },
    //     error => {
    //       console.error("Error fetching customer:", error);
    //     }
    //   );
    // }

    this.loadCustomer();
  }


  loadCustomer() {
    if (this.isAdmin) {
      this.adminService.getById(this.customerId).subscribe(
        (data: Customer) => this.form.patchValue(data),
        error => console.error('Error loading customer:', error)
      );
    } else {
      this.customerService.getById(this.customerId).subscribe(
        (data: Customer) => this.form.patchValue(data),
        error => console.error('Error loading customer:', error)
      );
    }
  }


  onSubmit() {
    if (this.form.valid) {
      console.log("call from frontend");
      if (this.isAdmin) {
        this.adminService.put(this.customerId, this.form.value).subscribe({
          next: () => this.router.navigate(['/admin-dashboard']),
          error: err => console.error(err)
        });
      } else {
        this.customerService.put(this.customerId, this.form.value).subscribe({
          next: () => this.router.navigate(['/customer-home']),
          error: err => console.error(err)
        });
      }
    }

  }
}
