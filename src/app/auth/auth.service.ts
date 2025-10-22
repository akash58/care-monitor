import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';
import { LoginRequest, LoginResponse, User } from '../core/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private cookieService = inject(CookieService);
  private router = inject(Router);
  
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private readonly TOKEN_KEY = 'access_token';
  private readonly USER_KEY = 'user_email';

  constructor() {
    this.initializeAuthState();
  }

  private initializeAuthState(): void {
    const token = this.cookieService.get(this.TOKEN_KEY);
    const userEmail = this.cookieService.get(this.USER_KEY);
    
    if (token && userEmail) {
      this.currentUserSubject.next({ email: userEmail });
    }
  }

  login(credentials: LoginRequest): Observable<any> {
    return this.http.post<any>('https://api.escuelajs.co/api/v1/auth/login', credentials).pipe(
      tap(response => {
        if (response.access_token) {
          this.setAuthData(response.access_token, credentials.email);
          this.currentUserSubject.next({ email: credentials.email });
          this.router.navigate(['/dashboard']);
        }
      })
    );
  }

  logout(): void {
    this.cookieService.delete(this.TOKEN_KEY);
    this.cookieService.delete(this.USER_KEY);
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return this.cookieService.check(this.TOKEN_KEY);
  }

  getToken(): string {
    return this.cookieService.get(this.TOKEN_KEY);
  }

  private setAuthData(token: string, email: string): void {
    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + 1);
    
    this.cookieService.set(this.TOKEN_KEY, token, expirationDate, '/');
    this.cookieService.set(this.USER_KEY, email, expirationDate, '/');
  }
}