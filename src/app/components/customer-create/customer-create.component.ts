import { Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, FormsModule } from '@angular/forms'
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-customer-create',
  imports: [
    MatButtonModule,
    RouterModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatIconModule
  ],

  templateUrl: './customer-create.component.html',
  styleUrl: './customer-create.component.css'
})
export class CustomerCreateComponent implements OnInit {

  private customerService = inject(CustomerService);
  router = inject(Router);
  form!: FormGroup;



  ngOnInit(): void {

    this.form = new FormGroup({
      name: new FormControl('', Validators.required),
      email: new FormControl('', Validators.email),
      phone: new FormControl('', Validators.required)
    })

  }

  loading = false;

  onSubmit() {
    if (this.form.valid) {
      this.loading = true;
      this.customerService.post(this.form.value).subscribe(
        data => {
          console.log('data posted', data);
          this.loading = false;
          this.router.navigate(['/']);
        },
        error => {
          this.loading = false;
          console.error('Error posting data:', error);
        }
      );
    }
  }
}
