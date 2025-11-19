import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';

interface Tokens {
  accessToken: string;
  accessTokenExpiresAt: string;
  refreshToken: string;
  refreshTokenExpiresAt: string;
}

interface AuthResponse {
  success: boolean;
  user: any;
  tokens: Tokens;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = 'http://localhost:3000/api/auth';
  private authState$ = new BehaviorSubject<boolean>(this.hasValidTokens());

  constructor(private http: HttpClient, private router: Router) {}

  get isAuthenticated$(): Observable<boolean> {
    return this.authState$.asObservable();
  }

  get accessToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  get refreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }

  private hasValidTokens(): boolean {
    const at = localStorage.getItem('accessToken');
    const rt = localStorage.getItem('refreshToken');
    return !!at && !!rt;
  }

  private saveTokens(tokens: Tokens): void {
    localStorage.setItem('accessToken', tokens.accessToken);
    localStorage.setItem('accessTokenExpiresAt', tokens.accessTokenExpiresAt);
    localStorage.setItem('refreshToken', tokens.refreshToken);
    localStorage.setItem('refreshTokenExpiresAt', tokens.refreshTokenExpiresAt);
    this.authState$.next(true);
  }

  private clearTokens(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('accessTokenExpiresAt');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('refreshTokenExpiresAt');
    this.authState$.next(false);
  }

  register(name: string, email: string, password: string) {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, { name, email, password }).pipe(
      tap((res) => {
        if (res?.success && res.tokens) this.saveTokens(res.tokens);
      })
    );
  }

  login(email: string, password: string) {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, { email, password }).pipe(
      tap((res) => {
        if (res?.success && res.tokens) this.saveTokens(res.tokens);
      })
    );
  }

  refresh(): Observable<AuthResponse> {
    const refreshToken = this.refreshToken;
    return this.http.post<AuthResponse>(`${this.baseUrl}/refresh`, { refreshToken }).pipe(
      tap((res) => {
        if (res?.success && res.tokens) this.saveTokens(res.tokens);
      })
    );
  }

  logout(): Observable<any> {
    const refreshToken = this.refreshToken;
    return this.http.post(`${this.baseUrl}/logout`, { refreshToken }).pipe(
      tap(() => {
        this.clearTokens();
        this.router.navigate(['/login']);
      })
    );
  }
}
