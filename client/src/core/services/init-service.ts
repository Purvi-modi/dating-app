import { inject, Injectable } from '@angular/core';
import { AccountService } from './account-service';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class InitService {
  private accountService = inject(AccountService);

  init(){
    const userString = localStorage.getItem('user');
    if(!userString) { // not logged in
      return of(null); // Return an observable to satisfy the return type
    }
    const user = JSON.parse(userString);
    this.accountService.currentUser.set(user);

    return of(null); // Return an observable to satisfy the return type
  }
}
