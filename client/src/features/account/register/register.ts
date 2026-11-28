import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RegisterCreds, User } from '../../../types/user';
import { input } from '@angular/core';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  protected creds = {} as RegisterCreds;
  cancelRegistered = output<boolean>();
  membersFromHome = input.required<User[]>(); // example of importing data using signal
  register() {
    console.log('Registering user with credentials:', this.creds);
  }

  cancel(){
    this.cancelRegistered.emit(false);
  }
}
