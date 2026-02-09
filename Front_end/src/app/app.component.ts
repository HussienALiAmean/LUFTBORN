import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoaderComponent } from './shared/components/loader/loader.component';

@Component({
  selector: 'app-root',
  imports: [LoaderComponent,RouterOutlet],
  template: `<app-loader></app-loader>
             <router-outlet></router-outlet>`,
  styles:`` 
})
export class AppComponent {
  title = 'Front_end';
}
