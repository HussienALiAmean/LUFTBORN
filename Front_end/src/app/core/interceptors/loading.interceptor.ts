import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent,HttpInterceptor,} from '@angular/common/http';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { LoadingService } from '../services/loading.service';
@Injectable()
export class LoadingInterceptor implements HttpInterceptor {

  private requests = new Set<HttpRequest<any>>();

  constructor(private loadingService: LoadingService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {

    if (request.headers.has('Skip-Loader')) 
    {
      const skipLoader = request.headers.get('Skip-Loader');
      if (skipLoader=='true')
      {
        this.loadingService.show();
      }
      return next.handle(request).pipe(
        finalize(() => {
          if (this.requests.size == 0) {
            this.loadingService.hide();
          }
        })
      );
    }

    this.requests.add(request);
    return next.handle(request).pipe(
      finalize(() => {
        this.requests.delete(request);
        if (this.requests.size === 0) {
          this.loadingService.hide();
        }
      })
    );
  }
}
