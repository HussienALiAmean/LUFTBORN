import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent,HttpInterceptor, HttpErrorResponse} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  
  private isRefreshing = false;

  constructor(private authService: AuthService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token  = this.authService.getAccessToken();
    const refreshToken = this.authService.getRefreshToken();
    console.log('AuthInterceptor: Intercepting request', token);

    if (token) 
      request = this.addToken(request, token);

    return next.handle(request).pipe(
      catchError(error => {
        if (error instanceof HttpErrorResponse && error.status === 401 && !this.isRefreshing) {
           this.isRefreshing = true;
           return this.authService.refreshToken(refreshToken!).pipe(
             switchMap(() => {
              this.isRefreshing = false;
               request = this.addToken(request, this.authService.getAccessToken()! );
              return next.handle(request);
            })
          );
          }
        return  throwError(() => error);
      })
    );
  }


  private addToken(request: HttpRequest<any>, token: string): HttpRequest<any> {
    return request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

}