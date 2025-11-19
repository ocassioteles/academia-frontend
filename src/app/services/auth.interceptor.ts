import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, switchMap, throwError, BehaviorSubject, filter, take } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class AuthInterceptor implements HttpInterceptor {
  private isRefreshing = false;
  private refreshSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  constructor(private auth: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this.auth.accessToken;
    const authReq = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

    return next.handle(authReq).pipe(
      catchError((error: any) => {
        if (error instanceof HttpErrorResponse && error.status === 401) {
          return this.handle401(authReq, next);
        }
        return throwError(() => error);
      })
    );
  }

  private handle401(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (!this.isRefreshing) {
      this.isRefreshing = true;
      this.refreshSubject.next(false);

      return this.auth.refresh().pipe(
        switchMap(() => {
          this.isRefreshing = false;
          this.refreshSubject.next(true);
          const newToken = this.auth.accessToken;
          const newReq = newToken ? req.clone({ setHeaders: { Authorization: `Bearer ${newToken}` } }) : req;
          return next.handle(newReq);
        }),
        catchError((err) => {
          this.isRefreshing = false;
          this.refreshSubject.next(false);
          // Falhou refresh: forçar logout
          this.auth.logout().subscribe({ complete: () => {} });
          return throwError(() => err);
        })
      );
    } else {
      return this.refreshSubject.pipe(
        filter((done) => done === true),
        take(1),
        switchMap(() => {
          const newToken = this.auth.accessToken;
          const newReq = newToken ? req.clone({ setHeaders: { Authorization: `Bearer ${newToken}` } }) : req;
          return next.handle(newReq);
        })
      );
    }
  }
}
