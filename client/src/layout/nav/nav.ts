import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccountService } from '../../core/services/account-service';

@Component({
  selector: 'app-nav',
  imports: [FormsModule],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
    private account = inject(AccountService)
    protected creds = { email: '', password: '' };

    login(){
      this.account.login(this.creds).subscribe({
        next: result => console.log(result),
        error: error => alert(error.message)
      })
    }
}
