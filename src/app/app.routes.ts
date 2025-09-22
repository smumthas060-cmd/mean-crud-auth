import { Routes } from '@angular/router';
import { CustomerLoginComponent } from './components/customer-login/customer-login.component';
import { CustomerEditComponent } from './components/customer-edit/customer-edit.component';
import { CustomerCreateComponent } from './components/customer-create/customer-create.component';
import { CustomerSigninComponent } from './components/customer-signin/customer-signin.component';
import { CustomerListComponent } from './components/customer-list/customer-list.component';
import { CustmoeDetailsComponent } from './components/custmoe-details/custmoe-details.component';
import { authGuard } from './guards/auth.guard';
import { AdminLoginComponent } from './components/admin-login/admin-login.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { CutomerHomeComponent } from './components/cutomer-home/cutomer-home.component';
import { adminGuard } from './guards/admin.guard';
import { loginGuard } from './guards/login.guard';

export const routes: Routes = [

    {
        path: "",
        component: CustomerLoginComponent
    },
    {
        path: "edit/:id",
        component: CustomerEditComponent
    },
    {
        path: "create",
        component: CustomerCreateComponent
    },
    {
        path: "login",
        component: CustomerLoginComponent,
        canActivate: [authGuard]
    },
    {
        path: "signin",
        component: CustomerSigninComponent
    },
    {
        path: "customer-home",
        component: CutomerHomeComponent
    },
    {
        path: "customer-list",
        component: CustomerListComponent
    },
    {
        path: "details/:id",
        component: CustmoeDetailsComponent
    },
    {
        path: "adminLogin",
        component: AdminLoginComponent,
        canActivate: [loginGuard]

    },
    {
        path: "admin-dashboard",
        component: AdminDashboardComponent,
        canActivate: [adminGuard]
    },
    {
        path: "customer-home",
        component: CutomerHomeComponent
    },
];