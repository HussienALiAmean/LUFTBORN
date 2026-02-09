// Update your login component to use new auth service
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { langAction } from '../../../../core/store/lang/langAction';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { OidcSecurityService } from 'angular-auth-oidc-client';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  
  loginForm: FormGroup;
  currentlang$!: Observable<string>;
  currentlang!: string;
  submitted = false;
  isLoading = false;
  globalErrorMessage = '';
  isOAuthLoading = false;
  showPassword: boolean = false;

  constructor(
    private fb: FormBuilder,
    private store: Store<{lang: string}>,
    private authService: AuthService,
    private router: Router,
    private translate: TranslateService,
    private oidcSecurityService: OidcSecurityService
  ) {
    this.currentlang$ = this.store.select('lang');
    this.currentlang$.subscribe(lang => this.currentlang = lang);
    
    // Pre-fill with remembered email
    const rememberedEmail = this.authService.getRememberedEmail();
    
    this.loginForm = this.fb.group({
      email: [rememberedEmail || '', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [!!rememberedEmail]
    });
  }

  ngOnInit() {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/dashboard']);
    }
  }

  changelang() {
    this.store.dispatch(langAction({lang: (this.currentlang == 'en') ? 'ar' : 'en'}));
  }
 
  onSubmit(): void {
    this.submitted = true;
    
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    const { email, password, rememberMe } = this.loginForm.value;

    // Handle "remember me"
    if (rememberMe) {
      this.authService.setRememberedEmail(email);
    } else {
      this.authService.clearRememberedEmail();
    }

    this.authService.login({ email, password }).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.navigateAfterLogin();
      },
      error: (error) => {
        this.isLoading = false;
        this.handleLoginError(error);
      }
    });
  }
  
  private navigateAfterLogin(): void {
      this.router.navigate(['departments']);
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
  
  loginByadfs(): void {
    this.isOAuthLoading = true;
    this.oidcSecurityService.authorize();
   
    this.oidcSecurityService.checkAuth().subscribe(({ isAuthenticated, userData, accessToken }) => {
      this.isOAuthLoading = false;
      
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
   
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
}