import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth/auth';

export const loginGuard: CanActivateFn = (route, state) => {
  const _auth = inject(Auth);
  const _router = inject(Router);

  if (_auth.isLoggedInWithRole('admin')) {
    return _router.navigate(['dashboard']);
  } else if (_auth.isLoggedInWithRole('user')) {
    return _router.navigate(['home']);
  } else {
    return true;
  }
};
