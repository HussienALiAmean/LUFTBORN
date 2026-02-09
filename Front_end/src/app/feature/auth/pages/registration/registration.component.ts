import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AuthService } from '../../../../core/services/auth.service';
import { langAction } from '../../../../core/store/lang/langAction';
import { TranslateService } from '@ngx-translate/core';
import { OidcSecurityService } from 'angular-auth-oidc-client';

@Component({
  selector: 'app-registration-step1',
  standalone: false,
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css'
})


export class RegistrationComponent {

      registerForm: FormGroup;
      currentlang$!:Observable<string>;
      currentlang!:string;
      submitted = false;
      globalErrorMessage = '';
      showPassword: boolean = false;


  constructor(private formBuilder: FormBuilder ,private store:Store<{lang:string}>,private authService:AuthService 
             ,private router:Router,private translate: TranslateService
             ,private oidcSecurityService: OidcSecurityService)  
  {
    
    this.currentlang$=this.store.select('lang')
    this.currentlang$.subscribe(lang => this.currentlang = lang);

    this.registerForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    }, {
      validators: this.mustMatch('password', 'confirmPassword')
    });

    
  }

  ngOnInit() {
    this.registerForm.valueChanges.subscribe(() => {
      this.globalErrorMessage = '';
    });
  }
   
  onSubmit(): void {
    this.submitted = true;
      if (this.registerForm.valid) {
        const { confirmPassword, ...requestBody } = this.registerForm.value  ;
        this.authService.register(requestBody).subscribe({
          next: (response) => {
            this.submitted = false;
            this.router.navigate(['/departments']);
          },
          error: (error) => {
              this.submitted = false;
            if (error?.error?.data?.errors?.length) {
              const message = error.error.data.errors[0];
              this.globalErrorMessage = message; 
            } else if (error?.error?.message) {
              this.globalErrorMessage = error.error.message;
            } else {
              this.globalErrorMessage = this.translate.instant('auth.Something_went_wrong_Please_try_again_later');
            }
            
           }
        });
      } 
      else 
      {
        this.registerForm.markAllAsTouched();
      }
  }
  
  mustMatch(controlName: string, matchingControlName: string) {
    return (formGroup: FormGroup) => {
      const control = formGroup.get(controlName);
      const matchingControl = formGroup.get(matchingControlName);

      if (!control || !matchingControl) {
        return;
      }

      if (matchingControl.errors && !matchingControl.errors['mustMatch']) {
        return;
      }

      if (control.value !== matchingControl.value) {
        matchingControl.setErrors({ mustMatch: true });
      } else {
        matchingControl.setErrors(null);
      }
    };
  }

  registerByadfs(): void {
    this.submitted = true;
    this.oidcSecurityService.authorize();
   
    this.oidcSecurityService.checkAuth().subscribe(({ isAuthenticated, userData }) => {
      if (isAuthenticated)
      {
        console.log('Logged in via ADFS', userData);
        const adfsToken = this.oidcSecurityService.getAccessToken();
      }
    });
  }

  changelang()
  {
    this.store.dispatch(langAction({lang: (this.currentlang == 'en') ? 'ar' : 'en'}));
  }
  
   loginByadfs(): void {
    this.submitted = true;
    this.oidcSecurityService.authorize();
   
    this.oidcSecurityService.checkAuth().subscribe(({ isAuthenticated, userData, accessToken }) => {
      this.submitted = false;
      
      if (isAuthenticated && accessToken) {
        this.authService.loginByadfs(accessToken).subscribe({
          next: () => {
            this.navigateAfterLogin();
          },
          error: (error) => {
            this.handleLoginError(error);
          }
        });
      }
    });
  }
   
  private navigateAfterLogin(): void {
      this.router.navigate(['/departments']);
  }

  private handleLoginError(error: any): void {
    if (error?.error?.data?.errors?.length) {
      const message = error.error.data.errors[0];
      this.globalErrorMessage = message;
    } else if (error?.error?.message) {
      this.globalErrorMessage = error.error.message;
    } else if (error.status === 401) {
      this.globalErrorMessage = this.translate.instant('auth.invalid_credentials');
    } else {
      this.globalErrorMessage = this.translate.instant('auth.something_went_wrong');
    }
    
  }
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

} 