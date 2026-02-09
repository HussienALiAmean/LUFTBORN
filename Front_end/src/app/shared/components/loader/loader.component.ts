import { Component, Input } from '@angular/core';
import { LoadingService } from '../../../core/services/loading.service';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-loader',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class LoaderComponent {

  isLoading$: Observable<boolean>;
  
  @Input() size: 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() color: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark' = 'primary';
  @Input() showText: boolean = true;
  @Input() text: string = 'Loading...';
  @Input() type: 'border' | 'grow' = 'border';

  constructor(private loadingService: LoadingService) {
    this.isLoading$ = this.loadingService.loading$;
  }

  getSpinnerSize(): string {
    const sizes = {
      'sm': 'spinner-border-sm',
      'md': '',
      'lg': 'spinner-border-lg', 
      'xl': 'spinner-xl' 
    };
    return sizes[this.size] || '';
  }

  getSpinnerClass(): string {
    return this.type === 'border' ? 'spinner-border' : 'spinner-grow';
  }
}