import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth/auth';

export const adminGuard: CanActivateFn = (route, state) => {
  const _auth = inject(Auth);
  const _router = inject(Router);

  if (_auth.isLoggedInWithRole('admin')) {
    return true;
  } else {
    // _router.navigate([`/login`]);
    return _router.createUrlTree(['/login'], {
      queryParams: { return: state.url },
    });
  }
};
