import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
export const authGuard: CanActivateFn = async () => {
  const router = inject(Router);
  if (!isPlatformBrowser(inject(PLATFORM_ID))) return router.createUrlTree(['/login']);
  return await inject(AuthService).isAuthenticated() ? true : router.createUrlTree(['/login']);
};
export const guestGuard: CanActivateFn = async () => {
  const router = inject(Router);
  if (!isPlatformBrowser(inject(PLATFORM_ID))) return true;
  return await inject(AuthService).isAuthenticated() ? router.createUrlTree(['/crm']) : true;
};
