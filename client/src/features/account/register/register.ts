import { Component, inject, output, OnInit, signal } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { RegisterCreds, User } from '../../../types/user';
import { input } from '@angular/core';
import { AccountService } from '../../../core/services/account-service';
import { JsonPipe } from '@angular/common';
import { TextInput } from '../../../shared/text-input/text-input';

@Component({
  selector: 'app-register',
  imports: [FormsModule, ReactiveFormsModule, JsonPipe, TextInput],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register  {
  protected creds = {} as RegisterCreds;
  cancelRegistered = output<boolean>();
  private formBuilder = inject(FormBuilder);
  private accountService = inject(AccountService)
  //membersFromHome = input.required<User[]>(); // example of importing data using signal
  protected credentialsForm: FormGroup;
  protected profileForm: FormGroup;
  protected currentStep = signal(1);


  constructor(){
    this.credentialsForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      displayName: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(8)]],
      confirmPassword: ['', [Validators.required, this.matchesValue('password')]]
    });
    this.credentialsForm.controls['password'].valueChanges.subscribe(()=>{
      this.credentialsForm.controls['confirmPassword'].updateValueAndValidity();
    })

    this.profileForm = this.formBuilder.group({
      gender: ['', [Validators.required]],
      dateOfBirth: ['', [Validators.required]],
      city: ['', [Validators.required]],
      country: ['', [Validators.required]]
    });
  }

  nextStep(){
    this.currentStep.update(prevStep => prevStep + 1)
  }

  prevStep(){
    this.currentStep.update(prevStep => prevStep-1)
  }

  getMaxDate(){
    const today = new Date();
    today.setFullYear(today.getFullYear() -18);
    return today.toISOString().split('T')[0];
  }

  matchesValue(matchTo: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const parent = control.parent;
      if (!parent) return null;
      const matchValue = parent.get(matchTo)?.value;
      if (control.value !== matchValue) {
        return { passwordMismatch: true };
      }
      return null;
    }
  }
  
  register() {
    if(this.credentialsForm.valid && this.profileForm.valid){
      const formData = {...this.credentialsForm.value, ...this.profileForm.value};
      console.log('formData :',formData);
    }
    // this.accountService.register(this.creds).subscribe({
    //   next: response => {
    //     console.log(response);
    //     this.cancel(); // hide register from
    //   },
    //   error: error => {
    //     console.log(error);
    //   }
    // })
  }

  // to hide register form
  cancel(){
    this.cancelRegistered.emit(false);
  }
}
