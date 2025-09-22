import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const adminGuard: CanActivateFn = (route, state) => {

  const token = localStorage.getItem('adminToken');
  const router = inject(Router);

  if (token) {
    // token exists → allow access
    return true;
  } else {
    // no token → block dashboard and redirect to login
    console.warn('⛔ No token found. Redirecting to admin login...');
    router.navigate(['/adminLogin']);
    return false;
  }
};
