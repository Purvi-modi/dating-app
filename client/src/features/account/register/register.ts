import { Component, inject, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RegisterCreds, User } from '../../../types/user';
import { input } from '@angular/core';
import { AccountService } from '../../../core/services/account-service';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  protected creds = {} as RegisterCreds;
  cancelRegistered = output<boolean>();
  private accountService = inject(AccountService)
  //membersFromHome = input.required<User[]>(); // example of importing data using signal
  
  register() {
    this.accountService.register(this.creds).subscribe({
      next: response => {
        console.log(response);
        this.cancel(); // hide register from
      },
      error: error => {
        console.log(error);
      }
    })
  }

  // to hide register form
  cancel(){
    this.cancelRegistered.emit(false);
  }
}
