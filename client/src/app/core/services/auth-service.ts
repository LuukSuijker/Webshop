import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, of, switchMap, tap } from 'rxjs';

export interface UserInfo {
  email: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  private currentUser = signal<UserInfo | null>(null);
  readonly user = this.currentUser.asReadonly();
  readonly isLoggedIn = computed(() => this.currentUser() !== null);

  loadUser() {
    return this.http.get<UserInfo>('/api/auth/manage/info').pipe(
      tap(user => this.currentUser.set(user)),
      catchError(() => {
        this.currentUser.set(null);
        return of(null);
      })
    );
  }

  login(email: string, password: string) {
    return this.http
      .post('/api/auth/login?useCookies=true', { email, password })
      .pipe(switchMap(() => this.loadUser()));
  }

  register(email: string, password: string) {
    return this.http.post('/api/auth/register', { email, password });
  }

  logout() {
    return this.http
      .post('/api/auth/logout', {})
      .pipe(tap(() => this.currentUser.set(null)));
  }
}