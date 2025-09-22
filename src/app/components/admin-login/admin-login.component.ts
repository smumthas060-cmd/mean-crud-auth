import { Component, inject, OnInit } from '@angular/core';
import { CustomerService } from '../../services/customer.service';
import { Router, RouterModule } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../services/admin.service'

@Component({
  selector: 'app-admin-login',
  imports: [
    RouterModule,
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.css'
})
export class AdminLoginComponent implements OnInit {

  private adminService = inject(AdminService);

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

 onAdminLogin() {
  if (this.form.valid) {
    this.loading = true;
    const { email, password } = this.form.value;
    
    this.adminService.login(email, password).subscribe({
      next: (res: {token: string, message: string}) => {
        console.log(res);
        
        if (res.message === 'Success' && res.token) {
          console.log("✅ Admin login successful",res.token);
          localStorage.setItem('adminToken', res.token);
          // console.log(JSON.parse(atob(localStorage.getItem('adminToken').split('.')[1])));

          const getToken = localStorage.getItem('adminToken');
          console.log(getToken,'gettoken');
          
          // Example: navigate to admin dashboard
          this.router.navigate(['/admin-dashboard']);
        } else {
          console.error("❌ Login failed:", res.message);
        }
        this.loading = false;
      },
      error: (err) => {
        console.error("Server error:", err);
        this.loading = false;
      }
    });
  } else {
    console.error("Form invalid: Login failed");
  }
}

}
