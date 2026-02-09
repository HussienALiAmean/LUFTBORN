import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpErrorResponse} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  
  constructor(private router: Router, private snackBar: MatSnackBar, private translate: TranslateService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = '';
        let showNotification = true;

        if (error.error instanceof ErrorEvent) {
          errorMessage = `Client Error: ${error.error.message}`;
          console.error('Client-side error:', error.error);
        } else {
          switch (error.status) {
            case 0:
              errorMessage = this.translate.instant('errors.network_error');
              break;

            case 400:
              errorMessage = this.handleBadRequest(error);
              break;

            case 401:
              errorMessage = this.translate.instant('errors.unauthorized');
              showNotification = false; 
              this.handleUnauthorized(error);
              break;

            case 403:
              errorMessage = this.translate.instant('errors.forbidden');
              this.handleForbidden(error);
              break;

            case 404:
              errorMessage = this.translate.instant('errors.not_found');
              break;

            case 409:
              errorMessage = this.handleConflict(error);
              break;

            case 422:
              errorMessage = this.handleUnprocessableEntity(error);
              break;

            case 429:
              errorMessage = this.translate.instant('errors.too_many_requests');
              break;

            case 500:
              errorMessage = this.translate.instant('errors.internal_server_error');
              console.error('Server error:', error);
              break;

            case 502:
            case 503:
            case 504:
              errorMessage = this.translate.instant('errors.service_unavailable');
              break;

            default:
              errorMessage = this.handleUnknownError(error);
          }
        }

        if (showNotification && errorMessage) {
          this.showErrorNotification(errorMessage);
        }

        return throwError(() => ({
          originalError: error,
          message: errorMessage,
          status: error.status,
          timestamp: new Date().toISOString()
        }));
      })
    );
  }

  private handleBadRequest(error: HttpErrorResponse): string {
    if (error.error?.errors) {
      const validationErrors = error.error.errors;
      if (typeof validationErrors === 'object') {
        const firstKey = Object.keys(validationErrors)[0];
        const firstError = validationErrors[firstKey];
        return Array.isArray(firstError) ? firstError[0] : firstError;
      }
    }
    
    return error.error?.message || 
           error.error?.title || 
           this.translate.instant('errors.bad_request');
  }

  private handleConflict(error: HttpErrorResponse): string {
    return error.error?.message || this.translate.instant('errors.conflict');
  }

  private handleUnprocessableEntity(error: HttpErrorResponse): string {
    if (error.error?.errors) {
      const errors = error.error.errors;
      if (Array.isArray(errors) && errors.length > 0) {
        return errors[0];
      }
    }
    return error.error?.message || this.translate.instant('errors.validation_error');
  }

  private handleUnknownError(error: HttpErrorResponse): string {
    return error.error?.message || 
           error.message || 
           this.translate.instant('errors.unknown_error');
  }

  private handleUnauthorized(error: HttpErrorResponse): void {
    localStorage.removeItem('accesstoken');
    localStorage.removeItem('refreshToken');
    
    // Navigate to login page
    const currentRoute = this.router.url;
    if (!currentRoute.includes('/login')) {
      this.router.navigate(['/login'], {
        queryParams: { returnUrl: currentRoute }
      });
    }
  }

  private handleForbidden(error: HttpErrorResponse): void {
    // You can navigate to an "access denied" page
    this.router.navigate(['/access-denied']);
  }

  private showErrorNotification(message: string): void {
    this.snackBar.open(message, this.translate.instant('common.close'), {
      duration: 5000,
      panelClass: ['error-snackbar'],
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });
  }


 
}

