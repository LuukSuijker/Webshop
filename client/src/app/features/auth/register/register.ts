import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { AuthService } from '../../../core/services/auth-service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: '../login/login.scss'
})
export class Register {
  private auth = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  errors = signal<string[]>([]);
  loading = signal(false);

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  submit() {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.errors.set([]);

    const { email, password } = this.form.getRawValue();
    this.auth.register(email, password).pipe(
      switchMap(() => this.auth.login(email, password))
    ).subscribe({
      next: () => this.router.navigateByUrl('/'),
      error: err => {
        const messages = Object.values(err.error?.errors ?? {}).flat() as string[];
        this.errors.set(messages.length ? messages : ['Registreren is mislukt.']);
        this.loading.set(false);
      }
    });
  }
}