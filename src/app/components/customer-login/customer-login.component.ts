import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';  // <-- Import this
import { Router, RouterModule } from '@angular/router';
import { CustomerService } from '../../services/customer.service';
import { DOCUMENT } from '@angular/common';
import { Customer } from '../../models/custmer.model';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2'; // <-- Import SweetAlert2


@Component({
  selector: 'app-customer-login',
  imports: [
    RouterModule,
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl: './customer-login.component.html',
  styleUrl: './customer-login.component.css'
})
export class CustomerLoginComponent implements OnInit {

  private customerService = inject(CustomerService);
  private readonly localStorage = inject(DOCUMENT)?.defaultView?.localStorage;

  router = inject(Router);
  loading = false;
  message = "";

  form!: FormGroup;

  ngOnInit(): void {

    this.form = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required])
    });

  }

  constructor( private toastr : ToastrService){

  }

  toastrbtn(){
          this.toastr.success("Success login", "Successful!!!", )
  }

  onLogin() {
    
    if (this.form.valid) {
      this.loading = true;
      const { email, password } = this.form.value;
      this.customerService.login(email, password).subscribe({
        next: (res: { token: string, customer: Customer}) => {
          console.log('Login success:', res.customer._id);
          localStorage.setItem('token', res.token);
          localStorage.setItem('customerId', res.customer._id);
          const customer = localStorage.getItem('customerId');
          console.log(customer);
          this.router.navigate(['/customer-list']);
          this.loading = false;
        error: (err: any) => {
          console.log("error mesage :",err.error.message);
          this.message = err.error.message;
          console.error('Login failed:', err);
          this.loading = false;
        }},
        
      });

    } else {
      console.warn('Form is invalid', this.form.errors);
    }
  }


  swalbtn(){
    Swal.fire({
      title: 'Error!',
      text: 'Do you want to continue',
      icon: 'error',
      confirmButtonText: 'Cool'
    });
  }
  


}