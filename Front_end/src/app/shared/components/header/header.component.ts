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
    { path: '/services', label: 'Services' },
    { path: '/solutions', label: 'Solutions' },
    { path: '/case-studies', label: 'Case Studies' },
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact' }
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
