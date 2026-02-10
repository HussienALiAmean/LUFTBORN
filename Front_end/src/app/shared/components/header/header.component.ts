import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule ,TranslatePipe],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  isScrolled = false;
  isMobileMenuOpen = false;

  navigationItems = [
    { path: '/home', label: 'Home' },
    { path: '/departments', label: 'Services' },
    { path: '/departments', label: 'Solutions' },
    { path: '/departments', label: 'Case Studies' },
    { path: '/departments', label: 'About Us' },
    { path: '/departments', label: 'Contact' }
  ];

  constructor( private authService: AuthService,  private router: Router, private translate: TranslateService ) {}

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  get isLoggedIn(): boolean {
    return this.authService.isAuthenticated();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['auth/login']);
  }

    toggleLanguage() {
    const current = this.translate.currentLang || 'en';
    const next = current === 'en' ? 'ar' : 'en';

    this.translate.use(next);
    localStorage.setItem('lang', JSON.stringify(next));

    document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
  }

  get currentLang() {
    return (this.translate.currentLang || 'en').toUpperCase();
  }
}
