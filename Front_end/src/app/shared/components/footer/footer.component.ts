import { Component } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  
  socialLinks = [
    { icon: 'bi bi-linkedin', url: '#', label: 'LinkedIn' },
    { icon: 'bi bi-twitter-x', url: '#', label: 'Twitter' },
    { icon: 'bi bi-youtube', url: '#', label: 'YouTube' },
    { icon: 'bi bi-github', url: '#', label: 'GitHub' }
  ];


  constructor(private translate: TranslateService) {}

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}