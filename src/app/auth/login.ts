import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FirebaseError } from 'firebase/app';
import { AuthService } from './auth.service';
@Component({ selector: 'app-login', imports: [ReactiveFormsModule], templateUrl: './login.html', styleUrl: './login.css' })
export class Login {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  isRegister = signal(false);
  loading = signal(false);
  errorMessage = signal('');
  authForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['']
  });
  toggleMode() {
    this.isRegister.update(v => !v);
    this.errorMessage.set('');
    this.authForm.reset();
  }
  async submit() {
    if (this.loading()) return;
    this.errorMessage.set('');
    if (this.authForm.invalid) { this.authForm.markAllAsTouched(); return; }
    const { email, password, confirmPassword } = this.authForm.getRawValue();
    if (this.isRegister() && password !== confirmPassword) { this.errorMessage.set('Passwords do not match.'); return; }
    this.loading.set(true);
    try {
      if (this.isRegister()) await this.auth.register(email.trim(), password);
      else await this.auth.login(email.trim(), password);
      await this.router.navigate(['/crm']);
    } catch (error: unknown) {
      const messages: Record<string, string> = {
        'auth/email-already-in-use': 'This email is already registered.',
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/weak-password': 'Password is too weak.',
        'auth/invalid-credential': 'Incorrect email or password.',
        'auth/wrong-password': 'Incorrect email or password.',
        'auth/user-not-found': 'Incorrect email or password.',
        'auth/user-disabled': 'This account has been disabled.',
        'auth/too-many-requests': 'Too many attempts. Try again later.',
        'auth/network-request-failed': 'Network error. Check your connection.',
        'auth/operation-not-allowed': 'Email/password authentication is disabled.'
      };
      this.errorMessage.set(error instanceof FirebaseError ? messages[error.code] ?? 'Authentication failed. Please try again.' : 'An unexpected error occurred.');
    } finally { this.loading.set(false); }
  }
}
