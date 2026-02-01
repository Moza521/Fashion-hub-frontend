import { CanMatchFn, Router } from '@angular/router';
import { Auth } from '../services/auth/auth';
import { inject } from '@angular/core';

export const accountMatchGuard: CanMatchFn = (route, segments) => {
  const _auth = inject(Auth);
  const _router = inject(Router);

  if (_auth.isLoggedInWithRole('user')) {
    return true;
  } else {
    _router.navigate([`/login`]);
    return false;
  }
};
