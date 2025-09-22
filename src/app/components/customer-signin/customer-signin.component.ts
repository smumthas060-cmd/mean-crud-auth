import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CustomerService } from '../../services/customer.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-customer-signin',
  imports: [
    ReactiveFormsModule,
    CommonModule,
  ],
  templateUrl: './customer-signin.component.html',
  styleUrl: './customer-signin.component.css'
})
export class CustomerSigninComponent implements OnInit {

  private customerService = inject(CustomerService);
  router = inject(Router);
  form!: FormGroup;

  ngOnInit(): void {
    console.log("from component");
    
    this.form = new FormGroup({
      name: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      phone: new FormControl('', [
        Validators.required,
      ]),
      password: new FormControl('', [
        Validators.required,
        Validators.minLength(4),
      ]),
      confirmPassword: new FormControl('', [
        Validators.required,
        Validators.minLength(4),
      ]),
    });
  }


  loading = false;

  onSign() {
    console.log("onsign",this.form.value);
    
    if (this.form.valid) {
      this.loading = true;
      this.customerService.post(this.form.value).subscribe(
        data => {
          console.log('data posted', data);
          this.loading = false;
          this.router.navigate(['/admin-dashboard']);
        },
        error => {
          this.loading = false;
          console.error('Error posting data:', error);
        }
      );
    }
  }
}
