import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslateModule } from '@ngx-translate/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-error',
  templateUrl: './error.component.html',
  styleUrls: ['./error.component.css'],
  standalone: true,
  imports: [TranslateModule,CommonModule,FormsModule]
})
export class ErrorComponent implements OnInit {
  currentlang$!:Observable<string>;
  currentDir!:string;
  errorCode: string = '404';
  errorTitle: string = 'Page Not Found';
  errorTitleAR: string = 'الصفحة غير موجودة';
  errorDescription: string = 'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.';
  errorDescriptionAR: string = 'قد تكون الصفحة التي تبحث عنها قد أزيلت أو تم تغيير اسمها أو أنها غير متوفرة مؤقتًا.';
  errorDetails: string = `Error: Route not found
                          URL: /nonexistent-page
                          Timestamp: ${new Date().toISOString()}
                          User ID: anonymous
                          Browser: ${this.getBrowserInfo()}`;
  errorDetailsAR: string = `خطأ: المسار غير موجود
                            عنوان التصفح: /nonexistent-page
                            نمط الوقت: ${new Date().toISOString()}
                            رقم تعريف المستخدم: anonymous
                            المتصفح: ${this.getBrowserInfo()}`;

  constructor(private router: Router,private store:Store<{lang:string}>) { 
      this.currentlang$=this.store.select('lang');
      this.currentlang$.subscribe((lang)=>{this.currentDir=(lang=='ar'?'rtl':'ltr')});
      
    }

  ngOnInit(): void {
    // You can customize this based on route parameters or error service
  }

  goHome(): void {
    this.router.navigate(['/']);
  }

  goBack(): void {
    window.history.back();
  }

  contactSupport(): void {
    window.location.href = 'mailto:support@unitalant.com?subject=Error%20Support';
  }

  private getBrowserInfo(): string {
    const userAgent = navigator.userAgent;
    let browserName = 'Unknown Browser';
    
    if (userAgent.includes('Chrome') && !userAgent.includes('Edg')) {
      browserName = 'Chrome';
    } else if (userAgent.includes('Firefox')) {
      browserName = 'Firefox';
    } else if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) {
      browserName = 'Safari';
    } else if (userAgent.includes('Edg')) {
      browserName = 'Edge';
    }
    
    return browserName;
  }
}