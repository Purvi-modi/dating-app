import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { signal } from '@angular/core';
import { LoginCreds, RegisterCreds, User } from '../../types/user';
import { tap } from 'rxjs/internal/operators/tap';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private http = inject(HttpClient);
  currentUser= signal<User | null>(null);

  baseUrl = "https://localhost:44357/api/";

  login(creds: LoginCreds){
    return this.http.post<User>(this.baseUrl+"account/login",creds).pipe(
      tap((user: User) => {
        if(user){
          this.setCurrentUser(user)
        }
      }
    ))
  }

  register(creds: RegisterCreds){
    return this.http.post<User>(this.baseUrl+"account/register",creds).pipe(
      tap((user: User) =>{
        if(user){
          this.setCurrentUser(user);
        }
      }
    ))
  }

  setCurrentUser(user: User){
    this.currentUser.set(user);
    localStorage.setItem('user', JSON.stringify(user));
  }

  logout(){
    this.currentUser.set(null);
    localStorage.removeItem('user');
  }
}
