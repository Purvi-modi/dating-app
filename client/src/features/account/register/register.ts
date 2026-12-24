import { Component, inject, output, signal } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RegisterCreds } from '../../../types/user';
import { AccountService } from '../../../core/services/account-service';
import { TextInput } from '../../../shared/text-input/text-input';

@Component({
  selector: 'app-register',
  imports: [FormsModule, ReactiveFormsModule, TextInput],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register  {
  protected creds = {} as RegisterCreds;
  cancelRegistered = output<boolean>();
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  protected validationErrors = signal<string[]>([]);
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
      gender: ['male', [Validators.required]],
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
   
      this.accountService.register(formData).subscribe({
        next: () => {
          this.router.navigateByUrl('/members')
        },
        error: error => {
          console.log(error);
          this.validationErrors.set(error);
        }
      });
    }
  }

  // to hide register form
  cancel(){
    this.cancelRegistered.emit(false);
  }
}
