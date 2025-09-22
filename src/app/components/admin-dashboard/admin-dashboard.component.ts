import { Component, inject, OnInit } from '@angular/core';
import { Customer } from '../../models/custmer.model';
import { Router, RouterModule } from '@angular/router';
import { AdminService } from '../../services/admin.service';
import { CommonModule, NgFor } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-admin-dashboard',
  imports: [
    MatButtonModule,
    RouterModule,
    NgFor,
    CommonModule,
    MatIconModule,
  ],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {

  private adminService = inject(AdminService);

  customers: Customer[] = [];
  private router = inject(Router);

  ngOnInit(): void {
    this.initData();
  }

  initData(): void {
    console.log("Loading admin dashboard...");
    this.adminService.get().subscribe({
      next: (data) => {
        console.log(data);
        this.customers = data;
        console.log("Customers:", this.customers);
      },
      error: (err) => {
        console.error("Failed to load customers:", err);
      }
    });
  }

  ngDeleteClick(customer: Customer){

    if (window.confirm(`Are you sure to delete ${customer.name} ?`)) {
      this.adminService.delete(customer._id).subscribe(
        data => {
          this.initData();
        },
          error => {
          console.error("error : ", error);
        }
      )
    }

  }

  onLogout() {
    if (window.confirm("are u sure")) {
      localStorage.clear();
      this.router.navigate(['/adminLogin']);
    }
  }

}
