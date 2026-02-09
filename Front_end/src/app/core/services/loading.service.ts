// loading.service.ts (enhanced)
import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private loadingSubject = new BehaviorSubject<boolean>(false);
  private messageSubject = new BehaviorSubject<string>('Loading...');
  
  public loading$ = this.loadingSubject.asObservable();
  public message$ = this.messageSubject.asObservable();

  constructor(private ngZone: NgZone) {}

  show(message: string = 'Loading...') {
    this.ngZone.run(() => {
      this.messageSubject.next(message);
      this.loadingSubject.next(true);
    });
  }

  hide() {
    this.ngZone.run(() => {
      this.loadingSubject.next(false);
      this.messageSubject.next('Loading...'); 
    });
      
  }

  setMessage(message: string) {
    this.messageSubject.next(message);
  }
}