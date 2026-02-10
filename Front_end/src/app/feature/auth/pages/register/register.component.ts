import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { passwordMatchValidator } from '../../valedatours/password-match.validator';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  form: any;
  loading = false;
  error = '';
  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {

   this.form = this.fb.group({
                          email: ['', [Validators.required, Validators.email]],
                          password: ['', [Validators.required, Validators.minLength(6)]],
                          confirmPassword: ['', Validators.required]
                        },
                        {validators: passwordMatchValidator}
                      );
                    }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { email, password } = this.form.value;

    this.loading = true;
    this.error = '';

    this.authService.register({ email, password }).subscribe({
      next: () => {
        this.router.navigate(['/departments']);
      },
      error: err => {
        this.error = err.error?.message || 'Registration failed';
        this.loading = false;
      }
    });
  }
}
