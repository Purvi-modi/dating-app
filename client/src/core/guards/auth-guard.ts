import { CanActivateFn } from '@angular/router';
import { AccountService } from '../services/account-service';
import { inject } from '@angular/core/primitives/di';
import { ToastService } from '../services/toast-service';

export const authGuard: CanActivateFn = () => {

  const account = inject(AccountService);
  const toast = inject(ToastService);

  if(account.currentUser()) {
    return true;
  } else {
    toast.error("You are not authorized to access this page. Please log in.");
    return false;
  }
};
