import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const loginGuard: CanActivateFn = (route, state) => {

  const token = localStorage.getItem('adminToken');
  const router = inject(Router);

  if (token) {
    // already logged in → redirect to dashboard
    console.log('🔒 Already logged in. Redirecting to dashboard...');
    router.navigate(['/admin-dashboard']);
    return false;
  } else {
    return true; // allow login
  }
};
