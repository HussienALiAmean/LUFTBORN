import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  features = [
    {
      title: 'Scalable Architecture',
      description: 'Clean Angular architecture with reusable components and services.',
      icon: 'bi-diagram-3'
    },
    {
      title: 'Secure Authentication',
      description: 'JWT-based authentication with role-based access.',
      icon: 'bi-shield-lock'
    },
    {
      title: 'Internationalization',
      description: 'Multi-language support (EN / AR) with RTL handling.',
      icon: 'bi-translate'
    }
  ];
}
